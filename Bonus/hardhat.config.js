require("@nomicfoundation/hardhat-toolbox");
const path = require("path");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

const key = process.env.PRIVATE_KEY || "";
module.exports = {
  solidity: "0.8.24",
  networks: {
    sepolia: {
      url: process.env.SEPOLIA_RPC_URL || "https://ethereum-sepolia-rpc.publicnode.com",
      chainId: 11155111,
      accounts: key ? [key.startsWith("0x") ? key : `0x${key}`] : []
    }
  },
  paths: { sources: "./code", tests: "./test", cache: "./cache", artifacts: "./artifacts" }
};
