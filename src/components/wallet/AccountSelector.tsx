/**
 * AccountSelector component
 * Provides account selection UI using shadcn/ui dropdown-menu
 */

import React from "react";
import { ChevronDown, User, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { useWalletContext } from "@/contexts/WalletContext";
import { getAccountInitials } from "@/lib/utils/formatting";

export const AccountSelector: React.FC = () => {
  const { accounts, selectedAccount, selectAccount, truncateAddress } =
    useWalletContext();

  if (!selectedAccount) {
    return null;
  }

  const handleAccountSelect = async (accountAddress: string) => {
    if (accountAddress !== selectedAccount.address) {
      await selectAccount(accountAddress);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="w-full justify-between min-w-[200px]"
        >
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-xs font-medium text-primary">
                {getAccountInitials(selectedAccount)}
              </span>
            </div>
            <div className="text-left">
              <div className="font-medium text-sm">
                {selectedAccount.name || "Unnamed Account"}
              </div>
              <div className="text-xs text-muted-foreground">
                {truncateAddress(selectedAccount.address)}
              </div>
            </div>
          </div>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-80" align="start">
        <div className="p-2">
          <div className="text-sm font-medium text-muted-foreground mb-2">
            Select Account
          </div>
          <div className="text-xs text-muted-foreground">
            {accounts.length} account{accounts.length !== 1 ? "s" : ""}{" "}
            available
          </div>
        </div>

        <DropdownMenuSeparator />

        {accounts.map((account) => (
          <DropdownMenuItem
            key={account.address}
            onClick={() => handleAccountSelect(account.address)}
            className="p-3 cursor-pointer"
          >
            <div className="flex items-center gap-3 w-full">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-primary">
                  {getAccountInitials(account)}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm truncate">
                  {account.name || "Unnamed Account"}
                </div>
                <div className="text-xs text-muted-foreground truncate">
                  {truncateAddress(account.address)}
                </div>
                {account.type && (
                  <div className="text-xs text-muted-foreground">
                    {account.type}
                  </div>
                )}
              </div>

              {account.address === selectedAccount.address && (
                <Check className="w-4 h-4 text-primary flex-shrink-0" />
              )}
            </div>
          </DropdownMenuItem>
        ))}

        {accounts.length === 0 && (
          <div className="p-3 text-center text-sm text-muted-foreground">
            <User className="w-8 h-8 mx-auto mb-2 text-muted-foreground/50" />
            No accounts available
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
