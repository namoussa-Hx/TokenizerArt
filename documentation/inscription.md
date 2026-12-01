
# TokenizeArt Bonus — Deployment and Inscription

## 1. Overview

This document explains how to compile, test, deploy and inscribe the Bonus NFT smart contract on Ethereum Sepolia.

All commands in this document should be executed from the `Bonus/` directory.

## 2. Prerequisites

Install:

- Node.js
- npm
- Hardhat dependencies
- An Ethereum Sepolia RPC endpoint
- A wallet with Sepolia test ETH

## 3. Environment Configuration

Create a `.env` file inside `Bonus/`.

Use `.env.example` as a template.

Required variables:

```env
SEPOLIA_RPC_URL=YOUR_SEPOLIA_RPC_URL
PRIVATE_KEY=YOUR_DEPLOYER_PRIVATE_KEY
```

The private key must belong to the account that will deploy and manage the contract.

Never share or commit your `.env` file.

## 4. Install Dependencies

```bash
npm install
```

## 5. Compile the Smart Contract

```bash
npx hardhat compile
```

This compiles the Solidity contracts and generates the required artifacts.

## 6. Run Automated Tests

```bash
npx hardhat test
```

The recorded test result for the current implementation is:

```text
13 passing
```

The tests cover contract information, ownership, metadata, image chunk uploads, inscription finalization, minting and access restrictions.

## 7. Deploy the Contract

Run:

```bash
npm run deploy:sepolia
```

The deployment script:

1. Checks that the selected network is Sepolia.
2. Gets the deployer account.
3. Deploys `TokenizeArtBonus`.
4. Waits for deployment confirmation.
5. Saves deployment information.

The deployment information is written to:

```text
deployment/deployment-info.json
```

It includes the contract address, network, chain ID, deployer, transaction hash and block number.

## 8. Artwork and Metadata Files

The inscription script expects:

```text
Bonus/
├── assets/
│   └── Eagle.webp
├── metadata/
│   └── metadata.json
└── deployment/
    ├── deploy.js
    ├── inscribe.js
    └── deployment-info.json
```

The artist and description in `metadata.json` must match the values stored in the deployed contract.

## 9. Run the Inscription Script

```bash
npm run inscribe:sepolia
```

The script performs the following operations:

1. Reads the deployment information.
2. Reads the metadata JSON file.
3. Reads the artwork image.
4. Connects to the deployed smart contract.
5. Verifies that the signer is the contract owner.
6. Checks the metadata values.
7. Divides the image into chunks.
8. Uploads each chunk to the blockchain.
9. Finalizes the inscription.
10. Mints the first NFT to the deployer if no NFT has been minted yet.

The current script uses a chunk size of 24,000 bytes.

## 10. What Does Inscription Finalization Mean?

After all image chunks have been uploaded, the script calls:

```solidity
finalizeInscription();
```

This marks the artwork inscription as complete.

The contract updates its inscription status.

Minting is then allowed.

Finalizing inscription does not itself create an NFT. The initial mint is a separate operation performed by the script after inscription.

## 11. Verify the Contract

Start Hardhat console:

```bash
npx hardhat console --network sepolia
```

Load the deployed contract:

```javascript
const info = require("./deployment/deployment-info.json");

const nft = await ethers.getContractAt(
  "TokenizeArtBonus",
  info.contractAddress
);
```

Check the inscription:

```javascript
await nft.inscriptionComplete();
```

Check the image chunks:

```javascript
await nft.getImageChunkCount();
await nft.imageSize();
```

Check minted NFTs:

```javascript
await nft.totalSupplyMinted();
```

Check the first NFT owner:

```javascript
await nft.ownerOf(0);
```

## 12. Current Bonus Deployment

| Field | Value |
|---|---|
| Network | Ethereum Sepolia |
| Chain ID | `11155111` |
| Contract | `0xCE8328aCE56DbF2Bd61dDeF60E646BC2Ac7e30d1` |
| Explorer | https://sepolia.etherscan.io/address/0xCE8328aCE56DbF2Bd61dDeF60E646BC2Ac7e30d1 |

## 13. Important Notes

- Deploying a new contract creates a new contract address.
- A new contract starts with no uploaded image chunks and no minted NFTs.
- The image must be inscribed again for every new deployment.
- The frontend must use the address of the intended deployment.
- Inscription requires multiple blockchain transactions and Sepolia test ETH.
- Do not expose private keys or commit `.env`.
