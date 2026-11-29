const { ethers } = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const [deployer] = await ethers.getSigners();
  const Factory = await ethers.getContractFactory("TokenizeArtBonus");
  const nft = await Factory.deploy();
  await nft.waitForDeployment();

  const address = await nft.getAddress();
  const config = {
    contractAddress: address,
    chainId: 11155111,
    network: "Ethereum Sepolia",
    explorer: `https://sepolia.etherscan.io/address/${address}`
  };

  fs.writeFileSync(path.join(__dirname, "deployment-info.json"), JSON.stringify({
    ...config, deployer: deployer.address
  }, null, 2));

  fs.writeFileSync(
    path.join(__dirname, "../frontend/config.js"),
    `window.BONUS_CONFIG = ${JSON.stringify(config, null, 2)};`
  );

  console.log("Bonus contract deployed:", address);
  console.log(config.explorer);
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
