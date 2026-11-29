
# TokenizeArt — Mandatory Part

## Overview

TokenizeArt is an ERC-721 NFT project developed for the 42 TokenizeArt subject.

The project creates an original digital artwork featuring the number 42, stores the artwork and its metadata on IPFS, and mints an NFT on Ethereum Sepolia Testnet.

The smart contract stores the IPFS metadata URI associated with the NFT.

## Project Requirements

- Create original NFT artwork containing the number 42.
- Store the artwork on IPFS.
- Create and store NFT metadata on IPFS.
- Include the artist's exact 1337 intra login in the metadata.
- Include 42 and a title in the NFT name.
- Use the ERC-721 standard.
- Deploy the smart contract to a public test blockchain.
- Mint the NFT.
- Verify NFT ownership using `ownerOf()`.

## Technologies

- Solidity 0.8.24
- Hardhat
- OpenZeppelin ERC-721
- Ethereum Sepolia Testnet
- IPFS
- Pinata

## Project Structure

```text
TokenizeArt/
├── artwork/
│   └── 42-eagle.svg
├── code/
│   └── TokenizeArt.sol
├── deployment/
│   ├── deploy.js
│   └── deployment-info.json
├── documentation/
│   └── PROJECT.md
├── ipfs/
│   └── metadata-uri.txt
├── mint/
│   ├── metadata.json
│   └── mint.js
├── scripts/
│   └── check-nft.js
├── test/
│   └── TokenizeArt.js
├── hardhat.config.js
├── package.json
├── package-lock.json
├── .env.example
└── README.md
```

## Network

The project uses Ethereum Sepolia Testnet.

| Property | Value |
|---|---|
| Network | Ethereum Sepolia |
| Chain ID | 11155111 |
| Native currency | Sepolia ETH |
| Explorer | https://sepolia.etherscan.io/ |

Only testnet funds are used.

## Installation

Install dependencies:

```bash
npm install
```

Create your environment file:

```bash
cp .env.example .env
```

Configure the following variables in `.env`:

```env
SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
PRIVATE_KEY=YOUR_SEPOLIA_TEST_WALLET_PRIVATE_KEY
```

Never publish your `.env` file or share your private key.

## Compile

```bash
npm run compile
```

## Run Tests

```bash
npm test
```

All tests must pass before deployment.

## IPFS Storage

The NFT artwork and metadata are uploaded manually through Pinata.

Two IPFS CIDs are used:

1. Artwork CID: identifies the NFT image.
2. Metadata CID: identifies the metadata JSON.

The metadata JSON contains:

- `name`: NFT name containing 42 and a title.
- `description`: NFT description.
- `image`: IPFS URI of the artwork.
- `artist`: the artist's exact 1337 intra login.

The metadata URI is saved in:

```text
ipfs/metadata-uri.txt
```

The smart contract uses this metadata URI as the NFT's `tokenURI`.

Do not put the image CID in `metadata-uri.txt`. The contract needs the metadata JSON CID.

## Deploy the Smart Contract

Make sure your wallet has enough Sepolia test ETH.

Run:

```bash
npm run deploy:sepolia
```

The deployment script saves the contract address and transaction information in:

```text
deployment/deployment-info.json
```

## Mint the NFT

After deployment, run:

```bash
npm run mint:sepolia
```

The NFT is minted to the contract owner's wallet.

The script prints:

- Token ID
- Owner address
- Metadata URI
- Transaction hash

## Verify the NFT

Run:

```bash
npm run check:sepolia
```

The script checks:

- Contract owner
- Whether the NFT has been minted
- NFT owner
- Metadata URI

You can open the deployed contract on Sepolia Etherscan using its address.

## View IPFS Files

Artwork:

```text
https://gateway.pinata.cloud/ipfs/bafybeibss5jzqslhkxxlcohdkvchfcz64v54fc2ivxbntjwvelaihuvmha
```

Metadata:

```text
https://gateway.pinata.cloud/ipfs/bafkreiaqv56oxj5z5dly3mutatt6ijgjsrf52ipkozieh2o6tsdihtl5x4
```

## Security

- Never commit private keys.
- Use a dedicated test wallet.
- Never use real funds for testnet deployment.
- Only the contract owner can mint.
- The NFT can only be minted once.

## Mandatory Scope

This implementation focuses on the mandatory IPFS-based NFT workflow.

On-chain storage of artwork and metadata, and a dedicated minting website, are separate bonus features.
