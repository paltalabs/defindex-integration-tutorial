# DeFindex Wallet Integration Tutorial

Tutorial materials for Issue #766: Step-by-step integration guide for wallets.

## Contents

| File | Description |
|------|-------------|
| [guion-video.md](./guion-video.md) | Main video script (~8 min) covering vault creation and API usage |
| [twitter-thread.md](./twitter-thread.md) | 10-tweet thread + short version + API cheatsheet |
| [short-form-videos.md](./short-form-videos.md) | 5 scripts for TikTok/Reels/Shorts (45-60 sec each) |

---

## Topics Covered

### 1. Vault Creation & Configuration
- Create vault via Factory API
- Configure roles (Emergency Manager, Fee Receiver, Manager, Rebalance Manager)
- Set fees and strategies
- Initial deposit

### 2. DeFindex API Usage
- Base URL: `https://api.defindex.io`
- Get vault info, APY, user balance
- Handle deposits and withdrawals
- Sign and send transactions

---

## API Quick Reference

```
BASE: https://api.defindex.io

# Vault Info
GET /vault/:address?network=testnet

# APY
GET /vault/:address/apy?network=testnet

# User Balance
GET /vault/:address/balance?from=userAddress&network=testnet

# Deposit
POST /vault/:address/deposit?network=testnet
Body: { amounts: [number], caller: string, invest: boolean, slippageBps: number }

# Withdraw
POST /vault/:address/withdraw?network=testnet
Body: { amounts: [number], caller: string, slippageBps: number }

# Withdraw by Shares
POST /vault/:address/withdraw-shares?network=testnet
Body: { shares: number, caller: string, slippageBps: number }

# Create Vault
POST /factory/create-vault-deposit?network=testnet
Body: { roles, vault_fee_bps, assets, name_symbol, caller, deposit_amounts, upgradable }

# Send Transaction
POST /send?network=testnet
Body: { xdr: string }
```

---

## Code Example

```javascript
const API = 'https://api.defindex.io';
const VAULT = 'YOUR_VAULT_ADDRESS';
const NETWORK = 'testnet';

// Get APY
const apy = await fetch(`${API}/vault/${VAULT}/apy?network=${NETWORK}`);
const { apy: currentApy } = await apy.json();

// Deposit
const deposit = await fetch(`${API}/vault/${VAULT}/deposit?network=${NETWORK}`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    amounts: [10000000],
    caller: userAddress,
    invest: true,
    slippageBps: 100
  })
});
const { xdr } = await deposit.json();

// Sign with wallet (Freighter, Albedo, etc.)
const signedXdr = await wallet.signTransaction(xdr);

// Send
await fetch(`${API}/send?network=${NETWORK}`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ xdr: signedXdr })
});
```

---

## Checkpoints

- [x] **Checkpoint 1:** Documentation reviewed, API endpoints mapped
- [x] **Checkpoint 2:** Vault creation flow documented
- [x] **Checkpoint 3:** API usage examples written
- [x] **Checkpoint 4:** All social media content created
- [ ] **Checkpoint 5:** Video recorded
- [ ] **Checkpoint 6:** Edited and published

---

## Resources

- Documentation: https://docs.defindex.io/
- API Docs: https://api.defindex.io/docs
- Postman Collection: `apps/docs/wallet-developer/postman_collection.json`
- SDK Source: `packages/defindex-sdk/`
- Testnet Contracts: `public/testnet.contracts.json`

---

## Content Distribution Plan

### YouTube (Long-form)
- ~8 minute comprehensive tutorial
- Timestamps in description
- Links to docs and Postman

### TikTok/Reels/Shorts (Short-form)
- 5 videos, 45-60 seconds each
- Week 1: Vault, Deposit, Balance
- Week 2: Roles, Cheatsheet

### Twitter/X
- 10-tweet thread (main)
- 5-tweet thread (short version)
- API cheatsheet image
