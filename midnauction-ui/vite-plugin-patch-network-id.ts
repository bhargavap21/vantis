import { Plugin } from 'vite';
import fs from 'fs';
import path from 'path';

/**
 * Vite plugin to patch the Midnight SDK's network ID in pre-bundled dependencies.
 *
 * This is necessary because Vite pre-bundles dependencies and freezes the network ID
 * at module initialization time, before setNetworkId() can be called.
 */
export function patchMidnightNetworkId(targetNetwork: 'TestNet' | 'Undeployed' | 'DevNet' | 'MainNet' = 'TestNet'): Plugin {
  return {
    name: 'patch-midnight-network-id',

    // Run after Vite finishes optimizing dependencies
    buildStart() {
      const depsDir = path.resolve(__dirname, '.vite/deps');

      // Find the chunk file that contains the network ID state
      if (fs.existsSync(depsDir)) {
        const files = fs.readdirSync(depsDir);
        const chunkFiles = files.filter(f => f.startsWith('chunk-') && f.endsWith('.js'));

        for (const chunkFile of chunkFiles) {
          const filePath = path.join(depsDir, chunkFile);
          let content = fs.readFileSync(filePath, 'utf-8');

          // Check if this chunk contains the network ID initialization
          if (content.includes('var currentNetworkId = NetworkId')) {
            console.log(`🔧 Patching network ID in ${chunkFile} to ${targetNetwork}`);

            // Replace all network ID initializations
            content = content.replace(
              /var currentNetworkId = NetworkId\d+\.(\w+);/g,
              `var currentNetworkId = NetworkId$1.${targetNetwork};`
            );

            // Also match any variations
            content = content.replace(
              /let currentNetworkId = NetworkId\d+\.(\w+);/g,
              `let currentNetworkId = NetworkId$1.${targetNetwork};`
            );

            fs.writeFileSync(filePath, content, 'utf-8');
            console.log(`✅ Successfully patched ${chunkFile}`);
            break;
          }
        }
      }
    },

    // Also run when dev server starts
    configureServer(server) {
      const patchNetworkId = () => {
        const depsDir = path.resolve(__dirname, '.vite/deps');

        if (fs.existsSync(depsDir)) {
          const files = fs.readdirSync(depsDir);
          const chunkFiles = files.filter(f => f.startsWith('chunk-') && f.endsWith('.js'));

          for (const chunkFile of chunkFiles) {
            const filePath = path.join(depsDir, chunkFile);
            if (!fs.existsSync(filePath)) continue;

            let content = fs.readFileSync(filePath, 'utf-8');

            if (content.includes('var currentNetworkId = NetworkId')) {
              console.log(`🔧 [Dev Server] Patching network ID in ${chunkFile} to ${targetNetwork}`);

              content = content.replace(
                /var currentNetworkId = NetworkId\d+\.(\w+);/g,
                `var currentNetworkId = NetworkId$1.${targetNetwork};`
              );

              content = content.replace(
                /let currentNetworkId = NetworkId\d+\.(\w+);/g,
                `let currentNetworkId = NetworkId$1.${targetNetwork};`
              );

              fs.writeFileSync(filePath, content, 'utf-8');
              console.log(`✅ [Dev Server] Successfully patched ${chunkFile}`);

              // Trigger HMR to reload the module
              server.ws.send({
                type: 'full-reload',
                path: '*'
              });

              break;
            }
          }
        }
      };

      // Patch after server is ready
      server.httpServer?.once('listening', () => {
        setTimeout(patchNetworkId, 1000);
      });
    }
  };
}
