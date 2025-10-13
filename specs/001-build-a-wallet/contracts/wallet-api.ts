/**
 * Wallet Connection API Contracts
 *
 * TypeScript interfaces defining the contracts for wallet connection operations.
 * These interfaces represent the expected API surface for the wallet system.
 */

// =============================================================================
// External Dependencies (from polkadot-api/pjs-signer)
// =============================================================================

export interface InjectedExtension {
  name: string;
  version: string;
  enable: (dappName: string) => Promise<InjectedPolkadotAccount>;
  accounts: {
    get: () => Promise<InjectedPolkadotAccount[]>;
    subscribe: (cb: (accounts: InjectedPolkadotAccount[]) => void) => () => void;
  };
  signer: {
    signPayload: (payload: any) => Promise<{ signature: string }>;
    signRaw: (raw: any) => Promise<{ signature: string }>;
  };
}

export interface InjectedPolkadotAccount {
  address: string;
  meta: {
    name?: string;
    source: string;
    whenCreated?: number;
    [key: string]: unknown;
  };
  type?: string;
}

// =============================================================================
// Core Wallet Interfaces
// =============================================================================

export interface WalletExtension {
  name: string;
  identifier: string;
  version?: string;
  icon?: string;
  isAvailable: boolean;
  isInstalled: boolean;
  injectedExtension?: InjectedExtension;
}

export interface UserAccount {
  address: string;
  name?: string;
  type?: string;
  meta?: Record<string, unknown>;
  isAuthorized: boolean;
  extensionIdentifier: string;
}

export interface ConnectionSession {
  extensionIdentifier: string;
  selectedAccountAddress: string;
  connectedAt: Date;
  lastUsed: Date;
  isActive: boolean;
  autoReconnect: boolean;
}

export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'error';

export interface ConnectionState {
  status: ConnectionStatus;
  availableExtensions: WalletExtension[];
  connectedExtension?: WalletExtension;
  accounts: UserAccount[];
  selectedAccount?: UserAccount;
  error?: string;
}

// =============================================================================
// Error Types
// =============================================================================

export type WalletErrorCode =
  | 'EXTENSION_NOT_FOUND'
  | 'CONNECTION_DENIED'
  | 'NO_ACCOUNTS'
  | 'ACCOUNT_NOT_AUTHORIZED'
  | 'NETWORK_ERROR'
  | 'EXTENSION_ERROR'
  | 'UNKNOWN_ERROR';

export interface WalletConnectionError {
  code: WalletErrorCode;
  message: string;
  extensionName?: string;
  recoverable: boolean;
  timestamp: Date;
}

// =============================================================================
// Wallet Detection API
// =============================================================================

export interface WalletDetectionAPI {
  /**
   * Detect all available wallet extensions in the browser
   * @returns Promise resolving to array of detected extensions
   */
  detectExtensions(): Promise<WalletExtension[]>;

  /**
   * Check if a specific extension is available
   * @param identifier Extension identifier to check
   * @returns Promise resolving to boolean indicating availability
   */
  isExtensionAvailable(identifier: string): Promise<boolean>;

  /**
   * Subscribe to extension availability changes
   * @param callback Function called when extension availability changes
   * @returns Unsubscribe function
   */
  subscribeToExtensionChanges(
    callback: (extensions: WalletExtension[]) => void
  ): () => void;
}

// =============================================================================
// Wallet Connection API
// =============================================================================

export interface WalletConnectionAPI {
  /**
   * Connect to a specific wallet extension
   * @param extensionIdentifier Unique identifier for the extension
   * @returns Promise resolving to connection result
   */
  connectExtension(extensionIdentifier: string): Promise<{
    success: boolean;
    extension?: WalletExtension;
    accounts?: UserAccount[];
    error?: WalletConnectionError;
  }>;

  /**
   * Disconnect from the currently connected extension
   * @returns Promise resolving to disconnection result
   */
  disconnectExtension(): Promise<{
    success: boolean;
    error?: WalletConnectionError;
  }>;

  /**
   * Select an account from the available accounts
   * @param accountAddress Address of the account to select
   * @returns Promise resolving to selection result
   */
  selectAccount(accountAddress: string): Promise<{
    success: boolean;
    account?: UserAccount;
    error?: WalletConnectionError;
  }>;

  /**
   * Get current connection state
   * @returns Current connection state
   */
  getConnectionState(): ConnectionState;

  /**
   * Subscribe to connection state changes
   * @param callback Function called when connection state changes
   * @returns Unsubscribe function
   */
  subscribeToConnectionState(
    callback: (state: ConnectionState) => void
  ): () => void;
}

// =============================================================================
// Session Persistence API
// =============================================================================

export interface WalletConnectionPersistence {
  extensionName?: string;
  selectedAccountAddress?: string;
  lastConnected?: string;
  autoReconnect?: boolean;
}

export interface SessionPersistenceAPI {
  /**
   * Save connection session to persistent storage
   * @param session Session data to persist
   */
  saveSession(session: ConnectionSession): Promise<void>;

  /**
   * Load connection session from persistent storage
   * @returns Promise resolving to persisted session or null
   */
  loadSession(): Promise<WalletConnectionPersistence | null>;

  /**
   * Clear persisted session data
   */
  clearSession(): Promise<void>;

  /**
   * Check if auto-reconnection is enabled
   * @returns Whether auto-reconnection is enabled
   */
  shouldAutoReconnect(): Promise<boolean>;
}

// =============================================================================
// Auto-Reconnection API
// =============================================================================

export interface AutoReconnectionAPI {
  /**
   * Attempt to restore a previous connection session
   * @returns Promise resolving to reconnection result
   */
  attemptReconnection(): Promise<{
    success: boolean;
    connectionState?: ConnectionState;
    error?: WalletConnectionError;
  }>;

  /**
   * Validate that a saved session is still valid
   * @param persistence Saved session data
   * @returns Promise resolving to validation result
   */
  validateSavedSession(persistence: WalletConnectionPersistence): Promise<{
    isValid: boolean;
    extensionAvailable: boolean;
    accountAvailable: boolean;
  }>;
}

// =============================================================================
// Utility Functions
// =============================================================================

export interface WalletUtilityAPI {
  /**
   * Truncate an address for display purposes
   * @param address Full blockchain address
   * @param prefixLength Number of characters to show at start
   * @param suffixLength Number of characters to show at end
   * @returns Truncated address string
   */
  truncateAddress(address: string, prefixLength?: number, suffixLength?: number): string;

  /**
   * Format account name for display
   * @param account User account to format
   * @returns Formatted display name
   */
  formatAccountName(account: UserAccount): string;

  /**
   * Validate that an address is properly formatted
   * @param address Address string to validate
   * @returns Whether the address is valid
   */
  isValidAddress(address: string): boolean;

  /**
   * Get user-friendly error message from error code
   * @param error Wallet connection error
   * @returns Human-readable error message
   */
  formatErrorMessage(error: WalletConnectionError): string;
}

// =============================================================================
// Main Wallet API
// =============================================================================

export interface WalletAPI extends
  WalletDetectionAPI,
  WalletConnectionAPI,
  SessionPersistenceAPI,
  AutoReconnectionAPI,
  WalletUtilityAPI {}

// =============================================================================
// React Hook Return Types
// =============================================================================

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
  truncateAddress: (address: string, prefixLength?: number, suffixLength?: number) => string;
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