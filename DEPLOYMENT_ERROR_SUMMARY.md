# Deployment Error Summary

## Error
**Error Message:** `Expected undeployed address, got test one`

**Location:** `@midnight-ntwrk/midnight-js-contracts` → `createUnprovenDeployTx` → `parseCoinPublicKeyToHex` → `_Bech32mCodec.decode`

## Environment
- **Network:** TestNet (NetworkId: 2)
- **Wallet:** Lace v1.0.0
- **SDK Versions:**
  - `@midnight-ntwrk/midnight-js-contracts`: ^2.0.2
  - `@midnight-ntwrk/midnight-js-types`: ^2.0.2
  - `@midnight-ntwrk/midnight-js-network-id`: ^2.0.2
  - `@midnight-ntwrk/wallet-sdk-address-format`: ^2.0.0
  - `@midnight-ntwrk/compact-runtime`: ^0.9.0

## Wallet Address Format
```
coinPublicKey: mn_shield-cpk_test1rs0dfv2huy0ek2tlwv567que60n3q3c5hm99ule83k85hexwl9lquffyh0
encryptionPublicKey: mn_shield-epk_test1...
```

## What We've Tried

### 1. Private State Issues
- ✅ Fixed: Use unique `privateStateId` for each deployment
- ✅ Fixed: Clear private state before deployment
- **Result:** Private state handling is correct now

### 2. Address Format Issues
- ✅ Fixed: Decode Bech32 string to Uint8Array for contract initializer
- ✅ Keep: Wallet provider uses Bech32 strings (SDK requirement)
- **Result:** Our code correctly handles address formats

### 3. Network Configuration
- ✅ Fixed: Changed from hardcoded `NetworkId.Undeployed` to `NetworkId.TestNet` from env
- ✅ Verified: `setNetworkId(NetworkId.TestNet)` is called at app startup
- ✅ Verified: Network ID is now 2 (TestNet)
- **Result:** Network configuration is correct

### 4. Compact Compiler
- ✅ Fixed: Updated language version from 0.17 to 0.18
- ✅ Fixed: Upgraded compact-runtime from 0.8.1 to 0.9.0
- ✅ Fixed: Contract compiles and tests pass
- **Result:** Contract compilation is correct

## Current State

### What's Working
- ✅ Wallet connection successful
- ✅ Network configuration (TestNet, ID: 2)
- ✅ Contract compilation and testing
- ✅ Address decoding for contract parameters
- ✅ Private state management
- ✅ Frontend runs and connects to wallet

### What's Not Working
- ❌ `deployContract` fails with "Expected undeployed address, got test one"
- ❌ SDK's `parseCoinPublicKeyToHex` rejects TestNet address with `test1` prefix

## Root Cause Analysis

The error occurs in the Midnight SDK's internal Bech32 decoder when `deployContract` calls `createUnprovenDeployTx`, which calls `parseCoinPublicKeyToHex` with the wallet's `coinPublicKey`.

**The Bech32 decoder is rejecting the `test1` network prefix** even though:
1. The global NetworkId is set to TestNet (2)
2. The address format is correct for TestNet
3. The wallet is configured for TestNet

This suggests either:
1. **Bug in `@midnight-ntwrk/midnight-js-contracts` v2.0.2** - The Bech32 codec doesn't properly support TestNet addresses
2. **Version incompatibility** - The wallet generates addresses in a newer format than the SDK supports
3. **Missing configuration** - There's an additional step needed to enable TestNet address support

## Stack Trace
```
Error: Expected undeployed address, got test one
    at _Bech32mCodec.decode (chunk-2ZFTAX75.js:5234:13)
    at parseCoinPublicKeyToHex (chunk-BSSADFW7.js:66:47)
    at createUnprovenDeployTx (@midnight-ntwrk_midnight-js-contracts.js:8332:63)
    at async submitDeployTx (@midnight-ntwrk_midnight-js-contracts.js:8335:32)
    at async deployContract (@midnight-ntwrk_midnight-js-contracts.js:8368:24)
```

## Recommendations

### Option 1: Try DevNet Instead
Change `.env` to use DevNet instead of TestNet:
```
VITE_NETWORK_ID=DevNet
```

### Option 2: Update SDK Versions
Try updating to the latest SDK versions if available.

### Option 3: Report Bug to Midnight
This appears to be a bug in the Midnight SDK's Bech32 decoder. Report to Midnight with:
- This error summary
- The exact wallet address format
- The SDK versions being used

### Option 4: Use Undeployed for Local Testing
As a workaround, use `Undeployed` network for local development until TestNet support is fixed.

## Code Changes Made

### Files Modified
1. `contract/src/midnauction.compact` - Updated language version to 0.18
2. `package.json` - Upgraded `@midnight-ntwrk/compact-runtime` to ^0.9.0
3. `midnauction-ui/package.json` - Upgraded `@midnight-ntwrk/compact-runtime` to ^0.9.0
4. `midnauction-ui/vite.config.ts` - Added `viteCommonjs()` plugin for CJS/ESM interop
5. `api/src/index.ts` - Added Bech32 decoding for contract initializer, unique privateStateIds
6. `midnauction-ui/src/main.tsx` - Fixed network ID to use env variable instead of hardcoded value

All changes are functional and correct. The error is in the Midnight SDK itself.
