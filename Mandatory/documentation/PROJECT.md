
# TokenizeArt — Project Documentation

## 1. Project Description

TokenizeArt is an NFT project developed for the 42 TokenizeArt subject.

The project creates an original digital artwork featuring the number 42 and represents it as an ERC-721 non-fungible token.

The artwork and its metadata are stored on IPFS. The smart contract stores the metadata URI associated with the NFT.

The smart contract is deployed on Ethereum Sepolia Testnet.

## 2. Artwork

The NFT artwork is:

```text
artwork/42-eagle.svg
```

The artwork represents the TokenizeArt 42 Eagle design.

It visibly includes the number 42.

## 3. IPFS Storage

Pinata is used to upload the NFT files to IPFS.

Two separate files are stored.

### Artwork

The artwork image is uploaded first.

Its CID identifies the image file.

### Metadata

The metadata JSON is uploaded separately.

It contains:

- `name`
- `description`
- `image`
- `artist`

The `image` field references the artwork using its IPFS URI.

The `artist` field contains the artist's exact 1337 intra login.

The metadata CID is converted into this URI format:

```text
ipfs://METADATA_CID
```

This URI is saved in:

```text
ipfs/metadata-uri.txt
```

## 4. Smart Contract

The smart contract is implemented in Solidity using OpenZeppelin's ERC-721 implementation.

It provides:

- ERC-721 NFT functionality.
- A contract owner.
- A mint function restricted to the owner.
- A single NFT with token ID 0.
- IPFS metadata URI storage.
- NFT ownership verification using `ownerOf()`.
- Metadata retrieval using `tokenURI()`.

The NFT can only be minted once.

The smart contract name and the NFT collection name are separate concepts:

- Contract name: `TokenizeArt`
- NFT name: `TokenizeArt 42 Eagle`
- NFT symbol: `T42E`

## 5. Blockchain Network

The project uses Ethereum Sepolia Testnet.

| Property | Value |
|---|---|
| Network | Ethereum Sepolia |
| Chain ID | 11155111 |
| Native currency | Sepolia ETH |
| Explorer | https://sepolia.etherscan.io/ |

Only testnet funds are used.

## 6. Deployment

The deployment script is located at:

```text
deployment/deploy.js
```

It deploys the TokenizeArt smart contract to Ethereum Sepolia.

It saves the following information:

- Network name
- Chain ID
- Contract address
- Deployer address
- Deployment transaction hash
- Block number
- Deployment date

The deployment information is saved in:

```text
deployment/deployment-info.json
```

## 7. Minting

The minting script is located at:

```text
mint/mint.js
```

It connects to the deployed contract on Sepolia and calls its `mint()` function.

The NFT is assigned to the contract owner's wallet.

The metadata URI is already configured in the smart contract.

## 8. Verification

The verification script is:

```text
scripts/check-nft.js
```

It checks:

- Contract owner
- Whether the NFT has been minted
- NFT owner
- Metadata URI

The `ownerOf(tokenId)` function verifies NFT ownership directly on the blockchain.

The `tokenURI(tokenId)` function retrieves the metadata URI stored by the contract.

## 9. Security Considerations

- Private keys are stored in `.env`.
- `.env` must not be committed to Git.
- A dedicated test wallet is used.
- The project uses Sepolia test ETH only.
- Minting is restricted to the contract owner.
- The NFT can only be minted once.

## 10. Mandatory and Bonus Features

### Mandatory

- Original artwork containing 42.
- Artwork stored on IPFS.
- Metadata stored on IPFS.
- Correct NFT name and artist login.
- ERC-721 smart contract.
- Public testnet deployment.
- NFT minting.
- Ownership verification.

### Bonus

Bonus features are not included in this mandatory implementation.

They can be developed after all mandatory requirements have been implemented and verified.
