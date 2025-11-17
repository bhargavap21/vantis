// This file MUST be imported first, before any other Midnight SDK imports
import { NetworkId, setNetworkId } from '@midnight-ntwrk/midnight-js-network-id';

// Set the network ID globally before any other modules load
setNetworkId(NetworkId.TestNet);

console.log('✅ Bootstrap: Set NetworkId to TestNet');

// Re-export for convenience
export { NetworkId, setNetworkId };
