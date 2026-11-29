
const { ethers, network } = require("hardhat");
const fs = require("fs");
const path = require("path");

const SEPOLIA_CHAIN_ID = 11155111n;

async function main() {
  if (network.name !== "sepolia") {
    throw new Error("Use --network sepolia.");
  }

  const chain = await ethers.provider.getNetwork();

  if (chain.chainId !== SEPOLIA_CHAIN_ID) {
    throw new Error("Wrong network. Expected Ethereum Sepolia.");
  }

  const [deployer] = await ethers.getSigners();
  const balance = await ethers.provider.getBalance(deployer.address);

  console.log("Network: Ethereum Sepolia");
  console.log("Chain ID:", chain.chainId.toString());
  console.log("Deployer:", deployer.address);
  console.log("Balance:", ethers.formatEther(balance), "ETH");

  if (balance === 0n) {
    throw new Error("Your wallet needs Sepolia test ETH.");
  }

  const Factory = await ethers.getContractFactory("TokenizeArt");
  const nft = await Factory.deploy();

  const transaction = nft.deploymentTransaction();

  if (!transaction) {
    throw new Error("Deployment transaction was not created.");
  }

  await nft.waitForDeployment();

  const contractAddress = await nft.getAddress();
  const receipt = await transaction.wait(2);

  if (!receipt || receipt.status !== 1) {
    throw new Error("Contract deployment failed.");
  }

  const deploymentInfo = {
    network: "Ethereum Sepolia",
    chainId: Number(SEPOLIA_CHAIN_ID),
    contractName: "TokenizeArt",
    contractAddress,
    deployer: deployer.address,
    transactionHash: transaction.hash,
    blockNumber: receipt.blockNumber,
    explorerUrl: `https://sepolia.etherscan.io/address/${contractAddress}`,
    deployedAt: new Date().toISOString(),
  };

  const outputPath = path.join(
    __dirname,
    "deployment-info.json"
  );

  fs.writeFileSync(
    outputPath,
    JSON.stringify(deploymentInfo, null, 2) + "\n"
  );

  console.log("\nDeployment successful!");
  console.log("Contract:", contractAddress);
  console.log("Transaction:", transaction.hash);
  console.log("Explorer:", deploymentInfo.explorerUrl);
}

main().catch((error) => {
  console.error("Deployment error:", error);
  process.exitCode = 1;
});
