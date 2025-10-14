/**
 * useWallet hook - Main wallet state management
 * Provides wallet connection, account management, and error handling
 */

import { useState, useEffect, useCallback } from "react";
import type { ConnectionState, WalletConnectionError } from "@/types/wallet";
import type { UseWalletReturn } from "@/types/api";

import { detectWalletExtensions } from "@/lib/wallet/detection";
import {
  connectToExtension,
  disconnectFromExtension,
  selectAccountFromList,
  validateConnectionSession,
} from "@/lib/wallet/connection";
import { transformWalletError } from "@/lib/wallet/errors";
import {
  saveSession,
  loadSession,
  clearSession,
  shouldAutoReconnect,
} from "@/lib/utils/storage";
import { truncateAddress, formatAccountName } from "@/lib/utils/formatting";

const initialConnectionState: ConnectionState = {
  status: "disconnected",
  availableExtensions: [],
  accounts: [],
};

export const useWallet = (): UseWalletReturn => {
  const [connectionState, setConnectionState] = useState<ConnectionState>(
    initialConnectionState
  );
  const [error, setError] = useState<WalletConnectionError | undefined>();

  // Computed properties
  const isConnecting = connectionState.status === "connecting";
  const isConnected = connectionState.status === "connected";

  /**
   * Clear current error
   */
  const clearError = useCallback(() => {
    setError(undefined);
  }, []);

  /**
   * Refresh available extensions
   */
  const refreshExtensions = useCallback(async () => {
    try {
      const extensions = await detectWalletExtensions();
      setConnectionState((prev) => ({
        ...prev,
        availableExtensions: extensions,
      }));
    } catch (err) {
      const walletError = transformWalletError(err);
      setError(walletError);
    }
  }, []);

  /**
   * Connect to a specific wallet extension
   */
  const connectExtension = useCallback(
    async (extensionIdentifier: string) => {
      setConnectionState((prev) => ({ ...prev, status: "connecting" }));
      setError(undefined);

      try {
        const result = await connectToExtension(extensionIdentifier);

        if (!result.success) {
          const walletError = transformWalletError(
            new Error(result.error || "Connection failed"),
            extensionIdentifier
          );
          setError(walletError);
          setConnectionState((prev) => ({ ...prev, status: "error" }));
          return;
        }

        if (!result.extension || !result.accounts) {
          const walletError = transformWalletError(
            new Error("No extension or accounts returned"),
            extensionIdentifier
          );
          setError(walletError);
          setConnectionState((prev) => ({ ...prev, status: "error" }));
          return;
        }

        // Update connection state
        setConnectionState({
          status: "connected",
          availableExtensions: connectionState.availableExtensions,
          connectedExtension: result.extension,
          accounts: result.accounts,
          selectedAccount: result.accounts[0], // Auto-select first account
        });

        // Save session for persistence
        const session = {
          extensionIdentifier: result.extension.identifier,
          selectedAccountAddress: result.accounts[0].address,
          connectedAt: new Date(),
          lastUsed: new Date(),
          isActive: true,
          autoReconnect: true,
        };
        saveSession(session);
      } catch (err) {
        const walletError = transformWalletError(err, extensionIdentifier);
        setError(walletError);
        setConnectionState((prev) => ({ ...prev, status: "error" }));
      }
    },
    [connectionState.availableExtensions]
  );

  /**
   * Disconnect from the current extension
   */
  const disconnectExtension = useCallback(async () => {
    try {
      await disconnectFromExtension();

      // Clear session
      clearSession();

      // Reset connection state
      setConnectionState({
        status: "disconnected",
        availableExtensions: connectionState.availableExtensions,
        accounts: [],
      });

      setError(undefined);
    } catch (err) {
      const walletError = transformWalletError(err);
      setError(walletError);
    }
  }, [connectionState.availableExtensions]);

  /**
   * Select an account from available accounts
   */
  const selectAccount = useCallback(
    async (accountAddress: string) => {
      try {
        const result = await selectAccountFromList(
          connectionState.accounts,
          accountAddress
        );

        if (!result.success || !result.account) {
          const walletError = transformWalletError(
            new Error(result.error || "Account selection failed")
          );
          setError(walletError);
          return;
        }

        // Update selected account
        setConnectionState((prev) => ({
          ...prev,
          selectedAccount: result.account,
        }));

        // Update session with new account selection
        if (connectionState.connectedExtension) {
          const session = {
            extensionIdentifier: connectionState.connectedExtension.identifier,
            selectedAccountAddress: accountAddress,
            connectedAt: new Date(), // Keep original connection time
            lastUsed: new Date(),
            isActive: true,
            autoReconnect: true,
          };
          saveSession(session);
        }
      } catch (err) {
        const walletError = transformWalletError(err);
        setError(walletError);
      }
    },
    [connectionState.accounts, connectionState.connectedExtension]
  );

  /**
   * Initialize wallet detection on mount
   */
  useEffect(() => {
    refreshExtensions();
  }, [refreshExtensions]);

  /**
   * Attempt auto-reconnection on mount
   */
  useEffect(() => {
    const attemptAutoReconnection = async () => {
      // Check if auto-reconnection is enabled
      if (!shouldAutoReconnect()) {
        return;
      }

      const savedSession = loadSession();
      if (
        !savedSession?.extensionName ||
        !savedSession?.selectedAccountAddress
      ) {
        return;
      }

      try {
        // Validate the saved session first
        const validation = await validateConnectionSession(
          savedSession.extensionName,
          savedSession.selectedAccountAddress
        );

        if (!validation.isValid) {
          console.warn("Saved session is no longer valid, clearing...");
          clearSession();
          return;
        }

        // Attempt to reconnect
        await connectExtension(savedSession.extensionName);

        // Select the saved account if it's still available
        const currentAccounts = connectionState.accounts;
        const savedAccount = currentAccounts.find(
          (acc) => acc.address === savedSession.selectedAccountAddress
        );

        if (
          savedAccount &&
          savedAccount.address !== connectionState.selectedAccount?.address
        ) {
          await selectAccount(savedAccount.address);
        }
      } catch (err) {
        // Auto-reconnection failed, but don't show error to user
        console.warn("Auto-reconnection failed:", err);
        // Clear invalid session
        clearSession();
      }
    };

    // Small delay to allow extensions to load
    const timeoutId = setTimeout(attemptAutoReconnection, 1000);
    return () => clearTimeout(timeoutId);
  }, [
    connectExtension,
    selectAccount,
    connectionState.accounts,
    connectionState.selectedAccount,
  ]);

  return {
    // State
    connectionState,
    availableExtensions: connectionState.availableExtensions,
    connectedExtension: connectionState.connectedExtension,
    accounts: connectionState.accounts,
    selectedAccount: connectionState.selectedAccount,
    isConnecting,
    isConnected,
    error,

    // Actions
    connectExtension,
    disconnectExtension,
    selectAccount,
    clearError,
    refreshExtensions,

    // Utilities
    truncateAddress,
    formatAccountName,
  };
};
