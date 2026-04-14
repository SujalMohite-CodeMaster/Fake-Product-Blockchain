/**
 * Main Web3 Application File
 * Handles Web3.js initialization and smart contract interactions
 */

// Global variables
let web3;
let contract;
const CONTRACT_ABI = [
    {
        "constant": true,
        "inputs": [{"name": "_productId", "type": "uint256"}],
        "name": "verifyProduct",
        "outputs": [{"name": "", "type": "bool"}],
        "payable": false,
        "stateMutability": "view",
        "type": "function",
        
    },
    {
        "constant": false,
        "inputs": [{"name": "_name", "type": "string"}],
        "name": "addProduct",
        "outputs": [{"name": "", "type": "uint256"}],
        "payable": false,
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "constant": false,
        "inputs": [{"name": "_sellerAddress", "type": "address"}],
        "name": "addSeller",
        "outputs": [],
        "payable": false,
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "constant": false,
        "inputs": [
            {"name": "_productId", "type": "uint256"},
            {"name": "_buyerAddress", "type": "address"}
        ],
        "name": "sellProduct",
        "outputs": [{"name": "", "type": "bool"}],
        "payable": false,
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "constant": true,
        "inputs": [{"name": "_productId", "type": "uint256"}],
        "name": "getProductDetails",
        "outputs": [
            {"name": "productId", "type": "uint256"},
            {"name": "name", "type": "string"},
            {"name": "manufacturer", "type": "address"},
            {"name": "owner", "type": "address"},
            {"name": "isSold", "type": "bool"},
            {"name": "createdAt", "type": "uint256"}
        ],
        "payable": false,
        "stateMutability": "view",
        "type": "function"
    },
    {
        "constant": true,
        "inputs": [{"name": "_manufacturerAddress", "type": "address"}],
        "name": "getManufacturerProducts",
        "outputs": [{"name": "", "type": "uint256[]"}],
        "payable": false,
        "stateMutability": "view",
        "type": "function"
    },
    {
        "constant": true,
        "inputs": [{"name": "_sellerAddress", "type": "address"}],
        "name": "getSellerProducts",
        "outputs": [{"name": "", "type": "uint256[]"}],
        "payable": false,
        "stateMutability": "view",
        "type": "function"
    },
    {
        "constant": true,
        "inputs": [{"name": "_sellerAddress", "type": "address"}],
        "name": "isApprovedSeller",
        "outputs": [{"name": "", "type": "bool"}],
        "payable": false,
        "stateMutability": "view",
        "type": "function"
    },
    {
        "constant": true,
        "inputs": [],
        "name": "getTotalProducts",
        "outputs": [{"name": "", "type": "uint256"}],
        "payable": false,
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "payable": false,
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "anonymous": false,
        "inputs": [
            {"indexed": true, "name": "productId", "type": "uint256"},
            {"indexed": false, "name": "name", "type": "string"},
            {"indexed": true, "name": "manufacturer", "type": "address"}
        ],
        "name": "ProductAdded",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {"indexed": true, "name": "sellerAddress", "type": "address"},
            {"indexed": true, "name": "approvedBy", "type": "address"}
        ],
        "name": "SellerAdded",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {"indexed": true, "name": "productId", "type": "uint256"},
            {"indexed": true, "name": "seller", "type": "address"},
            {"indexed": true, "name": "newOwner", "type": "address"}
        ],
        "name": "ProductSold",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {"indexed": true, "name": "productId", "type": "uint256"},
            {"indexed": false, "name": "isGenuine", "type": "bool"}
        ],
        "name": "ProductVerified",
        "type": "event"
    }
];

// Contract Address (You'll need to update this after deployment)
// This is a placeholder - replace it with actual deployed contract address
const CONTRACT_ADDRESS = "0xE6cABA439611deF543948f17Eb62b0d67d89EFBf";

/**
 * Initialize Web3
 * Handles Web3 initialization and MetaMask connection
 */
async function initWeb3() {
    try {
        // Check if MetaMask is installed
        if (typeof window.ethereum !== 'undefined') {
            console.log('MetaMask is installed');
            
            // Use MetaMask provider
            web3 = new Web3(window.ethereum);
            
            // Listen for account changes
            window.ethereum.on('accountsChanged', (accounts) => {
                console.log('Account changed:', accounts);
                location.reload();
            });
            
            // Listen for network changes
            window.ethereum.on('chainChanged', (chainId) => {
                console.log('Network changed:', chainId);
                location.reload();
            });
            
            // Initialize contract after checking network
            await checkNetwork();
            
        } else {
            console.error('MetaMask is not installed. Please install MetaMask!');
            console.warn('Attempting fallback to HTTP provider for read-only access');
            
            // Fallback to HTTP provider (read-only)
            web3 = new Web3(new Web3.providers.HttpProvider('http://127.0.0.1:7545'));
        }
    } catch (error) {
        console.error('Error initializing Web3:', error);
    }
}

/**
 * Check if connected to correct network
 * Ganache should be on network ID 5777
 */
async function checkNetwork() {
    try {
        const networkId = await web3.eth.net.getId();
        console.log('Connected Network ID:', networkId);
        
        if (networkId !== 5777) {
            console.warn('Not connected to Ganache network (5777)');
            console.warn('Current network ID:', networkId);
        }
        
        // Initialize contract
        initializeContract();
        
    } catch (error) {
        console.error('Error checking network:', error);
    }
}

/**
 * Initialize Smart Contract
 * Creates contract instance using Web3.js
 */
function initializeContract() {
    try {
        // Check if contract address is set
        if (CONTRACT_ADDRESS === "0x0000000000000000000000000000000000000000") {
            console.warn('Contract address not set. Please deploy the contract first and update CONTRACT_ADDRESS in app.js');
            return;
        }
        
        contract = new web3.eth.Contract(CONTRACT_ABI, CONTRACT_ADDRESS);
        console.log('Contract initialized:', contract);
        
    } catch (error) {
        console.error('Error initializing contract:', error);
    }
}

/**
 * Request Account Access from MetaMask
 * Prompts user to connect MetaMask
 */
async function requestAccountAccess() {
    try {
        if (typeof window.ethereum !== 'undefined') {
            const accounts = await window.ethereum.request({
                method: 'eth_requestAccounts'
            });
            console.log('Accounts accessed:', accounts);
            return accounts;
        }
    } catch (error) {
        console.error('Error requesting account access:', error);
        throw error;
    }
}

/**
 * Get current connected account
 */
async function getCurrentAccount() {
    try {
        const accounts = await web3.eth.getAccounts();
        return accounts[0];
    } catch (error) {
        console.error('Error getting current account:', error);
        return null;
    }
}

/**
 * Check if wallet is connected
 */
async function isWalletConnected() {
    try {
        const accounts = await web3.eth.getAccounts();
        return accounts.length > 0;
    } catch (error) {
        console.error('Error checking wallet connection:', error);
        return false;
    }
}

/**
 * Get current Gas Price
 */
async function getGasPrice() {
    try {
        const gasPrice = await web3.eth.getGasPrice();
        return gasPrice;
    } catch (error) {
        console.error('Error getting gas price:', error);
        return null;
    }
}

/**
 * Get Account Balance
 */
async function getAccountBalance(account) {
    try {
        const balance = await web3.eth.getBalance(account);
        return web3.utils.fromWei(balance, 'ether');
    } catch (error) {
        console.error('Error getting account balance:', error);
        return 0;
    }
}

/**
 * Smart Contract Methods
 */

/**
 * Add Product
 */
async function addProduct(productName, fromAccount) {
    try {
        if (!contract) {
            throw new Error('Contract not initialized');
        }
        
        const tx = contract.methods.addProduct(productName).send({
            from: fromAccount
        });
        
        return tx;
    } catch (error) {
        console.error('Error adding product:', error);
        throw error;
    }
}

/**
 * Add Seller
 */
async function addSeller(sellerAddress, fromAccount) {
    try {
        if (!contract) {
            throw new Error('Contract not initialized');
        }
        
        const tx = contract.methods.addSeller(sellerAddress).send({
            from: fromAccount
        });
        
        return tx;
    } catch (error) {
        console.error('Error adding seller:', error);
        throw error;
    }
}

/**
 * Sell Product
 */
async function sellProduct(productId, buyerAddress, fromAccount) {
    try {
        if (!contract) {
            throw new Error('Contract not initialized');
        }
        
        const tx = contract.methods.sellProduct(productId, buyerAddress).send({
            from: fromAccount
        });
        
        return tx;
    } catch (error) {
        console.error('Error selling product:', error);
        throw error;
    }
}

/**
 * Verify Product
 */
async function verifyProduct(productId) {
    try {
        if (!contract) {
            throw new Error('Contract not initialized');
        }
        
        const isGenuine = await contract.methods.verifyProduct(productId).call();
        return isGenuine;
    } catch (error) {
        console.error('Error verifying product:', error);
        throw error;
    }
}

/**
 * Get Product Details
 */
async function getProductDetails(productId) {
    try {
        if (!contract) {
            throw new Error('Contract not initialized');
        }
        
        const product = await contract.methods.getProductDetails(productId).call();
        return product;
    } catch (error) {
        console.error('Error getting product details:', error);
        throw error;
    }
}

/**
 * Get Manufacturer Products
 */
async function getManufacturerProducts(manufacturerAddress) {
    try {
        if (!contract) {
            throw new Error('Contract not initialized');
        }
        
        const products = await contract.methods.getManufacturerProducts(manufacturerAddress).call();
        return products;
    } catch (error) {
        console.error('Error getting manufacturer products:', error);
        throw error;
    }
}

/**
 * Get Seller Products
 */
async function getSellerProducts(sellerAddress) {
    try {
        if (!contract) {
            throw new Error('Contract not initialized');
        }
        
        const products = await contract.methods.getSellerProducts(sellerAddress).call();
        return products;
    } catch (error) {
        console.error('Error getting seller products:', error);
        throw error;
    }
}

/**
 * Check if Seller is Approved
 */
async function isApprovedSeller(sellerAddress) {
    try {
        if (!contract) {
            throw new Error('Contract not initialized');
        }
        
        const isApproved = await contract.methods.isApprovedSeller(sellerAddress).call();
        return isApproved;
    } catch (error) {
        console.error('Error checking seller approval:', error);
        throw error;
    }
}

/**
 * Get Total Products
 */
async function getTotalProducts() {
    try {
        if (!contract) {
            throw new Error('Contract not initialized');
        }
        
        const total = await contract.methods.getTotalProducts().call();
        return total;
    } catch (error) {
        console.error('Error getting total products:', error);
        throw error;
    }
}

/**
 * Utility Functions
 */

/**
 * Format address to short format
 */
function formatAddress(address) {
    if (!address) return '';
    return address.substring(0, 6) + '...' + address.substring(address.length - 4);
}

/**
 * Check if valid Ethereum address
 */
function isValidAddress(address) {
    return web3.utils.isAddress(address);
}

/**
 * Convert Wei to Ether
 */
function weiToEther(wei) {
    return web3.utils.fromWei(wei, 'ether');
}

/**
 * Convert Ether to Wei
 */
function etherToWei(ether) {
    return web3.utils.toWei(ether, 'ether');
}

/**
 * Log helper
 */
function logTransaction(txHash) {
    console.log('Transaction Hash:', txHash);
    console.log('View on Etherscan: https://etherscan.io/tx/' + txHash);
}

// Export functions for use in HTML
console.log('Web3 App initialized successfully');
