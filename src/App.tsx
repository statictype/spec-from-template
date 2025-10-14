/**
 * Main App component
 * Integrates WalletProvider and layout structure
 */

import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WalletProvider } from "@/contexts/WalletContext";
import { Header } from "@/components/layout/Header";
import { WalletConnector } from "@/components/wallet/WalletConnector";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { useWalletContext } from "@/contexts/WalletContext";

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30 * 1000, // 30 seconds
      retry: 3,
    },
  },
});

const WalletConnectionCheck: React.FC = () => {
  const { isConnected, isConnecting } = useWalletContext();

  if (isConnecting) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Connecting to wallet...</p>
        </div>
      </div>
    );
  }

  if (!isConnected) {
    return <WalletConnector />;
  }

  return (
    <div className="text-center space-y-6 py-12">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
        <svg
          className="w-8 h-8 text-green-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
      <div>
        <h2 className="text-2xl font-semibold mb-2">Wallet Connected!</h2>
        <p className="text-muted-foreground">
          Your wallet is successfully connected to QF Network. You're ready to
          manage your assets.
        </p>
      </div>
    </div>
  );
};

const AppContent: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-6">
        <WalletConnectionCheck />
      </main>
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <WalletProvider>
          <AppContent />
        </WalletProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
