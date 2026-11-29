
const { ethers } = require("hardhat");
const fs = require("fs");
const path = require("path");

const SEPOLIA_CHAIN_ID = 11155111n;

async function main() {
  const deploymentFile = path.join(
    __dirname,
    "..",
    "deployment",
    "deployment-info.json"
  );

  if (!fs.existsSync(deploymentFile)) {
    throw new Error("Deployment information not found.");
  }

  const deployment = JSON.parse(
    fs.readFileSync(deploymentFile, "utf8")
  );

  const chain = await ethers.provider.getNetwork();

  if (chain.chainId !== SEPOLIA_CHAIN_ID) {
    throw new Error("Wrong network. Expected Ethereum Sepolia.");
  }

  if (deployment.chainId !== Number(SEPOLIA_CHAIN_ID)) {
    throw new Error("The saved deployment is not on Sepolia.");
  }

  const nft = await ethers.getContractAt(
    "TokenizeArt",
    deployment.contractAddress
  );

  console.log("Network: Ethereum Sepolia");
  console.log("Contract:", deployment.contractAddress);
  console.log("Contract owner:", await nft.owner());
  console.log("Minted:", await nft.minted());

  if (!(await nft.minted())) {
    console.log("\nThe NFT has not been minted yet.");
    return;
  }

  const tokenId = 0;
  const owner = await nft.ownerOf(tokenId);
  const metadataURI = await nft.tokenURI(tokenId);

  console.log("\nNFT verification successful!");
  console.log("Token ID:", tokenId);
  console.log("NFT owner:", owner);
  console.log("Metadata URI:", metadataURI);

  console.log(
    "Metadata gateway:",
    metadataURI.replace(
      "ipfs://",
      "https://gateway.pinata.cloud/ipfs/"
    )
  );

  console.log(
    "Contract explorer:",
    `https://sepolia.etherscan.io/address/${deployment.contractAddress}`
  );
}

main().catch((error) => {
  console.error("Verification error:", error);
  process.exitCode = 1;
});
