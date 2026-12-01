
# TokenizeArt — Bonus Part

## 1. Overview

The Bonus part extends the Mandatory NFT implementation by introducing on-chain artwork inscription and a graphical website for minting NFTs.

The main objective is to store the artwork and its metadata directly on the Ethereum blockchain and allow the contract owner to mint NFTs through a user-friendly interface.

## 2. Bonus Features

The implementation includes:

- An ERC-721 smart contract.
- On-chain image storage.
- Image upload using multiple chunks.
- On-chain metadata generation.
- NFT minting through a graphical website.
- MetaMask wallet integration.
- Ownership verification.
- NFT transfers.

## 3. Smart Contract

The main contract is:

```solidity
TokenizeArtBonus
```

It inherits from OpenZeppelin's ERC-721 and Ownable contracts.

The contract manages:

- Collection information.
- Artist and artwork information.
- Image chunk storage.
- Inscription status.
- NFT minting.
- NFT ownership.

### Main Functions

| Function | Description |
|---|---|
| `storeImageChunk()` | Stores one image chunk on-chain. |
| `finalizeInscription()` | Marks the image inscription as complete. |
| `mintNFT()` | Creates an NFT and assigns it to a recipient. |
| `getImage()` | Reconstructs the complete image from stored chunks. |
| `tokenURI()` | Returns the NFT metadata. |
| `ownerOf()` | Returns the current owner of a token. |
| `totalSupplyMinted()` | Returns the number of minted NFTs. |
| `getImageChunkCount()` | Returns the number of stored image chunks. |

## 4. On-chain Image Storage

The artwork is stored directly on-chain.

To handle the image size, the implementation divides the image into smaller chunks.

The current image is:

```text
Eagle.webp
```

The inscription script reads the image and divides it into chunks of 24,000 bytes.

Each chunk is stored using an `ImageChunk` contract.

The main contract stores the addresses of these chunk contracts.

The `getImage()` function reconstructs the original image by reading the stored chunk data.

## 5. On-chain Metadata

The contract stores the artwork information:

- Artist name.
- Artwork title.
- Description.

The `tokenURI()` function dynamically generates the NFT metadata as a Base64-encoded JSON document.

The artwork is included as a Base64 data URI.

This allows the NFT metadata and image to be retrieved directly from the smart contract without relying on an external metadata server.

## 6. Website

The Bonus frontend provides a graphical interface for interacting with the NFT smart contract.

The website includes:

- Artwork preview.
- MetaMask wallet connection.
- Connected wallet address.
- Recipient address input.
- Mint NFT button.
- Transaction status messages.

The frontend communicates with the smart contract using Ethers.js.

## 7. Minting Process

The minting process is restricted to the contract owner.

The process works as follows:

1. Account 1 deploys the smart contract.
2. Account 1 becomes the contract owner.
3. Account 1 uploads and inscribes the artwork.
4. Account 1 mints the first NFT to itself during inscription.
5. Account 1 connects MetaMask to the website.
6. Account 1 enters another wallet address.
7. Account 1 confirms the minting transaction.
8. The new NFT is assigned to the recipient wallet.

Each new NFT receives a sequential token ID.

For example:

| Token ID | Recipient |
|---|---|
| NFT #0 | Account 1 |
| NFT #1 | Account 2 |
| NFT #2 | Account 3 |

## 8. Ownership and Transfers

Contract ownership and NFT ownership are separate.

The contract owner has administrative permissions, including minting.

Each NFT has its own owner.

The current NFT owner can transfer their NFT to another wallet using the ERC-721 transfer functions.

For example:

- Account 1 owns NFT #0.
- Account 2 owns NFT #1.
- Account 2 can transfer NFT #1 to Account 3.
- Account 1 does not need to approve this transfer.

The transfer changes the NFT owner but does not change the contract owner.

## 9. Deployment Information

The current Bonus contract is deployed on Ethereum Sepolia.

| Field | Value |
|---|---|
| Network | Ethereum Sepolia |
| Chain ID | `11155111` |
| Contract Address | `0xCE8328aCE56DbF2Bd61dDeF60E646BC2Ac7e30d1` |
| Contract Owner | `0xcF3a8A3E151a925E4573A2Af3fd78Eaf7B4FfcCF` |

[View contract on Sepolia Etherscan](https://sepolia.etherscan.io/address/0xCE8328aCE56DbF2Bd61dDeF60E646BC2Ac7e30d1)

## 10. Testing

The smart contract test suite contains 13 tests.

The tests cover:

- Collection information.
- Contract ownership.
- Artwork metadata.
- Image chunk uploads.
- Unauthorized image uploads.
- Minting restrictions.
- Inscription finalization.
- NFT minting.
- Invalid recipient addresses.
- Sequential token IDs.
- On-chain metadata retrieval.
- Upload restrictions after finalization.

Run the tests with:

```bash
npx hardhat test
```

Expected result:

```text
13 passing
```

## 11. Conclusion

The Bonus part demonstrates how artwork and metadata can be stored directly on-chain and how NFTs can be managed through a graphical interface.

It combines smart contract development, blockchain storage, wallet integration, NFT minting, and ownership management.
