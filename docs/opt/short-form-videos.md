# Short-Form Video Scripts (TikTok/Reels/Shorts)

## Video 1: Create a Vault (60 seconds)

### Script

**[0:00-0:05] HOOK**
> "Create a DeFi vault in 60 seconds. Watch this."

**[0:05-0:15] INTRO**
> "DeFindex lets you add yield to your wallet. First step: create a vault."

**[0:15-0:35] CODE**
*[Screen recording: Postman or VS Code]*
> "POST to the factory endpoint. Set your roles, fees, assets, and strategies."

```javascript
POST api.defindex.io/factory/create-vault-deposit

{
  "roles": { "0": "addr", "1": "addr", "2": "addr", "3": "addr" },
  "vault_fee_bps": 100,
  "assets": [{ "address": "token", "strategies": [...] }],
  "name_symbol": { "name": "MyVault", "symbol": "MV" },
  "caller": "your_address",
  "deposit_amounts": [10000000]
}
```

**[0:35-0:45] RESPONSE**
> "Sign the XDR, send it, and boom. Your vault is live."

**[0:45-0:55] RESULT**
> "Now you can handle deposits, withdrawals, and show APY to users."

**[0:55-1:00] CTA**
> "Full tutorial link in bio. Go build."

---

## Video 2: DeFindex API - Deposit (60 seconds)

### Script

**[0:00-0:05] HOOK**
> "DeFi deposits with an API call. Here's how."

**[0:05-0:15] SETUP**
> "DeFindex API. Base URL: api.defindex.io"

**[0:15-0:35] DEPOSIT CODE**
*[Screen recording: code]*
```javascript
// Step 1: Request deposit transaction
const result = await fetch(
  `${API}/vault/${VAULT}/deposit?network=testnet`,
  {
    method: 'POST',
    body: JSON.stringify({
      amounts: [10000000],
      caller: userAddress,
      invest: true,
      slippageBps: 100
    })
  }
);

// Step 2: Get unsigned XDR
const { xdr } = await result.json();
```

**[0:35-0:45] SIGN & SEND**
> "User signs with Freighter. Send to /send endpoint."
```javascript
const signed = await freighter.signTransaction(xdr);
await fetch(`${API}/send`, { body: { xdr: signed } });
```

**[0:45-0:55] RESULT**
> "Done. User's funds are now earning yield."

**[0:55-1:00] CTA**
> "API docs in bio."

---

## Video 3: Get Balance & APY (60 seconds)

### Script

**[0:00-0:05] HOOK**
> "Show your users their DeFi yield. Two API calls."

**[0:05-0:20] BALANCE**
*[Screen recording: code]*
```javascript
// Get user balance
const balance = await fetch(
  `${API}/vault/${VAULT}/balance?from=${userAddress}&network=testnet`
);

const { shares, amount } = await balance.json();
console.log(`Balance: ${amount} tokens`);
```

**[0:20-0:35] APY**
```javascript
// Get vault APY
const apy = await fetch(
  `${API}/vault/${VAULT}/apy?network=testnet`
);

const { apy: currentApy } = await apy.json();
console.log(`APY: ${currentApy}%`);
```

**[0:35-0:50] UI**
*[Mockup wallet UI]*
> "Display in your UI. Users see their balance and earnings in real-time."

**[0:50-1:00] CTA**
> "Full integration guide. Link in bio."

---

## Video 4: Vault Roles Explained (45 seconds)

### Script

**[0:00-0:05] HOOK**
> "DeFindex vault roles in 45 seconds."

**[0:05-0:40] ROLES**
*[Animated graphics for each role]*

> "Every vault has 4 roles."

> "Zero: Emergency Manager. Pauses strategies when things go wrong."

> "One: Fee Receiver. Gets the vault fees."

> "Two: Manager. General admin access."

> "Three: Rebalance Manager. Moves funds between strategies."

**[0:40-0:45] CTA**
> "Same address for all or different ones. Your choice."

---

## Video 5: API Endpoints Cheatsheet (45 seconds)

### Script

**[0:00-0:05] HOOK**
> "DeFindex API cheatsheet. Save this."

**[0:05-0:40] ENDPOINTS**
*[Fast-paced text appearing]*

```
BASE: api.defindex.io

GET /vault/:addr → vault info
GET /vault/:addr/apy → current APY
GET /vault/:addr/balance?from= → user balance
POST /vault/:addr/deposit → create deposit tx
POST /vault/:addr/withdraw → create withdraw tx
POST /factory/create-vault-deposit → new vault
POST /send → send signed tx
```

**[0:40-0:45] CTA**
> "Docs link in bio. Build something."

---

## General Production Notes

### Style for All Videos
- Vertical format (9:16)
- Fast cuts (2-3 seconds max)
- Subtitles always on
- Code in dark theme, large font
- Consistent color scheme

### Audio
- Upbeat background music
- Clear voice over
- Typing/click sounds for code

### Branding
- DeFindex logo at end
- "Link in bio" every video
- Consistent lower-third style

---

## Series Structure

| Video | Topic | Length | Priority |
|-------|-------|--------|----------|
| 1 | Create Vault | 60s | High |
| 2 | Deposit Flow | 60s | High |
| 3 | Balance & APY | 60s | High |
| 4 | Vault Roles | 45s | Medium |
| 5 | API Cheatsheet | 45s | Medium |

---

## Posting Schedule

### Week 1
- Day 1: Video 1 (Create Vault)
- Day 3: Video 2 (Deposit)
- Day 5: Video 3 (Balance & APY)

### Week 2
- Day 1: Video 4 (Roles)
- Day 3: Video 5 (Cheatsheet)
- Day 5: Recap/compilation

---

## Hashtags

### TikTok
```
#defi #web3 #coding #developer #api #blockchain #stellar #soroban #walletdev
```

### Instagram Reels
```
#developerlife #codinglife #defi #web3 #blockchain #apidev #techeducation
```

### YouTube Shorts
```
#shorts #coding #defi #api #webdevelopment #crypto #blockchain
```
