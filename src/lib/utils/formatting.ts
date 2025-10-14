/**
 * Utility functions for address formatting and account name formatting
 */

import type { UserAccount } from "@/types/wallet";

/**
 * Truncate an address for display purposes
 * @param address Full blockchain address
 * @param prefixLength Number of characters to show at start
 * @param suffixLength Number of characters to show at end
 * @returns Truncated address string
 */
export const truncateAddress = (
  address: string,
  prefixLength = 6,
  suffixLength = 4
): string => {
  if (!address) return "";
  if (address.length <= prefixLength + suffixLength) return address;
  return `${address.slice(0, prefixLength)}...${address.slice(-suffixLength)}`;
};

/**
 * Format account name for display
 * @param account User account to format
 * @returns Formatted display name
 */
export const formatAccountName = (account: UserAccount): string => {
  if (account.name) {
    return account.name;
  }
  return truncateAddress(account.address);
};

/**
 * Validate that an address is properly formatted
 * @param address Address string to validate
 * @returns Whether the address is valid
 */
export const isValidAddress = (address: string): boolean => {
  if (!address) return false;
  // Basic SS58 address validation (Substrate format)
  // SS58 addresses typically start with specific prefixes and are 32-48 characters
  const ss58Regex = /^[1-9A-HJ-NP-Za-km-z]{32,48}$/;
  return ss58Regex.test(address);
};

/**
 * Format account display with name and address
 * @param account User account to format
 * @returns Formatted display string
 */
export const formatAccountDisplay = (account: UserAccount): string => {
  const name = account.name || "Unnamed Account";
  const address = truncateAddress(account.address);
  return `${name} (${address})`;
};

/**
 * Get account initials for avatar display
 * @param account User account
 * @returns Initials string
 */
export const getAccountInitials = (account: UserAccount): string => {
  if (account.name) {
    return account.name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  }
  // Use first two characters of address if no name
  return account.address.slice(0, 2).toUpperCase();
};
