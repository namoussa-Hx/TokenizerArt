
const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("TokenizeArt", function () {
  const METADATA_URI =
    "ipfs://bafkreidwense3uvba6hl57vzjdpqiyqjxacdosnxxlex6ne6opdo4pefze";

  async function deployTokenizeArt() {
    const [artist, other] = await ethers.getSigners();

    const Factory = await ethers.getContractFactory("TokenizeArt");
    const nft = await Factory.deploy();

    await nft.waitForDeployment();

    return { nft, artist, other };
  }

  it("has the correct NFT name and symbol", async function () {
    const { nft } = await deployTokenizeArt();

    expect(await nft.name()).to.equal("TokenizeArt 42 Eagle");
    expect(await nft.symbol()).to.equal("T42E");
  });

  it("sets the deployer as the contract owner", async function () {
    const { nft, artist } = await deployTokenizeArt();

    expect(await nft.owner()).to.equal(artist.address);
  });

  it("starts with the NFT not minted", async function () {
    const { nft } = await deployTokenizeArt();

    expect(await nft.minted()).to.equal(false);
  });

  it("allows the owner to mint the NFT", async function () {
    const { nft, artist } = await deployTokenizeArt();

    await nft.mint();

    expect(await nft.minted()).to.equal(true);
    expect(await nft.ownerOf(0)).to.equal(artist.address);
    expect(await nft.tokenURI(0)).to.equal(METADATA_URI);
  });

  it("does not allow another wallet to mint", async function () {
    const { nft, other } = await deployTokenizeArt();

    await expect(
      nft.connect(other).mint()
    ).to.be.revertedWith("Only owner can mint");
  });

  it("does not allow the NFT to be minted twice", async function () {
    const { nft } = await deployTokenizeArt();

    await nft.mint();

    await expect(
      nft.mint()
    ).to.be.revertedWith("NFT already minted");
  });
});
