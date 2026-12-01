
# TokenizeArt Architecture

## 1. Overview

TokenizeArt is divided into two main parts:

- **Mandatory:** Implements the basic NFT functionality.
- **Bonus:** Extends the project with on-chain artwork inscription and a graphical minting website.

Both parts use blockchain technology to create and manage NFTs.

## 2. Mandatory Architecture

The Mandatory part focuses on creating an NFT smart contract and deploying it to a public blockchain.

Main components:

- Solidity smart contract.
- ERC-721 NFT standard.
- Artwork and metadata.
- Blockchain deployment.
- NFT ownership verification.

The smart contract manages NFT creation and ownership.

## 3. Bonus Architecture

The Bonus part introduces three main components:

### Smart Contract

The `TokenizeArtBonus` contract is responsible for:

- Managing the NFT collection.
- Storing artwork information.
- Managing on-chain image inscription.
- Generating NFT metadata through `tokenURI()`.
- Minting NFTs.
- Managing ownership and transfers.

### Image Storage

The artwork is stored directly on-chain.

Because the image can be larger than a practical single transaction, it is divided into smaller chunks.

The contract uses an `ImageChunk` contract to store each uploaded chunk in deployed contract bytecode.

The main contract keeps the addresses of these chunk contracts and reconstructs the image when needed.

### Frontend Website

The frontend provides a graphical interface for interacting with the smart contract.

It allows users to:

- Connect MetaMask.
- Enter a recipient wallet address.
- Mint an NFT to that address.
- Receive transaction status and confirmation messages.

## 4. Main Workflow

The Bonus workflow is divided into three stages.

### Stage 1: Deployment

Account 1 deploys the `TokenizeArtBonus` contract.

Account 1 becomes the contract owner.

### Stage 2: Inscription

The contract owner runs the inscription script.

The script:

1. Reads the artwork image.
2. Divides the image into chunks.
3. Uploads each chunk to the blockchain.
4. Finalizes the inscription.
5. Mints the first NFT to the deployer.

### Stage 3: Website Minting

The contract owner connects MetaMask to the website.

The owner enters a recipient address and clicks the Mint NFT button.

The smart contract creates a new NFT and assigns ownership to the recipient.

## 5. Ownership Model

There are two different types of ownership.

### Contract Ownership

The contract owner is the wallet that deployed the contract.

In the current implementation, only this wallet can:

- Upload image chunks.
- Finalize the inscription.
- Mint NFTs.

### NFT Ownership

Each NFT has its own owner.

The NFT owner is the wallet returned by:

```javascript
await nft.ownerOf(tokenId);
```

The contract owner and NFT owner can be different addresses.

For example:

| Account | Role |
|---|---|
| Account 1 | Contract owner |
| Account 1 | Owner of NFT #0 |
| Account 2 | Owner of NFT #1 |
| Account 3 | Can receive an NFT transfer |

The current contract allows the NFT owner to transfer their NFT without requiring approval from the contract owner.

## 6. Technology Stack

| Technology | Purpose |
|---|---|
| Solidity | Smart contract development |
| ERC-721 | NFT standard |
| Ethereum Sepolia | Test blockchain |
| Hardhat | Compilation, testing and deployment |
| Ethers.js | Blockchain interaction |
| MetaMask | Wallet connection and transaction signing |
| JavaScript | Frontend logic |
| HTML | Website structure |
| CSS | Website styling |
| Vite | Frontend development server |

## 7. Important Concepts

- **Smart Contract:** A program deployed on the blockchain.
- **NFT:** A unique token identified by its token ID within a contract.
- **Minting:** Creating a new NFT and assigning it to a wallet.
- **Transfer:** Changing the ownership of an existing NFT.
- **Inscription:** Storing the artwork and its metadata directly on-chain.
- **Token URI:** A function that returns the NFT metadata.
- **Contract Owner:** The wallet with administrative permissions in the smart contract.
