/**
 * WalletConnector component
 * Provides wallet extension discovery and connection UI with enhanced feedback
 */

import React, { useState } from "react";
import { Wallet, Download, AlertCircle, RefreshCw, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWalletContext } from "@/contexts/WalletContext";
import { NoExtensionsMessage } from "./NoExtensionsMessage";
import { getErrorResolutionSteps } from "@/lib/wallet/errors";

export const WalletConnector: React.FC = () => {
  const {
    availableExtensions,
    connectExtension,
    isConnecting,
    error,
    clearError,
    refreshExtensions,
  } = useWalletContext();

  const [connectingExtension, setConnectingExtension] = useState<string | null>(
    null
  );
  const [retryCount, setRetryCount] = useState(0);

  const handleConnect = async (extensionIdentifier: string) => {
    setConnectingExtension(extensionIdentifier);
    clearError();
    setRetryCount(0);

    try {
      await connectExtension(extensionIdentifier);
    } finally {
      setConnectingExtension(null);
    }
  };

  const handleRetry = async () => {
    setRetryCount((prev) => prev + 1);
    clearError();
    await refreshExtensions();
  };

  const getConnectionStatus = (extensionIdentifier: string) => {
    if (connectingExtension === extensionIdentifier) {
      return "connecting";
    }
    return "idle";
  };

  if (availableExtensions.length === 0) {
    return <NoExtensionsMessage />;
  }

  return (
    <div className="w-full max-w-md mx-auto space-y-4">
      <div className="text-center space-y-2">
        <Wallet className="w-12 h-12 mx-auto text-muted-foreground" />
        <h2 className="text-2xl font-semibold">Connect Your Wallet</h2>
        <p className="text-muted-foreground">
          Choose a wallet extension to connect to QF Network
        </p>
      </div>

      {/* Enhanced Error Display */}
      {error && (
        <div className="p-4 border border-destructive/20 bg-destructive/10 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
            <div className="space-y-3 flex-1">
              <div>
                <p className="text-sm font-medium text-destructive">
                  Connection Failed
                </p>
                <p className="text-sm text-destructive/80">{error.message}</p>
              </div>

              {/* Error Resolution Steps */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-destructive/80">
                  Try these steps:
                </p>
                <ul className="text-xs text-destructive/70 space-y-1">
                  {getErrorResolutionSteps(error).map((step, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-destructive/50 mt-0.5">•</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Retry Button */}
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleRetry}
                  className="text-destructive border-destructive/20 hover:bg-destructive/10"
                >
                  <RefreshCw className="w-3 h-3 mr-1" />
                  Retry ({retryCount})
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={clearError}
                  className="text-destructive hover:bg-destructive/10"
                >
                  Dismiss
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Enhanced Extension List */}
      <div className="space-y-2">
        {availableExtensions.map((extension) => {
          const status = getConnectionStatus(extension.identifier);
          const isConnectingThis = status === "connecting";

          return (
            <Button
              key={extension.identifier}
              onClick={() => handleConnect(extension.identifier)}
              disabled={isConnecting || isConnectingThis}
              className="w-full justify-start h-12 text-left relative"
              variant="outline"
            >
              <div className="flex items-center gap-3 w-full">
                {extension.icon ? (
                  <img
                    src={extension.icon}
                    alt={`${extension.name} icon`}
                    className="w-6 h-6 rounded"
                  />
                ) : (
                  <Wallet className="w-6 h-6 text-muted-foreground" />
                )}

                <div className="flex-1">
                  <div className="font-medium">{extension.name}</div>
                  {extension.version && (
                    <div className="text-sm text-muted-foreground">
                      Version {extension.version}
                    </div>
                  )}
                </div>

                {/* Status Indicator */}
                <div className="flex items-center gap-2">
                  {isConnectingThis && (
                    <>
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="text-sm text-primary">
                        Connecting...
                      </span>
                    </>
                  )}
                  {isConnectingThis && (
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  )}
                </div>
              </div>
            </Button>
          );
        })}
      </div>

      {/* Refresh Extensions Button */}
      <div className="text-center">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleRetry}
          disabled={isConnecting}
          className="text-muted-foreground"
        >
          <RefreshCw className="w-3 h-3 mr-1" />
          Refresh Extensions
        </Button>
      </div>

      <div className="text-center">
        <p className="text-xs text-muted-foreground">
          Don't have a wallet?{" "}
          <a
            href="https://polkadot.js.org/extension/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline inline-flex items-center gap-1"
          >
            <Download className="w-3 h-3" />
            Install Polkadot.js
          </a>
        </p>
      </div>
    </div>
  );
};
