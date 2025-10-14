/**
 * Core wallet-related TypeScript interfaces
 * Based on the data model and API contracts
 */

// External dependencies from polkadot-api/pjs-signer
export interface InjectedExtension {
  name: string;
  version: string;
  enable: (dappName: string) => Promise<InjectedPolkadotAccount>;
  accounts: {
    get: () => Promise<InjectedPolkadotAccount[]>;
    subscribe: (
      cb: (accounts: InjectedPolkadotAccount[]) => void
    ) => () => void;
  };
  signer: {
    signPayload: (payload: any) => Promise<{ signature: string }>;
    signRaw: (raw: any) => Promise<{ signature: string }>;
  };
}

// Actual type returned by connectInjectedExtension
export interface ConnectedInjectedExtension {
  name: string;
  version: string;
  enable: (dappName: string) => Promise<InjectedPolkadotAccount>;
  accounts: {
    get: () => Promise<InjectedPolkadotAccount[]>;
    subscribe: (
      cb: (accounts: InjectedPolkadotAccount[]) => void
    ) => () => void;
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

// Core wallet interfaces
export interface WalletExtension {
  name: string;
  identifier: string;
  version?: string;
  icon?: string;
  isAvailable: boolean;
  isInstalled: boolean;
  injectedExtension?: ConnectedInjectedExtension;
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

export type ConnectionStatus =
  | "disconnected"
  | "connecting"
  | "connected"
  | "error";

export interface ConnectionState {
  status: ConnectionStatus;
  availableExtensions: WalletExtension[];
  connectedExtension?: WalletExtension;
  accounts: UserAccount[];
  selectedAccount?: UserAccount;
  error?: string;
}

// Error types
export type WalletErrorCode =
  | "EXTENSION_NOT_FOUND"
  | "CONNECTION_DENIED"
  | "NO_ACCOUNTS"
  | "ACCOUNT_NOT_AUTHORIZED"
  | "NETWORK_ERROR"
  | "EXTENSION_ERROR"
  | "UNKNOWN_ERROR";

export interface WalletConnectionError {
  code: WalletErrorCode;
  message: string;
  extensionName?: string;
  recoverable: boolean;
  timestamp: Date;
}

// Persistence schema
export interface WalletConnectionPersistence {
  extensionName?: string;
  selectedAccountAddress?: string;
  lastConnected?: string;
  autoReconnect?: boolean;
}
