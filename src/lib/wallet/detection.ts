/**
 * Wallet extension detection utilities
 * Uses getInjectedExtensions() from @polkadot-api/pjs-signer
 */

import { getInjectedExtensions } from "@polkadot-api/pjs-signer";
import type { WalletExtension } from "@/types/wallet";

/**
 * Detect all available wallet extensions in the browser
 * @returns Promise resolving to array of detected extensions
 */
export const detectWalletExtensions = async (): Promise<WalletExtension[]> => {
  try {
    const extensions = getInjectedExtensions();

    // getInjectedExtensions returns an array of extension names (strings)
    return extensions.map((extensionName: string) => ({
      name: extensionName,
      identifier: extensionName.toLowerCase().replace(/\s+/g, "-"),
      isAvailable: true,
      isInstalled: true,
    }));
  } catch (error) {
    console.error("Failed to detect wallet extensions:", error);
    return [];
  }
};

/**
 * Check if a specific extension is available
 * @param identifier Extension identifier to check
 * @returns Promise resolving to boolean indicating availability
 */
export const isExtensionAvailable = async (
  identifier: string
): Promise<boolean> => {
  try {
    const extensions = await detectWalletExtensions();
    return extensions.some(
      (ext) => ext.identifier === identifier && ext.isAvailable
    );
  } catch (error) {
    console.error("Failed to check extension availability:", error);
    return false;
  }
};

/**
 * Get a specific extension by identifier
 * @param identifier Extension identifier
 * @returns Extension or undefined if not found
 */
export const getExtensionByIdentifier = async (
  identifier: string
): Promise<WalletExtension | undefined> => {
  try {
    const extensions = await detectWalletExtensions();
    return extensions.find((ext) => ext.identifier === identifier);
  } catch (error) {
    console.error("Failed to get extension by identifier:", error);
    return undefined;
  }
};

/**
 * Subscribe to extension availability changes
 * Note: This is a simplified implementation. In a real app, you might want
 * to use a more sophisticated approach with event listeners.
 * @param callback Function called when extension availability changes
 * @returns Unsubscribe function
 */
export const subscribeToExtensionChanges = (
  callback: (extensions: WalletExtension[]) => void
): (() => void) => {
  let isSubscribed = true;

  const checkExtensions = async () => {
    if (!isSubscribed) return;

    try {
      const extensions = await detectWalletExtensions();
      callback(extensions);
    } catch (error) {
      console.error("Error in extension change subscription:", error);
    }

    // Check again after a delay
    if (isSubscribed) {
      setTimeout(checkExtensions, 5000); // Check every 5 seconds
    }
  };

  // Start checking
  checkExtensions();

  // Return unsubscribe function
  return () => {
    isSubscribed = false;
  };
};

/**
 * Get supported wallet extensions list
 * This could be expanded to include more wallet types
 */
export const getSupportedWallets = (): string[] => {
  return [
    "polkadot-js",
    "talisman",
    "subwallet",
    "polkagate",
    "fearless-wallet",
  ];
};
