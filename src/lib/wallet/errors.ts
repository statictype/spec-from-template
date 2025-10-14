/**
 * Error handling utilities for wallet operations
 * Provides user-friendly error messages and error transformation
 */

import type { WalletConnectionError, WalletErrorCode } from "@/types/wallet";

/**
 * Transform unknown errors into WalletConnectionError objects
 * @param error Unknown error
 * @param extensionName Optional extension name for context
 * @returns WalletConnectionError object
 */
export const transformWalletError = (
  error: unknown,
  extensionName?: string
): WalletConnectionError => {
  if (error instanceof Error) {
    const message = error.message.toLowerCase();

    // Determine error code based on message content
    let code: WalletErrorCode = "UNKNOWN_ERROR";
    let userMessage = "An unexpected error occurred. Please try again.";
    let recoverable = true;

    if (message.includes("denied") || message.includes("rejected")) {
      code = "CONNECTION_DENIED";
      userMessage =
        "Connection was denied. Please allow the connection in your wallet.";
    } else if (
      message.includes("not found") ||
      message.includes("not available")
    ) {
      code = "EXTENSION_NOT_FOUND";
      userMessage =
        "Wallet extension not found. Please install a supported wallet.";
    } else if (
      message.includes("no accounts") ||
      message.includes("no authorized")
    ) {
      code = "NO_ACCOUNTS";
      userMessage =
        "No accounts found. Please create or authorize accounts in your wallet.";
    } else if (message.includes("network") || message.includes("connection")) {
      code = "NETWORK_ERROR";
      userMessage =
        "Network connection error. Please check your internet connection.";
    } else if (message.includes("extension")) {
      code = "EXTENSION_ERROR";
      userMessage = "Wallet extension error. Please try refreshing the page.";
    }

    return {
      code,
      message: userMessage,
      extensionName,
      recoverable,
      timestamp: new Date(),
    };
  }

  // Handle non-Error objects
  return {
    code: "UNKNOWN_ERROR",
    message: "An unexpected error occurred. Please try again.",
    extensionName,
    recoverable: true,
    timestamp: new Date(),
  };
};

/**
 * Get user-friendly error message from error code
 * @param error Wallet connection error
 * @returns Human-readable error message
 */
export const formatErrorMessage = (error: WalletConnectionError): string => {
  const baseMessages: Record<WalletErrorCode, string> = {
    EXTENSION_NOT_FOUND: "Wallet extension not found",
    CONNECTION_DENIED: "Connection denied by wallet",
    NO_ACCOUNTS: "No accounts available",
    ACCOUNT_NOT_AUTHORIZED: "Account not authorized",
    NETWORK_ERROR: "Network connection error",
    EXTENSION_ERROR: "Wallet extension error",
    UNKNOWN_ERROR: "Unknown error occurred",
  };

  return baseMessages[error.code] || "An error occurred";
};

/**
 * Get actionable guidance for error resolution
 * @param error Wallet connection error
 * @returns Array of actionable steps
 */
export const getErrorResolutionSteps = (
  error: WalletConnectionError
): string[] => {
  const steps: Record<WalletErrorCode, string[]> = {
    EXTENSION_NOT_FOUND: [
      "Install a supported wallet extension (Polkadot.js, Talisman, SubWallet)",
      "Refresh the page after installation",
      "Make sure the extension is enabled in your browser",
    ],
    CONNECTION_DENIED: [
      'Click "Allow" when prompted by your wallet',
      "Check if the extension is unlocked",
      "Try connecting again",
    ],
    NO_ACCOUNTS: [
      "Create an account in your wallet extension",
      "Import an existing account",
      "Make sure accounts are authorized for dApp connections",
    ],
    ACCOUNT_NOT_AUTHORIZED: [
      "Authorize the account in your wallet extension",
      "Check wallet permissions",
      "Try selecting a different account",
    ],
    NETWORK_ERROR: [
      "Check your internet connection",
      "Try refreshing the page",
      "Check if QF Network is accessible",
    ],
    EXTENSION_ERROR: [
      "Refresh the page",
      "Restart your browser",
      "Update your wallet extension",
    ],
    UNKNOWN_ERROR: [
      "Try refreshing the page",
      "Check browser console for more details",
      "Contact support if the issue persists",
    ],
  };

  return steps[error.code] || steps.UNKNOWN_ERROR;
};

/**
 * Check if an error is recoverable
 * @param error Wallet connection error
 * @returns Whether the error is recoverable
 */
export const isErrorRecoverable = (error: WalletConnectionError): boolean => {
  return error.recoverable;
};

/**
 * Create a standardized error object
 * @param code Error code
 * @param message Error message
 * @param extensionName Optional extension name
 * @returns WalletConnectionError object
 */
export const createWalletError = (
  code: WalletErrorCode,
  message: string,
  extensionName?: string
): WalletConnectionError => {
  return {
    code,
    message,
    extensionName,
    recoverable: true,
    timestamp: new Date(),
  };
};

/**
 * Log error for debugging purposes
 * @param error Error to log
 * @param context Additional context
 */
export const logWalletError = (
  error: WalletConnectionError,
  context?: string
): void => {
  console.error("Wallet Error:", {
    code: error.code,
    message: error.message,
    extensionName: error.extensionName,
    timestamp: error.timestamp,
    context,
  });
};
