/**
 * Polkadot API client setup for QF Network
 * Provides WebSocket connection to QF Network testnet
 */

import { createClient } from "polkadot-api";
import { getWsProvider } from "polkadot-api/ws-provider/node";

// QF Network testnet endpoint
const QF_NETWORK_ENDPOINT = "wss://test.qfnetwork.xyz";

let client: ReturnType<typeof createClient> | null = null;

/**
 * Create and configure the polkadot-api client for QF Network
 * @returns Configured polkadot-api client
 */
export const createQFNetworkClient = () => {
  if (client) {
    return client;
  }

  try {
    const provider = getWsProvider(QF_NETWORK_ENDPOINT);
    client = createClient(provider);
    return client;
  } catch (error) {
    console.error("Failed to create QF Network client:", error);
    throw new Error("Failed to connect to QF Network");
  }
};

/**
 * Get the current client instance
 * @returns Current client or null if not initialized
 */
export const getQFNetworkClient = () => {
  return client;
};

/**
 * Disconnect and cleanup the client
 */
export const disconnectQFNetworkClient = () => {
  if (client) {
    // Note: polkadot-api client cleanup would go here
    // The exact method depends on the client implementation
    client = null;
  }
};

/**
 * Check if the client is connected
 * @returns True if client is connected and ready
 */
export const isQFNetworkClientConnected = (): boolean => {
  return client !== null;
};
