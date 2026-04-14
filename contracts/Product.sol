pragma solidity ^0.5.17;

/**
 * @title Product
 * @dev Fake Product Identification using Blockchain
 */
contract Product {
    
    // Struct to store product details
    struct ProductInfo {
        uint256 productId;
        string name;
        address manufacturer;
        address owner;
        bool isSold;
        uint256 createdAt;
    }
    
    // Struct to store seller details
    struct SellerInfo {
        address sellerAddress;
        bool isApproved;
        uint256 registeredAt;
    }
    
    // Struct to store seller product mapping
    struct SellerProduct {
        uint256 productId;
        address sellerAddress;
        uint256 soldAt;
    }
    
    // State variables
    address public contractOwner;
    uint256 public productCounter = 0;
    
    // Mappings to store data
    mapping(uint256 => ProductInfo) public products;
    mapping(address => SellerInfo) public sellers;
    mapping(uint256 => SellerProduct) public sellerProducts;
    mapping(address => uint256[]) public manufacturerProducts;
    mapping(address => uint256[]) public sellerProductList;
    
    // Events
    event ProductAdded(uint256 indexed productId, string name, address indexed manufacturer);
    event SellerAdded(address indexed sellerAddress, address indexed approvedBy);
    event ProductSold(uint256 indexed productId, address indexed seller, address indexed newOwner);
    event ProductVerified(uint256 indexed productId, bool isGenuine);
    
    // Modifiers
    modifier onlyManufacturer(uint256 _productId) {
        require(products[_productId].manufacturer == msg.sender, "Only manufacturer can perform this action");
        _;
    }
    
    modifier onlyApprovedSeller() {
        require(sellers[msg.sender].isApproved, "Seller not approved");
        _;
    }
    
    modifier productExists(uint256 _productId) {
        require(products[_productId].productId != 0, "Product does not exist");
        _;
    }
    
    // Constructor
    constructor() public {
        contractOwner = msg.sender;
    }
    
    /**
     * @dev Add a new product
     * @param _name Name of the product
     */
    function addProduct(string memory _name) public returns (uint256) {
        require(bytes(_name).length > 0, "Product name cannot be empty");
        
        productCounter++;
        uint256 newProductId = productCounter;
        
        products[newProductId] = ProductInfo({
            productId: newProductId,
            name: _name,
            manufacturer: msg.sender,
            owner: msg.sender,
            isSold: false,
            createdAt: now
        });
        
        manufacturerProducts[msg.sender].push(newProductId);
        
        emit ProductAdded(newProductId, _name, msg.sender);
        return newProductId;
    }
    
    /**
     * @dev Add a seller to the approved sellers list
     * @param _sellerAddress Address of the seller
     */
    function addSeller(address _sellerAddress) public {
        require(_sellerAddress != address(0), "Invalid seller address");
        require(!sellers[_sellerAddress].isApproved, "Seller already approved");
        
        sellers[_sellerAddress] = SellerInfo({
            sellerAddress: _sellerAddress,
            isApproved: true,
            registeredAt: now
        });
        
        emit SellerAdded(_sellerAddress, msg.sender);
    }
    
    /**
     * @dev Sell a product (mark as sold)
     * @param _productId ID of the product to sell
     * @param _buyerAddress Address of the buyer
     */
    function sellProduct(uint256 _productId, address _buyerAddress) public 
        onlyApprovedSeller 
        productExists(_productId) 
        returns (bool) 
    {
        require(_buyerAddress != address(0), "Invalid buyer address");
        require(!products[_productId].isSold, "Product already sold");
        require(products[_productId].owner == msg.sender || products[_productId].manufacturer == msg.sender, 
                "You don't have permission to sell this product");
        
        products[_productId].isSold = true;
        products[_productId].owner = _buyerAddress;
        
        sellerProducts[_productId] = SellerProduct({
            productId: _productId,
            sellerAddress: msg.sender,
            soldAt: now
        });
        
        sellerProductList[msg.sender].push(_productId);
        
        emit ProductSold(_productId, msg.sender, _buyerAddress);
        return true;
    }
    
    /**
     * @dev Verify if a product is genuine
     * @param _productId ID of the product to verify
     */
    function verifyProduct(uint256 _productId) public view returns (bool) {
        if (products[_productId].productId == 0) {
            return false; // Product doesn't exist - FAKE
        }
        return true; // Product exists - GENUINE
    }
    
    /**
     * @dev Get product details
     * @param _productId ID of the product
     */
    function getProductDetails(uint256 _productId) public view 
        productExists(_productId) 
        returns (
            uint256 productId,
            string memory name,
            address manufacturer,
            address owner,
            bool isSold,
            uint256 createdAt
        ) 
    {
        ProductInfo storage prod = products[_productId];
        return (
            prod.productId,
            prod.name,
            prod.manufacturer,
            prod.owner,
            prod.isSold,
            prod.createdAt
        );
    }
    
    /**
     * @dev Get all products of a manufacturer
     * @param _manufacturerAddress Address of the manufacturer
     */
    function getManufacturerProducts(address _manufacturerAddress) public view 
        returns (uint256[] memory) 
    {
        return manufacturerProducts[_manufacturerAddress];
    }
    
    /**
     * @dev Get all products sold by a seller
     * @param _sellerAddress Address of the seller
     */
    function getSellerProducts(address _sellerAddress) public view 
        returns (uint256[] memory) 
    {
        return sellerProductList[_sellerAddress];
    }
    
    /**
     * @dev Check if an address is an approved seller
     * @param _sellerAddress Address to check
     */
    function isApprovedSeller(address _sellerAddress) public view returns (bool) {
        return sellers[_sellerAddress].isApproved;
    }
    
    /**
     * @dev Get total number of products
     */
    function getTotalProducts() public view returns (uint256) {
        return productCounter;
    }
}
