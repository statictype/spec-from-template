/**
 * localStorage utilities for wallet connection persistence
 */

import type {
  WalletConnectionPersistence,
  ConnectionSession,
} from "@/types/wallet";

const STORAGE_KEY = "qf-network-wallet-connection";

/**
 * Save connection session to localStorage
 * @param session Session data to persist
 */
export const saveSession = (session: ConnectionSession): void => {
  try {
    const persistence: WalletConnectionPersistence = {
      extensionName: session.extensionIdentifier,
      selectedAccountAddress: session.selectedAccountAddress,
      lastConnected: session.connectedAt.toISOString(),
      autoReconnect: session.autoReconnect,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(persistence));
  } catch (error) {
    console.error("Failed to save session to localStorage:", error);
  }
};

/**
 * Load connection session from localStorage
 * @returns Persisted session data or null
 */
export const loadSession = (): WalletConnectionPersistence | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;

    const persistence = JSON.parse(stored) as WalletConnectionPersistence;

    // Validate the loaded data
    if (!persistence.extensionName || !persistence.selectedAccountAddress) {
      return null;
    }

    return persistence;
  } catch (error) {
    console.error("Failed to load session from localStorage:", error);
    return null;
  }
};

/**
 * Clear persisted session data
 */
export const clearSession = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Failed to clear session from localStorage:", error);
  }
};

/**
 * Check if auto-reconnection is enabled
 * @returns Whether auto-reconnection is enabled
 */
export const shouldAutoReconnect = (): boolean => {
  try {
    const session = loadSession();
    return session?.autoReconnect ?? true; // Default to true
  } catch (error) {
    console.error("Failed to check auto-reconnect setting:", error);
    return true;
  }
};

/**
 * Update auto-reconnection preference
 * @param enabled Whether to enable auto-reconnection
 */
export const setAutoReconnect = (enabled: boolean): void => {
  try {
    const session = loadSession();
    if (session) {
      session.autoReconnect = enabled;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    }
  } catch (error) {
    console.error("Failed to update auto-reconnect setting:", error);
  }
};

/**
 * Check if localStorage is available
 * @returns Whether localStorage is available
 */
export const isLocalStorageAvailable = (): boolean => {
  try {
    const test = "__localStorage_test__";
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
};
