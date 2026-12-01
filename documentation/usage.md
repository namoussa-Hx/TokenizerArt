
# TokenizeArt Bonus — Website Usage

## 1. Overview

The Bonus website provides a graphical interface for interacting with the TokenizeArt smart contract.

It allows the contract owner to connect a wallet, enter a recipient address and mint NFTs.

## 2. Prerequisites

Before using the website:

- The Bonus smart contract must be deployed.
- The artwork inscription must be finalized.
- The frontend must contain the correct contract address.
- MetaMask must be installed.
- MetaMask must be connected to Ethereum Sepolia.
- The contract owner must have Sepolia test ETH.

## 3. Start the Frontend

Navigate to the Bonus directory:

```bash
cd Bonus
```

Start the frontend using the development script configured in `package.json`.

The website was tested locally at:

```text
http://localhost:5173
```

## 4. Connect MetaMask

1. Open the TokenizeArt website.
2. Click the Connect Wallet button.
3. Select an account in MetaMask.
4. Make sure the selected network is Ethereum Sepolia.
5. Approve the connection.

The website displays the connected wallet address.

## 5. Mint an NFT

The current smart contract restricts minting to the contract owner.

To mint an NFT:

1. Connect Account 1, the contract owner.
2. Enter the recipient's wallet address.
3. Click the Mint NFT button.
4. Review the transaction in MetaMask.
5. Confirm the transaction.
6. Wait for blockchain confirmation.

The smart contract creates a new NFT and assigns it to the recipient address.

## 6. Example

Suppose Account 1 deployed the contract.

Account 1 is the contract owner.

Account 1 can mint NFTs to different addresses:

| Token ID | Recipient |
|---|---|
| NFT #0 | Account 1 |
| NFT #1 | Account 2 |
| NFT #2 | Account 3 |

The connected wallet must remain Account 1 for these minting operations.

Account 2 and Account 3 become owners of their respective NFTs, but they do not become contract owners.

## 7. NFT Ownership

NFT ownership can be checked using:

```javascript
await nft.ownerOf(tokenId);
```

For example:

```javascript
await nft.ownerOf(1);
```

This returns the wallet address that currently owns NFT #1.

If the token does not exist, the function reverts.

## 8. NFT Transfers

An NFT owner can transfer their NFT to another wallet.

For example, if Account 2 owns NFT #1, Account 2 can transfer it to Account 3.

```javascript
await nft.transferFrom(
  account2Address,
  account3Address,
  1
);
```

The transaction must be signed by Account 2, the current NFT owner.

After confirmation:

- Account 3 becomes the owner of NFT #1.
- Account 2 no longer owns NFT #1.
- Account 1 remains the contract owner.

The contract owner does not need to approve a standard transfer initiated by the current NFT owner.

## 9. Wallet and Network

The website should be used with Ethereum Sepolia.

If MetaMask is connected to another network, switch to Sepolia before interacting with the contract.

The current Bonus contract address is:

```text
0xCE8328aCE56DbF2Bd61dDeF60E646BC2Ac7e30d1
```

## 10. Troubleshooting

### MetaMask is not connecting

- Check that MetaMask is installed.
- Refresh the website.
- Try connecting again.

### Wrong network

Switch MetaMask to Ethereum Sepolia.

### Mint transaction fails

Check that:

- The connected account is the contract owner.
- The recipient address is valid.
- The inscription has been finalized.
- The wallet has enough Sepolia test ETH for gas.

### NFT does not appear in MetaMask

Wallet interfaces may not display every NFT automatically.

Verify ownership directly using `ownerOf(tokenId)` on the smart contract.

If necessary, import the NFT using the correct contract address and token ID.

## 11. Conclusion

The website provides a simple way to interact with the TokenizeArt Bonus smart contract.

It demonstrates wallet connection, recipient-based NFT minting and blockchain ownership verification.
