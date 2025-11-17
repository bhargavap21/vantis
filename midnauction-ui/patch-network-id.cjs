#!/usr/bin/env node

/**
 * Script to patch the Midnight SDK's network ID in Vite's pre-bundled dependencies.
 * Run this after Vite finishes pre-bundling (after "npm run dev" starts).
 */

const fs = require('fs');
const path = require('path');

const TARGET_NETWORK = 'TestNet'; // Change this to switch networks
const DEPS_DIR = path.join(__dirname, '.vite', 'deps');

function patchNetworkId() {
  if (!fs.existsSync(DEPS_DIR)) {
    console.log('❌ .vite/deps directory not found. Run dev server first.');
    process.exit(1);
  }

  const files = fs.readdirSync(DEPS_DIR);
  const chunkFiles = files.filter(f => f.startsWith('chunk-') && f.endsWith('.js'));

  let patched = false;

  for (const chunkFile of chunkFiles) {
    const filePath = path.join(DEPS_DIR, chunkFile);
    let content = fs.readFileSync(filePath, 'utf-8');

    // Check if this chunk contains the network ID initialization
    if (content.includes('var currentNetworkId = NetworkId')) {
      console.log(`🔧 Patching network ID in ${chunkFile} to ${TARGET_NETWORK}`);

      // Replace network ID initialization
      const originalContent = content;
      content = content.replace(
        /var currentNetworkId = NetworkId\d+\.\w+;/g,
        (match) => {
          const idNum = match.match(/NetworkId(\d+)/)[1];
          return `var currentNetworkId = NetworkId${idNum}.${TARGET_NETWORK};`;
        }
      );

      if (content !== originalContent) {
        fs.writeFileSync(filePath, content, 'utf-8');
        console.log(`✅ Successfully patched ${chunkFile}`);
        patched = true;
        break;
      }
    }
  }

  if (!patched) {
    console.log('⚠️  Could not find network ID initialization to patch');
    process.exit(1);
  }
}

// Watch for changes if --watch flag is provided
if (process.argv.includes('--watch')) {
  console.log('👀 Watching for .vite/deps changes...');

  const watchDir = path.dirname(DEPS_DIR);
  if (fs.existsSync(watchDir)) {
    fs.watch(watchDir, { recursive: true }, (eventType, filename) => {
      if (filename && filename.includes('chunk-') && filename.endsWith('.js')) {
        console.log(`📝 Detected change in ${filename}, patching...`);
        setTimeout(patchNetworkId, 500); // Debounce
      }
    });
  }

  // Do initial patch
  if (fs.existsSync(DEPS_DIR)) {
    patchNetworkId();
  }
} else {
  patchNetworkId();
}
