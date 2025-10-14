/**
 * Header component
 * Displays app title, connection status, and AccountSelector
 */

import React from "react";
import { Wallet, Wifi, WifiOff, LogOut, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AccountSelector } from "@/components/wallet/AccountSelector";
import { useWalletContext } from "@/contexts/WalletContext";

export const Header: React.FC = () => {
  const {
    isConnected,
    isConnecting,
    selectedAccount,
    connectedExtension,
    disconnectExtension,
  } = useWalletContext();

  const handleDisconnect = async () => {
    await disconnectExtension();
  };

  const getConnectionStatusIcon = () => {
    if (isConnecting) {
      return (
        <div className="w-3 h-3 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      );
    }
    return isConnected ? (
      <Wifi className="w-3 h-3 text-green-500" />
    ) : (
      <WifiOff className="w-3 h-3 text-muted-foreground" />
    );
  };

  const getConnectionStatusText = () => {
    if (isConnecting) return "Connecting...";
    if (isConnected) return "Connected";
    return "Disconnected";
  };

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* App Title */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Wallet className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">QF Network Manager</h1>
              <p className="text-sm text-muted-foreground">
                Wallet Connection System
              </p>
            </div>
          </div>

          {/* Connection Status and Controls */}
          <div className="flex items-center gap-4">
            {/* Connection Status */}
            <div className="flex items-center gap-2 text-sm">
              {getConnectionStatusIcon()}
              <span className="text-muted-foreground">
                {getConnectionStatusText()}
              </span>
            </div>

            {/* Account Selector and Controls */}
            {isConnected && selectedAccount && (
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-sm font-medium">
                    {selectedAccount.name || "Unnamed Account"}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {connectedExtension?.name}
                  </div>
                </div>
                <AccountSelector />

                {/* Connection Controls */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Settings className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={handleDisconnect}>
                      <LogOut className="w-4 h-4 mr-2" />
                      Disconnect Wallet
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
