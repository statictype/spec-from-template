# Quick Start: QF Network Wallet Connection System

**Date**: 2025-10-13
**Feature**: QF Network Wallet Connection System

## Overview

This quick start guide provides the essential information needed to implement the QF Network wallet connection system. The system provides automatic wallet extension discovery, secure connection management, and persistent session handling.

## Prerequisites

- Node.js 18+
- TypeScript 5.0+
- React 19
- A supported wallet extension installed (Polkadot.js, Talisman, SubWallet, etc.)

## Core Dependencies

```bash
# Blockchain integration
npm install polkadot-api @polkadot-api/pjs-signer

# React state management
npm install @tanstack/react-query

# UI components
npm install @radix-ui/react-dropdown-menu @radix-ui/react-dialog
npm install class-variance-authority clsx tailwind-merge lucide-react

# Utilities
npm install @polkadot/util-crypto @polkadot/keyring
```

## Project Structure

```
src/
├── components/
│   ├── wallet/             # WalletConnector, AccountSelector
│   ├── layout/             # Header, Layout components
│   └── ui/                 # shadcn/ui components
├── hooks/
│   ├── useWallet.ts        # Main wallet state management
│   ├── usePolkadotApi.ts   # PAPI client management
│   └── useLocalStorage.ts  # Persistence utilities
├── lib/
│   ├── wallet/             # Extension discovery & connection
│   ├── polkadot/          # PAPI client setup
│   └── utils/             # Formatting & storage utilities
├── contexts/
│   └── WalletContext.tsx   # React Context provider
└── types/
    ├── wallet.ts          # Wallet-related types
    └── api.ts             # API response types
```

## Implementation Flow

### 1. Setup Polkadot API Client

```typescript
// lib/polkadot/client.ts
import { createClient } from 'polkadot-api'
import { getWsProvider } from 'polkadot-api/ws-provider/node'

const QF_NETWORK_ENDPOINT = 'wss://test.qfnetwork.xyz'

export const createQFNetworkClient = () => {
  return createClient(getWsProvider(QF_NETWORK_ENDPOINT))
}
```

### 2. Implement Wallet Detection

```typescript
// lib/wallet/detection.ts
import { getInjectedExtensions } from '@polkadot-api/pjs-signer'

export const detectWalletExtensions = async (): Promise<WalletExtension[]> => {
  const extensions = getInjectedExtensions()

  return extensions.map(ext => ({
    name: ext.name,
    identifier: ext.name.toLowerCase().replace(/\s+/g, '-'),
    version: ext.version,
    isAvailable: true,
    isInstalled: true,
    injectedExtension: ext
  }))
}
```

### 3. Create useWallet Hook

```typescript
// hooks/useWallet.ts
export const useWallet = (): UseWalletReturn => {
  const [connectionState, setConnectionState] = useState<ConnectionState>({
    status: 'disconnected',
    availableExtensions: [],
    accounts: []
  })

  const connectExtension = async (extensionIdentifier: string) => {
    setConnectionState(prev => ({ ...prev, status: 'connecting' }))

    try {
      const extension = await connectInjectedExtension(extensionIdentifier)
      const accounts = await extension.accounts.get()

      setConnectionState({
        status: 'connected',
        connectedExtension: extension,
        accounts: accounts.map(transformAccount),
        // ... other fields
      })
    } catch (error) {
      setConnectionState(prev => ({
        ...prev,
        status: 'error',
        error: transformError(error)
      }))
    }
  }

  return {
    connectionState,
    connectExtension,
    // ... other methods
  }
}
```

### 4. Setup React Context

```typescript
// contexts/WalletContext.tsx
const WalletContext = createContext<UseWalletReturn | null>(null)

export const WalletProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const wallet = useWallet()

  return (
    <WalletContext.Provider value={wallet}>
      {children}
    </WalletContext.Provider>
  )
}

export const useWalletContext = () => {
  const context = useContext(WalletContext)
  if (!context) {
    throw new Error('useWalletContext must be used within WalletProvider')
  }
  return context
}
```

### 5. Build WalletConnector Component

```typescript
// components/wallet/WalletConnector.tsx
export const WalletConnector: React.FC = () => {
  const { availableExtensions, connectExtension, isConnecting } = useWalletContext()

  if (availableExtensions.length === 0) {
    return <NoExtensionsMessage />
  }

  return (
    <div className="grid gap-2">
      {availableExtensions.map(extension => (
        <Button
          key={extension.identifier}
          onClick={() => connectExtension(extension.identifier)}
          disabled={isConnecting}
          className="flex items-center gap-2"
        >
          {extension.icon && <img src={extension.icon} alt="" className="w-5 h-5" />}
          {extension.name}
        </Button>
      ))}
    </div>
  )
}
```

### 6. Create AccountSelector Component

```typescript
// components/wallet/AccountSelector.tsx
export const AccountSelector: React.FC = () => {
  const { accounts, selectedAccount, selectAccount } = useWalletContext()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          {selectedAccount?.name || truncateAddress(selectedAccount?.address || '')}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {accounts.map(account => (
          <DropdownMenuItem
            key={account.address}
            onClick={() => selectAccount(account.address)}
          >
            <div className="flex flex-col">
              <span className="font-medium">{account.name}</span>
              <span className="text-sm text-muted-foreground">
                {truncateAddress(account.address)}
              </span>
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```

### 7. Setup Application Layout

```typescript
// App.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WalletProvider } from './contexts/WalletContext'
import { Header } from './components/layout/Header'
import { WalletConnector } from './components/wallet/WalletConnector'

const queryClient = new QueryClient()

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WalletProvider>
        <div className="min-h-screen bg-background">
          <Header />
          <main className="container mx-auto py-6">
            <WalletConnectionCheck />
          </main>
        </div>
      </WalletProvider>
    </QueryClientProvider>
  )
}

const WalletConnectionCheck: React.FC = () => {
  const { isConnected } = useWalletContext()

  if (!isConnected) {
    return <WalletConnector />
  }

  return <div>Wallet connected! Ready for asset management.</div>
}
```

## Key Implementation Notes

### Session Persistence

```typescript
// hooks/useLocalStorage.ts
export const useWalletPersistence = () => {
  const saveSession = (session: ConnectionSession) => {
    localStorage.setItem('qf-network-wallet-connection', JSON.stringify({
      extensionName: session.extensionIdentifier,
      selectedAccountAddress: session.selectedAccountAddress,
      lastConnected: session.connectedAt.toISOString(),
      autoReconnect: session.autoReconnect
    }))
  }

  const loadSession = (): WalletConnectionPersistence | null => {
    const stored = localStorage.getItem('qf-network-wallet-connection')
    return stored ? JSON.parse(stored) : null
  }

  return { saveSession, loadSession }
}
```

### Error Handling

```typescript
// lib/wallet/errors.ts
export const handleWalletError = (error: unknown): WalletConnectionError => {
  if (error instanceof Error) {
    if (error.message.includes('denied')) {
      return {
        code: 'CONNECTION_DENIED',
        message: 'Connection was denied. Please allow the connection in your wallet.',
        recoverable: true,
        timestamp: new Date()
      }
    }
  }

  return {
    code: 'UNKNOWN_ERROR',
    message: 'An unexpected error occurred. Please try again.',
    recoverable: true,
    timestamp: new Date()
  }
}
```

## Testing Strategy

### Unit Tests
- Test wallet detection logic
- Test connection state management
- Test account selection logic
- Test error handling scenarios

### Integration Tests
- Test WalletProvider context functionality
- Test component interactions
- Test localStorage persistence
- Test auto-reconnection flow

### E2E Tests
- Test complete connection flow
- Test account switching
- Test session persistence
- Test error recovery scenarios

## Security Considerations

1. **Never store private keys** - Always use extension signers
2. **Validate all inputs** - Ensure addresses and data are properly formatted
3. **Handle errors gracefully** - Provide clear user feedback
4. **Secure localStorage** - Only store non-sensitive connection metadata

## Performance Optimizations

1. **Lazy load extensions** - Only detect when needed
2. **Debounce connection attempts** - Prevent rapid reconnection attempts
3. **Cache extension data** - Use React Query for efficient caching
4. **Optimize re-renders** - Use proper React optimization patterns

## Next Steps

After implementing the wallet connection system:

1. Add transaction signing capabilities
2. Implement balance querying
3. Add transaction history
4. Build asset management features
5. Add multi-network support