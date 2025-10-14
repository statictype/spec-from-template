/**
 * API response types and hook return types
 */

import type {
  ConnectionState,
  WalletExtension,
  UserAccount,
  WalletConnectionError,
} from "./wallet";

// React hook return types
export interface UseWalletReturn {
  // State
  connectionState: ConnectionState;
  availableExtensions: WalletExtension[];
  connectedExtension?: WalletExtension;
  accounts: UserAccount[];
  selectedAccount?: UserAccount;
  isConnecting: boolean;
  isConnected: boolean;
  error?: WalletConnectionError;

  // Actions
  connectExtension: (extensionIdentifier: string) => Promise<void>;
  disconnectExtension: () => Promise<void>;
  selectAccount: (accountAddress: string) => Promise<void>;
  clearError: () => void;
  refreshExtensions: () => Promise<void>;

  // Utilities
  truncateAddress: (
    address: string,
    prefixLength?: number,
    suffixLength?: number
  ) => string;
  formatAccountName: (account: UserAccount) => string;
}

export interface UsePolkadotApiReturn {
  // Client state
  isConnected: boolean;
  isConnecting: boolean;
  error?: string;

  // API client
  api?: any; // Actual polkadot-api client type would be used here

  // Connection management
  connect: () => Promise<void>;
  disconnect: () => void;

  // Network info
  chainInfo?: {
    name: string;
    version: string;
    properties: Record<string, unknown>;
  };
}

// API response types
export interface WalletDetectionResult {
  success: boolean;
  extensions?: WalletExtension[];
  error?: WalletConnectionError;
}

export interface WalletConnectionResult {
  success: boolean;
  extension?: WalletExtension;
  accounts?: UserAccount[];
  error?: WalletConnectionError;
}

export interface AccountSelectionResult {
  success: boolean;
  account?: UserAccount;
  error?: WalletConnectionError;
}

export interface SessionValidationResult {
  isValid: boolean;
  extensionAvailable: boolean;
  accountAvailable: boolean;
}
