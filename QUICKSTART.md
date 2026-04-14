# QUICK START GUIDE

## 5-Minute Setup

### 1. Install Ganache
Download and install from: https://www.trufflesuite.com/ganache

### 2. Start Ganache on Port 7545
- Open Ganache
- Click "New Workspace"
- Set Port to 7545
- Copy first account's private key

### 3. Install Dependencies
```bash
npm install
```

### 4. Compile Smart Contract
```bash
truffle compile
```

### 5. Deploy Contract
```bash
truffle migrate --network development
```

**Copy the Contract Address from output**

### 6. Update Contract Address
Edit `src/js/app.js` line 18:
```javascript
const CONTRACT_ADDRESS = "0xYOUR_CONTRACT_ADDRESS";
```

### 7. Start Frontend
```bash
cd src
npx live-server
```

### 8. Use in Browser
- Browser opens at http://127.0.0.1:8080
- Install MetaMask extension
- Import Ganache account
- Switch to Ganache network
- Start using!

## Test Workflow

1. **Manufacturer Page**
   - Add product "Test Phone"
   - Add seller (your second Ganache account)

2. **Switch to Seller Account (in MetaMask)**
   - Go to Seller page
   - Sell the product to another account

3. **Verify Product**
   - Go to Verify page
   - Enter product ID: 1
   - See "GENUINE PRODUCT"

## Common Errors

| Error | Solution |
|-------|----------|
| Provider Error | Restart Ganache on port 7545 |
| Contract not found | Update CONTRACT_ADDRESS in app.js |
| Transaction failed | Ensure enough ETH balance |
| Port in use | Change port in truffle-config.js |

## Network Settings for MetaMask

- Network Name: Ganache
- RPC URL: http://127.0.0.1:7545
- Chain ID: 5777
- Currency: ETH

## Accounts to Use

Get accounts from Ganache:
1. Account 1: Manufacturer
2. Account 2: Seller
3. Account 3: Consumer/Buyer

All have 100 test ETH available.

---

For detailed instructions, see README.md
