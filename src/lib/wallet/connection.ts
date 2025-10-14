/**
 * Wallet connection management utilities
 * Uses connectInjectedExtension from @polkadot-api/pjs-signer
 */

import { connectInjectedExtension } from "@polkadot-api/pjs-signer";
import type {
  WalletExtension,
  UserAccount,
  InjectedPolkadotAccount,
} from "@/types/wallet";

/**
 * Connect to a specific wallet extension
 * @param extensionIdentifier Unique identifier for the extension
 * @returns Promise resolving to connection result
 */
export const connectToExtension = async (
  extensionIdentifier: string
): Promise<{
  success: boolean;
  extension?: WalletExtension;
  accounts?: UserAccount[];
  error?: string;
}> => {
  try {
    // Connect to the extension
    const injectedExtension: any = await connectInjectedExtension(
      extensionIdentifier
    );

    if (!injectedExtension) {
      return {
        success: false,
        error: "Extension not found or not available",
      };
    }

    // Get accounts from the extension
    const injectedAccounts = await injectedExtension.accounts.get();

    // Transform accounts to our format
    const accounts: UserAccount[] = injectedAccounts.map(
      (account: InjectedPolkadotAccount) => ({
        address: account.address,
        name: account.meta?.name,
        type: account.type,
        meta: account.meta,
        isAuthorized: true, // If we got accounts, they're authorized
        extensionIdentifier,
      })
    );

    // Create wallet extension object
    const extension: WalletExtension = {
      name: injectedExtension.name,
      identifier: extensionIdentifier,
      version: injectedExtension.version,
      isAvailable: true,
      isInstalled: true,
      injectedExtension,
    };

    return {
      success: true,
      extension,
      accounts,
    };
  } catch (error) {
    console.error("Failed to connect to extension:", error);

    let errorMessage = "Failed to connect to wallet extension";
    if (error instanceof Error) {
      if (error.message.includes("denied")) {
        errorMessage = "Connection was denied by the wallet";
      } else if (error.message.includes("not found")) {
        errorMessage = "Wallet extension not found";
      } else {
        errorMessage = error.message;
      }
    }

    return {
      success: false,
      error: errorMessage,
    };
  }
};

/**
 * Disconnect from the currently connected extension
 * @returns Promise resolving to disconnection result
 */
export const disconnectFromExtension = async (): Promise<{
  success: boolean;
  error?: string;
}> => {
  try {
    // Note: polkadot-api/pjs-signer doesn't have a direct disconnect method
    // The connection is typically managed by the extension itself
    // We just need to clear our local state

    return {
      success: true,
    };
  } catch (error) {
    console.error("Failed to disconnect from extension:", error);
    return {
      success: false,
      error: "Failed to disconnect from wallet",
    };
  }
};

/**
 * Select an account from the available accounts
 * @param accounts Available accounts
 * @param accountAddress Address of the account to select
 * @returns Promise resolving to selection result
 */
export const selectAccountFromList = async (
  accounts: UserAccount[],
  accountAddress: string
): Promise<{
  success: boolean;
  account?: UserAccount;
  error?: string;
}> => {
  try {
    const account = accounts.find((acc) => acc.address === accountAddress);

    if (!account) {
      return {
        success: false,
        error: "Account not found",
      };
    }

    return {
      success: true,
      account,
    };
  } catch (error) {
    console.error("Failed to select account:", error);
    return {
      success: false,
      error: "Failed to select account",
    };
  }
};

/**
 * Validate connection session
 * @param extensionIdentifier Extension identifier
 * @param accountAddress Account address
 * @returns Promise resolving to validation result
 */
export const validateConnectionSession = async (
  extensionIdentifier: string,
  accountAddress: string
): Promise<{
  isValid: boolean;
  extensionAvailable: boolean;
  accountAvailable: boolean;
}> => {
  try {
    // Check if extension is still available
    const { isExtensionAvailable } = await import("./detection");
    const extensionAvailable = await isExtensionAvailable(extensionIdentifier);

    if (!extensionAvailable) {
      return {
        isValid: false,
        extensionAvailable: false,
        accountAvailable: false,
      };
    }

    // Try to reconnect and check if account is still available
    const connectionResult = await connectToExtension(extensionIdentifier);

    if (!connectionResult.success || !connectionResult.accounts) {
      return {
        isValid: false,
        extensionAvailable: true,
        accountAvailable: false,
      };
    }

    const accountAvailable = connectionResult.accounts.some(
      (acc) => acc.address === accountAddress
    );

    return {
      isValid: extensionAvailable && accountAvailable,
      extensionAvailable,
      accountAvailable,
    };
  } catch (error) {
    console.error("Failed to validate connection session:", error);
    return {
      isValid: false,
      extensionAvailable: false,
      accountAvailable: false,
    };
  }
};
