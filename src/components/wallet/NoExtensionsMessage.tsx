/**
 * NoExtensionsMessage component
 * Displays when no wallet extensions are detected
 */

import React from "react";
import { Download, ExternalLink, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const NoExtensionsMessage: React.FC = () => {
  const supportedWallets = [
    { name: "Polkadot.js", url: "https://polkadot.js.org/extension/" },
    { name: "Talisman", url: "https://talisman.xyz/" },
    { name: "SubWallet", url: "https://subwallet.app/" },
    { name: "Polkagate", url: "https://polkagate.xyz/" },
  ];

  return (
    <div className="w-full max-w-md mx-auto space-y-6">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center">
          <AlertTriangle className="w-8 h-8 text-muted-foreground" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-semibold">No Wallet Extensions Found</h2>
          <p className="text-muted-foreground">
            To connect to QF Network, you need to install a compatible wallet
            extension.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-medium text-center">Recommended Wallets</h3>

        <div className="grid gap-2">
          {supportedWallets.map((wallet) => (
            <Button
              key={wallet.name}
              variant="outline"
              className="w-full justify-between h-12"
              asChild
            >
              <a
                href={wallet.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <span className="font-medium">{wallet.name}</span>
                <ExternalLink className="w-4 h-4 text-muted-foreground" />
              </a>
            </Button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <div className="text-center">
          <Button variant="default" className="w-full" asChild>
            <a
              href="https://polkadot.js.org/extension/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Install Polkadot.js Extension
            </a>
          </Button>
        </div>

        <div className="text-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => window.location.reload()}
            className="text-muted-foreground"
          >
            Refresh Page
          </Button>
        </div>
      </div>

      <div className="text-center space-y-2">
        <p className="text-xs text-muted-foreground">
          After installing a wallet extension:
        </p>
        <ol className="text-xs text-muted-foreground space-y-1 text-left">
          <li>1. Refresh this page</li>
          <li>2. Click on your wallet extension</li>
          <li>3. Allow the connection when prompted</li>
        </ol>
      </div>
    </div>
  );
};
