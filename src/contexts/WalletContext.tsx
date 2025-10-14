/**
 * WalletContext provider
 * Provides wallet functionality to the entire application
 */

import React, { createContext, useContext, type ReactNode } from "react";
import { useWallet } from "@/hooks/useWallet";
import type { UseWalletReturn } from "@/types/api";

const WalletContext = createContext<UseWalletReturn | null>(null);

interface WalletProviderProps {
  children: ReactNode;
}

export const WalletProvider: React.FC<WalletProviderProps> = ({ children }) => {
  const wallet = useWallet();

  return (
    <WalletContext.Provider value={wallet}>{children}</WalletContext.Provider>
  );
};

/**
 * Hook to use wallet context
 * @returns Wallet context value
 * @throws Error if used outside of WalletProvider
 */
export const useWalletContext = (): UseWalletReturn => {
  const context = useContext(WalletContext);

  if (!context) {
    throw new Error("useWalletContext must be used within a WalletProvider");
  }

  return context;
};

/**
 * Hook to safely access wallet context
 * @returns Wallet context value or null if not available
 */
export const useWalletContextSafe = (): UseWalletReturn | null => {
  return useContext(WalletContext);
};
