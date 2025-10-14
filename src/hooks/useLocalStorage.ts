/**
 * useLocalStorage hook
 * Provides localStorage utilities for connection persistence
 */

import { useState, useEffect, useCallback } from "react";
import type {
  WalletConnectionPersistence,
  ConnectionSession,
} from "@/types/wallet";
import {
  saveSession,
  loadSession,
  clearSession,
  shouldAutoReconnect,
  setAutoReconnect,
  isLocalStorageAvailable,
} from "@/lib/utils/storage";

export const useLocalStorage = () => {
  const [isAvailable, setIsAvailable] = useState(false);

  useEffect(() => {
    setIsAvailable(isLocalStorageAvailable());
  }, []);

  const saveConnectionSession = useCallback(
    (session: ConnectionSession) => {
      if (!isAvailable) {
        console.warn("localStorage is not available");
        return;
      }
      saveSession(session);
    },
    [isAvailable]
  );

  const loadConnectionSession =
    useCallback((): WalletConnectionPersistence | null => {
      if (!isAvailable) {
        console.warn("localStorage is not available");
        return null;
      }
      return loadSession();
    }, [isAvailable]);

  const clearConnectionSession = useCallback(() => {
    if (!isAvailable) {
      console.warn("localStorage is not available");
      return;
    }
    clearSession();
  }, [isAvailable]);

  const getAutoReconnectSetting = useCallback((): boolean => {
    if (!isAvailable) {
      return true; // Default to true if localStorage unavailable
    }
    return shouldAutoReconnect();
  }, [isAvailable]);

  const updateAutoReconnectSetting = useCallback(
    (enabled: boolean) => {
      if (!isAvailable) {
        console.warn("localStorage is not available");
        return;
      }
      setAutoReconnect(enabled);
    },
    [isAvailable]
  );

  return {
    isAvailable,
    saveConnectionSession,
    loadConnectionSession,
    clearConnectionSession,
    getAutoReconnectSetting,
    updateAutoReconnectSetting,
  };
};
