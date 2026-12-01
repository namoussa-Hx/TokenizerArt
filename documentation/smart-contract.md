
# TokenizeArt Bonus — Smart Contract Documentation

## 1. Overview

The Bonus smart contract is implemented in Solidity and follows the ERC-721 standard.

Its main responsibilities are:

- Managing the NFT collection.
- Storing artwork information.
- Storing image data directly on-chain.
- Finalizing artwork inscription.
- Minting NFTs.
- Managing NFT ownership.

Contract name: `TokenizeArtBonus`

Source file:

```text
Bonus/code/TokenizeArtBonus.sol
```

## 2. Contract Inheritance

The contract uses OpenZeppelin contracts:

- `ERC721`: Provides NFT functionality and ownership management.
- `Ownable`: Provides access control for administrative functions.
- `Base64`: Encodes image data and metadata into Base64 strings.

## 3. ImageChunk Contract

The `ImageChunk` contract is responsible for storing individual image chunks.

Instead of storing the complete image in one transaction, the image is divided into smaller pieces.

Each chunk is stored in the deployed bytecode of an `ImageChunk` contract.

The main NFT contract keeps track of the addresses of these contracts.

## 4. Image Storage Variables

The main contract uses:

```solidity
address[] public imageChunks;
uint256 public imageSize;
```

- `imageChunks` stores the addresses of the image chunk contracts.
- `imageSize` stores the total size of the uploaded image.

The contract also defines a maximum chunk size:

```solidity
uint256 public constant MAX_CHUNK_SIZE = 24000;
```

## 5. Inscription Functions

### storeImageChunk()

```solidity
storeImageChunk(bytes calldata data)
```

Uploads an image chunk and creates an `ImageChunk` contract to store its bytes.

Only the contract owner can call this function.

Image uploads are rejected after inscription has been finalized.

### finalizeInscription()

```solidity
finalizeInscription()
```

Marks the image inscription as complete.

After this operation, additional image chunks cannot be uploaded.

### getImage()

```solidity
getImage()
```

Reconstructs the complete image by reading the bytes stored in the image chunk contracts.

### getImageChunkCount()

Returns the number of uploaded image chunks.

### getImageChunk()

Returns the address of a specific image chunk contract.

## 6. Minting Functions

### mintNFT()

```solidity
mintNFT(address recipient)
```

Creates a new NFT and assigns it to the specified recipient.

The function:

- Can only be called by the contract owner.
- Requires inscription to be complete.
- Rejects the zero address.
- Assigns a sequential token ID to each new NFT.

The recipient becomes the owner of the newly minted NFT.

### totalSupplyMinted()

Returns the total number of NFTs minted by the contract.

### ownerOf()

```solidity
ownerOf(uint256 tokenId)
```

Returns the current owner of a specific NFT.

If the token ID does not exist, the function reverts.

## 7. NFT Metadata

### tokenURI()

```solidity
tokenURI(uint256 tokenId)
```

Generates the NFT metadata dynamically.

The metadata contains:

- NFT name.
- Description.
- Artist.
- Embedded artwork image.

The contract encodes the JSON metadata using Base64.

The image is also encoded as Base64 and included as a data URI.

The current artwork uses the WebP image format.

## 8. Access Control

The contract uses the `onlyOwner` modifier to restrict administrative operations.

| Operation | Authorized account |
|---|---|
| Upload image chunks | Contract owner |
| Finalize inscription | Contract owner |
| Mint NFT | Contract owner |
| Transfer owned NFT | Current NFT owner |

The contract owner does not automatically own every NFT.

Each NFT has an independent owner.

## 9. NFT Transfers

The contract inherits ERC-721 transfer functionality.

The current owner can transfer an NFT to another wallet.

For example:

```javascript
await nft.transferFrom(account2, account3, 1);
```

The transaction must be signed by Account 2 if Account 2 owns token ID 1.

The transfer changes the NFT owner but does not change the contract owner.

## 10. Conclusion

The smart contract combines ERC-721 functionality, owner-based access control, on-chain image storage and dynamic metadata generation.

It provides the foundation for the TokenizeArt Bonus website.
