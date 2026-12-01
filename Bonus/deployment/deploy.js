
const { ethers, network } = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  if (network.name !== "sepolia") {
    throw new Error("Please deploy on Ethereum Sepolia.");
  }

  const [deployer] = await ethers.getSigners();

  const balance = await ethers.provider.getBalance(deployer.address);

  console.log("Network:", network.name);
  console.log("Deployer:", deployer.address);
  console.log("Balance:", ethers.formatEther(balance), "ETH");

  // Deploy the smart contract
  const TokenizeArtBonus = await ethers.getContractFactory(
    "TokenizeArtBonus"
  );

  console.log("\nDeploying TokenizeArtBonus...");

  const nft = await TokenizeArtBonus.deploy(
    "namoussa",
    "Eagle",
    "An original digital artwork representing freedom, strength, and the spirit of 42."
  );

  await nft.waitForDeployment();

  const contractAddress = await nft.getAddress();
  const deploymentTx = nft.deploymentTransaction();
  const receipt = await deploymentTx.wait(2);

  // Save deployment information
  const deploymentInfo = {
    contractAddress,
    chainId: 11155111,
    network: "Ethereum Sepolia",
    deployer: deployer.address,
    transactionHash: deploymentTx.hash,
    blockNumber: receipt.blockNumber,
    explorer: `https://sepolia.etherscan.io/address/${contractAddress}`
  };

  const deploymentDirectory = __dirname;

  fs.mkdirSync(deploymentDirectory, { recursive: true });

  fs.writeFileSync(
    path.join(deploymentDirectory, "deployment-info.json"),
    JSON.stringify(deploymentInfo, null, 2)
  );

  console.log("\nContract deployed successfully!");
  console.log("Contract:", contractAddress);
  console.log("Transaction:", deploymentTx.hash);
  console.log("Explorer:", deploymentInfo.explorer);
}

main().catch((error) => {
  console.error("\nDeployment failed:", error);
  process.exitCode = 1;
});
