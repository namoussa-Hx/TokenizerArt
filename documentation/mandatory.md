
# TokenizeArt — Mandatory Part

## 1. Overview

The Mandatory part of TokenizeArt focuses on creating and deploying an NFT smart contract on a public blockchain.

The objective is to create an NFT representing an original digital artwork and make it available on the blockchain.

## 2. Objectives

The Mandatory part demonstrates:

- Creating an NFT smart contract.
- Using the ERC-721 standard on Ethereum.
- Adding artwork and NFT metadata.
- Deploying the smart contract to a public blockchain.
- Minting an NFT.
- Verifying NFT ownership on-chain.

## 3. NFT Artwork

The NFT artwork must respect the project requirements.

The artwork must include the number **42**.

The NFT metadata identifies the artist and the artwork.

The artist name must correspond to the student's login, and the NFT name must include 42 and an artwork title.

## 4. ERC-721 Standard

ERC-721 is the Ethereum standard used to create non-fungible tokens.

Each NFT has a unique token ID within its smart contract.

The standard provides functions to manage NFT ownership and transfers.

Important functions include:

```solidity
ownerOf(tokenId);
balanceOf(owner);
transferFrom(from, to, tokenId);
safeTransferFrom(from, to, tokenId);
```

## 5. Deployment

The Mandatory smart contract was deployed to a public blockchain.

Deployment information:

| Field | Value |
|---|---|
| Network | [Add deployed network] |
| Contract Address | [Add Mandatory contract address] |
| Transaction Hash | [Add deployment transaction hash] |
| Explorer | [Add block explorer link] |

## 6. NFT Ownership Verification

NFT ownership can be verified directly through the smart contract.

For example:

```javascript
const owner = await nft.ownerOf(0);
console.log("NFT owner:", owner);
```

The returned address identifies the current owner of token ID 0.

The blockchain is the source of truth for NFT ownership.

## 7. Artwork Storage

The Mandatory requirements specify that the NFT image must be stored using a distributed registry technology, such as IPFS.

The image and its metadata should be accessible through the NFT metadata reference.

[Add the actual image storage method and metadata URI used in your Mandatory implementation.]

## 8. Testing

The Mandatory implementation should be checked to ensure that:

- The smart contract compiles successfully.
- The contract is deployed to the intended public blockchain.
- The NFT is minted successfully.
- The NFT metadata is accessible.
- The NFT owner can be verified using `ownerOf()`.
- The NFT is visible through a compatible wallet or NFT viewer.

## 9. Conclusion

The Mandatory part demonstrates the fundamentals of NFT development using the ERC-721 standard.

It provides the foundation for the additional on-chain inscription and graphical minting features implemented in the Bonus part.
