# TokenizeArt Bonus — 42: The Eternal Eagle

This is a **separate bonus project**. It does not replace or modify the mandatory project.

## Bonus features
1. A dedicated responsive NFT website with MetaMask.
2. Owner-only one-time minting on Ethereum Sepolia.
3. A compact SVG image inscription and JSON metadata returned as Base64 data URIs by `tokenURI(0)`. The SVG and metadata are embedded/assembled by the contract, not fetched from IPFS.
4. The original PNG is kept in the shared root `artwork/` folder and displayed by the website.

## Important image-storage distinction
The original PNG is approximately 1.6 MB in this repository copy (the image was cropped from the supplied VS Code screenshot; replace it with your original PNG file for a pixel-identical copy). Storing a multi-megabyte PNG byte-for-byte in ordinary Solidity storage is prohibitively expensive and may exceed practical transaction/block gas limits. To keep this bonus simple and deployable, the bonus contract stores a compact SVG inscription on-chain. It does **not** claim that the full PNG bytes are on-chain.

If the evaluator specifically requires the exact original PNG bytes to be inscribed on-chain, that requires a separate chunked/code-storage design and substantially more complexity and cost.

## Setup
From this folder:
```bash
cp .env.example .env
# Add your Sepolia test wallet private key to .env locally. Never commit .env.
npm install
npm run compile
npm test
npm run deploy:sepolia
```
The deploy script writes `deployment/deployment-info.json` and updates `frontend/config.js`.

## Run the website
From the repository root:
```bash
npx serve .
```
Open `/bonus/frontend/`.

Connect the contract deployer wallet in MetaMask on Ethereum Sepolia. The website reads the contract state and enables minting only for the owner before the first mint.

## Existing mandatory deployment
The mandatory NFT is already deployed separately at:
[0xE30F1bD061a18dBDd36f84A7047382fCf93F612c](https://sepolia.etherscan.io/address/0xE30F1bD061a18dBDd36f84A7047382fCf93F612c).
Do not redeploy it just to use this bonus.
