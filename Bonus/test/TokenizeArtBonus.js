
const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("TokenizeArtBonus", function () {
  let nft;
  let owner;
  let recipient;
  let other;

  const artist = "namoussa";
  const title = "Eagle";
  const description = "An original Eagle artwork for TokenizeArt.";

  // Small test image data (not the actual Eagle.png).
  const image = ethers.toUtf8Bytes("This is a test image.");

  async function uploadAndFinalize() {
    await nft.storeImageChunk(image);
    await nft.finalizeInscription();
  }

  beforeEach(async function () {
    [owner, recipient, other] = await ethers.getSigners();

    const TokenizeArtBonus = await ethers.getContractFactory(
      "TokenizeArtBonus"
    );

    nft = await TokenizeArtBonus.deploy(
      artist,
      title,
      description
    );

    await nft.waitForDeployment();
  });

  it("has the correct collection information", async function () {
    expect(await nft.name()).to.equal("TokenizeArt");
    expect(await nft.symbol()).to.equal("TART");
  });

  it("sets the deployer as owner", async function () {
    expect(await nft.owner()).to.equal(owner.address);
  });

  it("stores the artwork metadata", async function () {
    expect(await nft.artist()).to.equal(artist);
    expect(await nft.artworkTitle()).to.equal(title);
    expect(await nft.description()).to.equal(description);
  });

  it("allows the owner to upload image chunks", async function () {
    await nft.storeImageChunk(image);

    expect(await nft.imageSize()).to.equal(image.length);
    expect(await nft.getImageChunkCount()).to.equal(1);
    expect(await nft.getImage()).to.equal(ethers.hexlify(image));
  });

  it("does not allow another wallet to upload image chunks", async function () {
    await expect(
      nft.connect(other).storeImageChunk(image)
    )
      .to.be.revertedWithCustomError(nft, "OwnableUnauthorizedAccount")
      .withArgs(other.address);
  });

  it("does not allow minting before inscription is complete", async function () {
    await expect(
      nft.mintNFT(recipient.address)
    ).to.be.revertedWith("Inscription not complete");
  });

  it("allows the owner to finalize the inscription", async function () {
    await uploadAndFinalize();

    expect(await nft.inscriptionComplete()).to.equal(true);
  });

  it("allows the owner to mint an NFT to another wallet", async function () {
    await uploadAndFinalize();

    await nft.mintNFT(recipient.address);

    expect(await nft.ownerOf(0)).to.equal(recipient.address);
  });

  it("does not allow another wallet to mint", async function () {
    await uploadAndFinalize();

    await expect(
      nft.connect(other).mintNFT(other.address)
    )
      .to.be.revertedWithCustomError(nft, "OwnableUnauthorizedAccount")
      .withArgs(other.address);
  });

  it("does not allow minting to the zero address", async function () {
    await uploadAndFinalize();

    await expect(
      nft.mintNFT(ethers.ZeroAddress)
    ).to.be.revertedWith("Invalid recipient");
  });

  it("assigns sequential token IDs", async function () {
    await uploadAndFinalize();

    await nft.mintNFT(recipient.address);
    await nft.mintNFT(other.address);

    expect(await nft.ownerOf(0)).to.equal(recipient.address);
    expect(await nft.ownerOf(1)).to.equal(other.address);
    expect(await nft.totalSupplyMinted()).to.equal(2);
  });

  it("returns on-chain metadata from tokenURI", async function () {
    await uploadAndFinalize();

    await nft.mintNFT(recipient.address);

    const uri = await nft.tokenURI(0);

    expect(uri).to.include("data:application/json;base64,");
  });

  it("does not allow uploading after finalization", async function () {
    await uploadAndFinalize();

    await expect(
      nft.storeImageChunk(image)
    ).to.be.revertedWith("Inscription already complete");
  });
});
