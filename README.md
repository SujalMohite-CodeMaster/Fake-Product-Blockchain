# Fake Product Identification using Blockchain

A complete decentralized application (DApp) for identifying and verifying authentic products using blockchain technology.

## 🚀 Features

✅ **Smart Contract Features:**
- Store product details on blockchain
- Add approved sellers
- Mark products as sold
- Verify product authenticity
- Immutable product data
- Event logging for all transactions

✅ **Frontend Features:**
- **Manufacturer Page**: Register products and approve sellers
- **Seller Page**: Mark products as sold and transfer ownership
- **Consumer Page**: Verify product authenticity with instant results
- Beautiful responsive UI with Bootstrap
- QR code generation for products
- Real-time blockchain status
- MetaMask wallet integration

✅ **Technology Stack:**
- Solidity v0.5.17 (Smart Contracts)
- Truffle Framework (Compilation & Deployment)
- Ganache (Local Blockchain)
- Web3.js (Blockchain Interaction)
- MetaMask (Wallet Management)
- HTML5, CSS3, JavaScript (Frontend)
- Bootstrap 4 (UI Framework)

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js v16.x or later**
   - Download from: https://nodejs.org/
   - Verify: `node --version`

2. **MetaMask Browser Extension**
   - Download from: https://metamask.io/
   - Install the official MetaMask extension

3. **Ganache (Local Blockchain)**
   - Download from: https://www.trufflesuite.com/ganache
   - Or install via npm: `npm install -g ganache-cli`

4. **Git** (optional, for version control)

---

## 🛠️ Installation Steps

### Step 1: Extract Project Files

Extract the project to your desired location:
```bash
cd C:\Users\YourUsername\Fake-Product-Blockchain
```

### Step 2: Install Dependencies

Install all required npm packages:
```bash
npm install
```

This will install:
- Truffle (v5.5.0)
- Web3.js (v1.8.0)
- Ganache CLI (v6.12.2)
- And other required dependencies

### Step 3: Start Ganache Blockchain

Start the local Ganache blockchain on port 7545:

**Option A: Using Ganache GUI**
1. Open Ganache application
2. Click "New Workspace"
3. Configure Port: 7545
4. Click "Save Workspace"

**Option B: Using Ganache CLI**
```bash
ganache-cli -p 7545
```

Make sure you see accounts created with initial balances. Keep this running.

### Step 4: Configure MetaMask

1. **Open MetaMask** in your browser
2. **Add Ganache Network:**
   - Click Network dropdown → "Add Network"
   - Fill in the following:
     - Network Name: `Ganache`
     - RPC URL: `http://127.0.0.1:7545`
     - Chain ID: `5777`
     - Currency Symbol: `ETH`
   - Click "Save"

3. **Import Ganache Accounts:**
   - In Ganache, click the key icon next to the first account
   - Copy the private key
   - In MetaMask: Click Account → "Import Account"
   - Paste private key and import
   - Repeat for more accounts if needed

---

## 📜 Deploy Smart Contract

### Step 1: Compile Smart Contract

```bash
truffle compile
```

Expected output:
```
Compiling your contracts...
===========================

> Artifacts written to C:\...\build\contracts
> Compilation complete. Watch the file `contracts` directory to be reused.
```

### Step 2: Migrate (Deploy) to Ganache

```bash
truffle migrate --network development
```

**Important:** After migration, copy the contract address from the output. It will look like:
```
Product:
   > contract address:    0x1234567890123456789012345678901234567890
   > transaction hash:    0xabcd...
```

### Step 3: Update Contract Address in app.js

1. Open `src/js/app.js`
2. Find this line (around line 18):
   ```javascript
   const CONTRACT_ADDRESS = "0x0000000000000000000000000000000000000000";
   ```
3. Replace with your deployed contract address:
   ```javascript
   const CONTRACT_ADDRESS = "0x1234567890123456789012345678901234567890";
   ```
4. Save the file

---

## 🌐 Run the Application

### Option A: Using Live Server (Recommended)

1. **Install Live Server Extension** (if not already installed)
   - VS Code: Install "Live Server" by Ritwick Dey
   - or use `npx live-server`

2. **Start Live Server:**
   ```bash
   cd src
   npx live-server
   ```

3. Browser will open automatically at `http://127.0.0.1:8080`

### Option B: Using Simple HTTP Server

```bash
cd src
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

### Option C: Using Node.js http-server

```bash
npm install -g http-server
cd src
http-server -p 8080
```

---

## 🔧 Using the Application

### 1. **Home Page** (index.html)
   - Overview of the system
   - Links to all sections
   - Blockchain connection status

### 2. **Manufacturer Page** (manufacturer.html)

   **Add Product:**
   - Enter product name
   - Click "Register Product"
   - Product gets unique ID on blockchain
   - View product QR code

   **Add Seller:**
   - Enter seller's wallet address
   - Click "Approve Seller"
   - Seller can now sell approved products

   **View Products:**
   - See all products you registered
   - View product details and QR codes

### 3. **Seller Page** (seller.html)

   **Prerequisites:**
   - Must be approved by a manufacturer
   - Switch to approved seller account in MetaMask

   **Sell Product:**
   - Enter Product ID to sell
   - Enter buyer's wallet address
   - Click "Mark as Sold"
   - Ownership transfers on blockchain

   **View Sales History:**
   - See all products you've sold
   - View transaction details

### 4. **Verify Page** (verify.html)

   **Check Product Authenticity:**
   - Enter Product ID
   - Click "Verify Product"
   - Get instant result: GENUINE or FAKE
   - View complete product details
   - See product QR code

   **Statistics:**
   - Total products registered
   - Number of verifications
   - Blockchain status

---

## 🎯 Complete Workflow Example

### Scenario: Product Registration → Sale → Verification

1. **Manufacturer Role (Account 1)**
   ```
   1. Go to Manufacturer page
   2. Register Product → "iPhone 13 Pro"
   3. Product ID: 1 is generated
   4. Go to "Add Seller" tab
   5. Approve seller with Account 2's address
   ```

2. **Switch to Seller Account (Account 2)**
   ```
   MetaMask: Switch to imported account 2
   1. Go to Seller page
   2. Verify you're "Approved"
   3. Enter Product ID: 1
   4. Enter buyer's address (Account 3)
   5. Click "Mark as Sold"
   ```

3. **Consumer Role (Any Account)**
   ```
   1. Go to Verify page
   2. Enter Product ID: 1
   3. Click "Verify Product"
   4. Result: "GENUINE PRODUCT" ✓
   5. View complete product details
   ```

---

## 🐛 Troubleshooting

### Issue: MetaMask shows "Provider Error"
**Solution:**
- Ensure Ganache is running on port 7545
- Refresh the page
- Check MetaMask network settings

### Issue: Contract not loading
**Solution:**
- Verify CONTRACT_ADDRESS in app.js is correct
- Run `truffle migrate --network development` again
- Copy new contract address to app.js

### Issue: Transaction fails
**Solution:**
- Ensure you have enough ETH balance (Ganache gives free test ETH)
- Check you're using the correct account
- Verify product ID exists

### Issue: Solidity compilation error
**Solution:**
```bash
npm install truffle@latest -g
truffle compile
```

### Issue: Port 7545 already in use
**Solution:**
- Change Ganache port to 7546
- Update truffle-config.js to match new port

### Issue: MetaMask not detecting transactions
**Solution:**
- Clear MetaMask cache: Settings → Clear Activity Tab
- Wait 30 seconds for block confirmation

---

## 📝 Key Contract Functions

### For Manufacturers:
```solidity
addProduct(string _name) → uint256
→ Register a new product, returns Product ID

addSeller(address _sellerAddress) → void
→ Approve a seller to sell your products
```

### For Sellers:
```solidity
sellProduct(uint256 _productId, address _buyerAddress) → bool
→ Mark product as sold and transfer ownership
```

### For Consumers:
```solidity
verifyProduct(uint256 _productId) → bool
→ Check if product is genuine (true = genuine, false = fake)

getProductDetails(uint256 _productId) → struct
→ Get all product information
```

### View Functions (Read-only):
```solidity
getTotalProducts() → uint256
isApprovedSeller(address _sellerAddress) → bool
getManufacturerProducts(address _manufacturerAddress) → uint256[]
getSellerProducts(address _sellerAddress) → uint256[]
```

---

## 🔐 Security Features

✓ **Smart Contract Security:**
- Solidity v0.5.17 (audited version)
- Modifier-based access control
- Immutable product data
- Event logging for all transactions

✓ **Frontend Security:**
- MetaMask integration (no private keys stored)
- HTTPS ready for production
- Input validation
- Error handling

---

## 📊 Gas Estimation

Typical transactions on Ganache:

| Function | Gas Used | Cost (Wei) |
|----------|----------|-----------|
| addProduct | ~60,000 | ~1,200,000 |
| addSeller | ~50,000 | ~1,000,000 |
| sellProduct | ~70,000 | ~1,400,000 |
| verifyProduct (view) | 0 | 0 |

---

## 🎓 Learning Resources

### Solidity:
- https://docs.soliditylang.org/
- https://solidity-by-example.org/

### Web3.js:
- https://web3js.readthedocs.io/
- https://ethereum.org/en/developers/

### Truffle:
- https://trufflesuite.com/docs/truffle/
- https://github.com/trufflesuite/truffle

### Blockchain Basics:
- https://ethereum.org/en/learn/
- https://www.blocknative.com/blog

---

## 📦 Project Structure

```
Fake-Product-Blockchain/
├── contracts/
│   └── Product.sol          # Smart contract
├── migrations/
│   └── 1_deploy.js          # Deployment script
├── src/
│   ├── index.html           # Home page
│   ├── manufacturer.html    # Manufacturer page
│   ├── seller.html          # Seller page
│   ├── verify.html          # Verification page
│   └── js/
│       └── app.js           # Web3.js integration
├── package.json             # NPM dependencies
├── truffle-config.js        # Truffle configuration
└── README.md               # This file
```

---

## 🚀 Deployment to Testnet (Optional)

To deploy to Ethereum testnet (Sepolia), Ropsten, or Goerli:

1. Get testnet ETH from faucet
2. Update truffle-config.js with testnet RPC URL
3. Run: `truffle migrate --network <testnet-name>`
4. Update contract address in app.js

---

## 📄 License

This project is open source and available under the ISC License.

---

## 👨‍💻 Support & Questions

For issues or questions:
1. Check the Troubleshooting section
2. Review the code comments
3. Visit Ethereum documentation
4. Check Truffle forum: https://github.com/trufflesuite/truffle

---

## 🎉 Congratulations!

You now have a fully functional blockchain-based product verification system! 

**Next Steps:**
- Register test products
- Test the complete workflow
- Explore smart contract interactions
- Customize for your use case
- Deploy to testnet or mainnet

Happy blockchain development! 🚀

---

**Version:** 1.0.0  
**Last Updated:** 2024  
**Created with:** Solidity, Truffle, Web3.js, MetaMask
