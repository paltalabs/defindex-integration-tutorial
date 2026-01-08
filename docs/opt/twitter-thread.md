# Twitter/X Thread: DeFindex Wallet Integration

## Thread Principal (10 tweets)

---

### Tweet 1 (Hook)
```
Want to add DeFi yield to your wallet?

Here's the complete guide to integrate DeFindex:

✅ Create a vault
✅ Configure strategies
✅ Use the REST API
✅ Handle deposits & withdrawals

Thread 🧵
```

---

### Tweet 2 (What is DeFindex)
```
DeFindex is a protocol on Soroban that simplifies yield for wallets.

Your users deposit → Funds go to audited DeFi strategies → They earn yield automatically.

Two integration options:
• REST API (easier)
• TypeScript SDK (for React apps)
```

---

### Tweet 3 (Create Vault - Intro)
```
STEP 1: Create your vault

A vault is a smart contract that manages user funds and distributes them across strategies.

You create it via the Factory API:

POST https://api.defindex.io/factory/create-vault-deposit
```
**[Attach: Diagram Factory -> Vault -> Strategies]**

---

### Tweet 4 (Create Vault - Code)
```
The request body needs:

• roles: 4 addresses for management
• vault_fee_bps: your fee (100 = 1%)
• assets: tokens + strategies
• name_symbol: vault metadata
• caller: who creates it
• deposit_amounts: initial deposit

👇 Full example
```
**[Attach: Screenshot of JSON body]**

---

### Tweet 5 (Vault Roles)
```
The 4 vault roles:

0️⃣ Emergency Manager - can pause strategies
1️⃣ Fee Receiver - gets the fees
2️⃣ Manager - general admin
3️⃣ Rebalance Manager - moves funds between strategies

You can use the same address for all or different ones.
```

---

### Tweet 6 (API Setup)
```
STEP 2: Use the DeFindex API

Base URL: https://api.defindex.io

Key endpoints:
GET /vault/:address - vault info
GET /vault/:address/apy - current APY
GET /vault/:address/balance?from= - user balance
POST /vault/:address/deposit - deposit
POST /vault/:address/withdraw - withdraw
```

---

### Tweet 7 (Deposit Flow)
```
STEP 3: Handle deposits

1. POST to /deposit with amount + caller
2. API returns unsigned XDR
3. User signs with their wallet (Freighter, etc.)
4. POST signed XDR to /send
5. Done!

The "invest: true" flag auto-deploys to strategies.
```
**[Attach: Code screenshot]**

---

### Tweet 8 (Get Balance & APY)
```
STEP 4: Display balance & APY

// Get user balance
GET /vault/{address}/balance?from={userAddress}

// Get current APY
GET /vault/{address}/apy

Show these in your wallet UI so users see their yield growing.
```
**[Attach: Wallet UI mockup]**

---

### Tweet 9 (Withdraw)
```
STEP 5: Handle withdrawals

Two options:

POST /withdraw
→ Withdraw by token amount

POST /withdraw-shares
→ Withdraw by burning shares

Same flow: get XDR, sign, send.
```

---

### Tweet 10 (CTA)
```
That's it! You now have everything to integrate DeFindex.

Resources:
📚 Docs: docs.defindex.io
🔧 API: api.defindex.io/docs
📮 Postman: [link in replies]

Questions? Join our Discord 👇

Build something awesome! 🚀
```

---

## Thread Corto (5 tweets) - Version Alternativa

### Tweet 1
```
Add DeFi yield to your wallet with DeFindex API 🧵

5 simple steps:
```

### Tweet 2
```
1️⃣ Create a vault via Factory API

POST api.defindex.io/factory/create-vault-deposit

Configure roles, fees, and strategies in one request.
```

### Tweet 3
```
2️⃣ Handle deposits

POST /vault/:address/deposit
→ Get unsigned XDR
→ User signs
→ POST /send

"invest: true" auto-deploys to strategies
```

### Tweet 4
```
3️⃣ Show balance & APY

GET /vault/:address/balance?from=userAddress
GET /vault/:address/apy

Your users see their yield in real-time.
```

### Tweet 5
```
4️⃣ Handle withdrawals

POST /vault/:address/withdraw (by amount)
POST /vault/:address/withdraw-shares (by shares)

Docs: docs.defindex.io
API: api.defindex.io/docs

🚀
```

---

## API Quick Reference (Thread Visual)

```
DeFindex API Cheatsheet 📋

BASE: https://api.defindex.io

🔹 VAULT INFO
GET /vault/:addr

🔹 APY
GET /vault/:addr/apy

🔹 BALANCE
GET /vault/:addr/balance?from=user

🔹 DEPOSIT
POST /vault/:addr/deposit
Body: { amounts, caller, invest, slippageBps }

🔹 WITHDRAW
POST /vault/:addr/withdraw
Body: { amounts, caller, slippageBps }

🔹 CREATE VAULT
POST /factory/create-vault-deposit

🔹 SEND TX
POST /send
Body: { xdr }
```

---

## Hashtags
```
#Soroban #Stellar #DeFi #Web3 #API #BuildOnStellar #DeFindex #WalletDev
```

---

## Best Posting Strategy

1. Post main thread Tuesday-Thursday 10am-12pm EST
2. Quote-tweet individual steps throughout the week
3. Reply with Postman collection link
4. Pin thread to profile during campaign
5. Cross-post to LinkedIn (developer audience)
