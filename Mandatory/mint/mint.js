
const { ethers } = require("hardhat");
const fs = require("fs");
const path = require("path");

const SEPOLIA_CHAIN_ID = 11155111n;

async function main() {
  const root = path.join(__dirname, "..");

  const deploymentFile = path.join(
    root,
    "deployment",
    "deployment-info.json"
  );

  if (!fs.existsSync(deploymentFile)) {
    throw new Error("Deployment information not found. Deploy first.");
  }

  const deployment = JSON.parse(
    fs.readFileSync(deploymentFile, "utf8")
  );

  const chain = await ethers.provider.getNetwork();

  if (chain.chainId !== SEPOLIA_CHAIN_ID) {
    throw new Error("Wrong network. Expected Ethereum Sepolia.");
  }

  if (deployment.chainId !== Number(SEPOLIA_CHAIN_ID)) {
    throw new Error("Deployment file does not contain a Sepolia deployment.");
  }

  const [signer] = await ethers.getSigners();

  console.log("Network: Ethereum Sepolia");
  console.log("Wallet:", signer.address);
  console.log("Contract:", deployment.contractAddress);

  const nft = await ethers.getContractAt(
    "TokenizeArt",
    deployment.contractAddress,
    signer
  );

  if (await nft.minted()) {
    throw new Error("This NFT has already been minted.");
  }

  console.log("\nMinting NFT...");

  const transaction = await nft.mint();

  console.log("Transaction submitted:", transaction.hash);

  const receipt = await transaction.wait(2);

  if (!receipt || receipt.status !== 1) {
    throw new Error("NFT minting transaction failed.");
  }

  const tokenId = 0;
  const owner = await nft.ownerOf(tokenId);
  const metadataURI = await nft.tokenURI(tokenId);

  console.log("\nNFT minted successfully!");
  console.log("Token ID:", tokenId);
  console.log("Owner:", owner);
  console.log("Metadata URI:", metadataURI);

  console.log(
    "Explorer:",
    `https://sepolia.etherscan.io/tx/${transaction.hash}`
  );
}

main().catch((error) => {
  console.error("Minting error:", error);
  process.exitCode = 1;
});
