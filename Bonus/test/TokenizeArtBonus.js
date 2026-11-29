const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("TokenizeArtBonus", function () {
  async function deploy() {
    const [owner, other] = await ethers.getSigners();
    const Factory = await ethers.getContractFactory("TokenizeArtBonus");
    const nft = await Factory.deploy();
    await nft.waitForDeployment();
    return { nft, owner, other };
  }

  it("has the correct collection name", async function () {
    const { nft } = await deploy();
    expect(await nft.name()).to.equal("42: The Eternal Eagle - Inscription");
  });

  it("allows the owner to mint one token", async function () {
    const { nft, owner } = await deploy();
    await nft.mint();
    expect(await nft.ownerOf(0)).to.equal(owner.address);
    expect(await nft.minted()).to.equal(true);
    expect(await nft.tokenURI(0)).to.contain("data:application/json;base64,");
  });

  it("blocks a non-owner", async function () {
    const { nft, other } = await deploy();
    await expect(nft.connect(other).mint()).to.be.revertedWith("Only owner can mint");
  });

  it("blocks a second mint", async function () {
    const { nft } = await deploy();
    await nft.mint();
    await expect(nft.mint()).to.be.revertedWith("Already minted");
  });
});
