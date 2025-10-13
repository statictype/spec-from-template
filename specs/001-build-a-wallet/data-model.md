# Data Model: QF Network Wallet Connection System

**Date**: 2025-10-13
**Feature**: QF Network Wallet Connection System

## Core Entities

### WalletExtension
Represents a browser wallet extension that can be detected and connected.

**Fields:**
- `name: string` - Human-readable extension name (e.g., "Polkadot.js", "Talisman")
- `identifier: string` - Unique identifier for the extension (e.g., "polkadot-js")
- `version?: string` - Extension version if available
- `icon?: string` - Extension icon URL or base64 data
- `isAvailable: boolean` - Whether the extension is currently available for connection
- `isInstalled: boolean` - Whether the extension is installed in the browser
- `injectedExtension?: InjectedExtension` - The actual extension object once connected

**Validation Rules:**
- `name` must be non-empty string
- `identifier` must be unique within the application
- `isAvailable` can only be true if `isInstalled` is true

**Relationships:**
- One-to-many with UserAccount (extension can have multiple accounts)
- One-to-one with ConnectionSession (when connected)

### UserAccount
Represents a blockchain account within a connected wallet extension.

**Fields:**
- `address: string` - The account's blockchain address (SS58 format for Substrate)
- `name?: string` - Human-readable account name if provided by the extension
- `type?: string` - Account type (e.g., "sr25519", "ed25519")
- `meta?: Record<string, unknown>` - Additional metadata from the extension
- `isAuthorized: boolean` - Whether the account is authorized for dApp connections
- `extensionIdentifier: string` - Reference to the parent extension

**Validation Rules:**
- `address` must be a valid SS58 address format
- `address` must be unique within an extension's accounts
- `extensionIdentifier` must reference an existing WalletExtension

**Relationships:**
- Many-to-one with WalletExtension
- One-to-one with ConnectionSession (when selected as active account)

### ConnectionSession
Represents the persistent state of a wallet connection.

**Fields:**
- `extensionIdentifier: string` - Reference to the connected extension
- `selectedAccountAddress: string` - Address of the currently selected account
- `connectedAt: Date` - Timestamp when the connection was established
- `lastUsed: Date` - Timestamp of last interaction
- `isActive: boolean` - Whether the connection is currently active
- `autoReconnect: boolean` - Whether to attempt automatic reconnection

**Validation Rules:**
- `selectedAccountAddress` must reference a valid UserAccount within the connected extension
- `connectedAt` cannot be in the future
- `lastUsed` must be >= `connectedAt`

**Relationships:**
- One-to-one with WalletExtension
- One-to-one with UserAccount (selected account)

**State Transitions:**
- `disconnected` → `connecting` → `connected`
- `connected` → `disconnecting` → `disconnected`
- `connected` → `error` → `disconnected`

### ConnectionState
Represents the current status of the wallet connection system.

**Fields:**
- `status: 'disconnected' | 'connecting' | 'connected' | 'error'` - Current connection status
- `availableExtensions: WalletExtension[]` - List of detected extensions
- `connectedExtension?: WalletExtension` - Currently connected extension
- `accounts: UserAccount[]` - Available accounts from connected extension
- `selectedAccount?: UserAccount` - Currently selected account
- `error?: string` - Error message if status is 'error'

**Validation Rules:**
- `connectedExtension` must be null when `status` is 'disconnected'
- `accounts` must be empty when `status` is 'disconnected'
- `selectedAccount` must be null when no accounts are available
- `selectedAccount` must exist in `accounts` array when set

## Derived Data

### TruncatedAddress
Computed from UserAccount for display purposes.

**Computation:**
```typescript
const truncateAddress = (address: string, prefixLength = 6, suffixLength = 4): string => {
  if (address.length <= prefixLength + suffixLength) return address;
  return `${address.slice(0, prefixLength)}...${address.slice(-suffixLength)}`;
};
```

### ExtensionAvailability
Computed status based on browser extension detection.

**Computation:**
- `installed`: Extension object exists in `window.injectedWeb3`
- `available`: Extension is installed and ready for connection
- `connected`: Extension is currently connected and active

## Persistence Schema

### LocalStorage Schema
```typescript
interface WalletConnectionPersistence {
  extensionName?: string;           // Last connected extension identifier
  selectedAccountAddress?: string;  // Last selected account address
  lastConnected?: string;          // ISO date string of last connection
  autoReconnect?: boolean;         // User preference for auto-reconnection
}
```

**Key**: `qf-network-wallet-connection`

**Validation Rules:**
- Data must be JSON serializable
- Dates stored as ISO strings for consistent parsing
- No sensitive data (private keys, seeds) stored

## Error Types

### WalletConnectionError
```typescript
type WalletConnectionError = {
  code: 'EXTENSION_NOT_FOUND' | 'CONNECTION_DENIED' | 'NO_ACCOUNTS' | 'NETWORK_ERROR' | 'UNKNOWN_ERROR';
  message: string;
  extensionName?: string;
  recoverable: boolean;
};
```

### ValidationError
```typescript
type ValidationError = {
  field: string;
  value: unknown;
  constraint: string;
  message: string;
};
```

## Data Flow

### Connection Flow
1. Detect available extensions → `WalletExtension[]`
2. User selects extension → Update `ConnectionState.status` to 'connecting'
3. Connect to extension → Create `ConnectionSession`
4. Retrieve accounts → Populate `UserAccount[]`
5. User selects account → Update `ConnectionSession.selectedAccountAddress`
6. Persist connection → Save to localStorage

### Reconnection Flow
1. Load persisted data → `WalletConnectionPersistence`
2. Validate extension availability → Check `WalletExtension.isAvailable`
3. Attempt reconnection → Restore `ConnectionSession`
4. Validate account availability → Check account still exists
5. Restore state → Update `ConnectionState`

### Disconnection Flow
1. User initiates disconnect → Update `ConnectionState.status` to 'disconnecting'
2. Clean up connection → Clear `ConnectionSession`
3. Clear state → Reset `ConnectionState` to 'disconnected'
4. Update persistence → Clear localStorage (optional, based on user preference)