
const { ethers, network } = require("hardhat");
const fs = require("fs");
const path = require("path");

const CHUNK_SIZE = 24000;
const DELAY = 12000;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
  if (network.name !== "sepolia") {
    throw new Error("Please use Ethereum Sepolia.");
  }

  // 1. Read deployment information
  const deploymentPath = path.join(__dirname, "deployment-info.json");
  const metadataPath = path.join(__dirname, "../metadata/metadata.json");
  const imagePath = path.join(__dirname, "../assets/Eagle.webp");

  if (!fs.existsSync(deploymentPath)) {
    throw new Error("deployment-info.json not found.");
  }

  if (!fs.existsSync(metadataPath)) {
    throw new Error("metadata.json not found.");
  }

  if (!fs.existsSync(imagePath)) {
    throw new Error("Eagle.webp not found.");
  }

  const deploymentInfo = JSON.parse(
    fs.readFileSync(deploymentPath, "utf8")
  );

  const metadata = JSON.parse(
    fs.readFileSync(metadataPath, "utf8")
  );

  const image = fs.readFileSync(imagePath);
  const contractAddress = deploymentInfo.contractAddress;

  console.log("Network:", network.name);
  console.log("Contract:", contractAddress);

  // 2. Connect to the deployed contract
  const [deployer] = await ethers.getSigners();

  const nft = await ethers.getContractAt(
    "TokenizeArtBonus",
    contractAddress,
    deployer
  );

  const owner = await nft.owner();

  if (owner.toLowerCase() !== deployer.address.toLowerCase()) {
    throw new Error("Your wallet is not the contract owner.");
  }

  console.log("Deployer:", deployer.address);
  console.log("Image size:", image.length, "bytes");

  // 3. Verify metadata
  const artist = await nft.artist();
  const title = await nft.artworkTitle();
  const description = await nft.description();

  console.log("\nOn-chain metadata:");
  console.log("Artist:", artist);
  console.log("Title:", title);
  console.log("Description:", description);

  if (metadata.artist !== artist) {
    throw new Error("Artist in metadata.json does not match the contract.");
  }

  if (metadata.description !== description) {
    throw new Error("Description in metadata.json does not match the contract.");
  }

  // 4. Upload image chunks
  if (!(await nft.inscriptionComplete())) {
    const totalChunks = Math.ceil(image.length / CHUNK_SIZE);

    let uploadedChunks = Number(await nft.getImageChunkCount());
    let uploadedBytes = Number(await nft.imageSize());

    const expectedBytes = Math.min(
      uploadedChunks * CHUNK_SIZE,
      image.length
    );

    if (uploadedBytes !== expectedBytes || uploadedBytes > image.length) {
      throw new Error("Existing uploaded image data does not match this file.");
    }

    console.log(
      `\nUploading image: ${uploadedChunks}/${totalChunks} chunks already uploaded.`
    );

    for (let i = uploadedChunks; i < totalChunks; i++) {
      const start = i * CHUNK_SIZE;
      const end = Math.min(start + CHUNK_SIZE, image.length);
      const chunk = image.subarray(start, end);

      console.log(`Uploading chunk ${i + 1}/${totalChunks}...`);

      const tx = await nft.storeImageChunk(chunk);
      console.log("Transaction:", tx.hash);

      const receipt = await tx.wait();

      if (receipt.status !== 1) {
        throw new Error(`Chunk ${i + 1} upload failed.`);
      }

      console.log(`Chunk ${i + 1} confirmed.`);

      await sleep(DELAY);
    }

    // 5. Finalize inscription
    console.log("\nFinalizing inscription...");

    const finalizeTx = await nft.finalizeInscription();
    console.log("Transaction:", finalizeTx.hash);

    await finalizeTx.wait();

    // Verify the final state from the blockchain
    let inscriptionComplete = false;

    for (let attempt = 1; attempt <= 5; attempt++) {
      inscriptionComplete = await nft.inscriptionComplete();

      if (inscriptionComplete) break;

      console.log(`Waiting for inscription confirmation (${attempt}/5)...`);
      await sleep(5000);
    }

    if (!inscriptionComplete) {
      throw new Error("Inscription was not confirmed on-chain.");
    }

    console.log("Inscription completed and verified.");
  } else {
    console.log("\nImage inscription is already complete.");
  }

  // 6. Mint the first NFT to the deployer if none exists
  const totalSupply = Number(await nft.totalSupplyMinted());

  if (totalSupply === 0) {
    console.log("\nMinting first NFT to the deployer...");

    const mintTx = await nft.mintNFT(deployer.address);
    console.log("Transaction:", mintTx.hash);

    await mintTx.wait();

    console.log("NFT #0 minted to:", deployer.address);
  } else {
    console.log("\nNFTs already exist. Skipping initial mint.");
  }

  // 7. Verify final state
  const finalSupply = Number(await nft.totalSupplyMinted());

  if (finalSupply === 0) {
    throw new Error("No NFT has been minted.");
  }

  const firstOwner = await nft.ownerOf(0);

  console.log("\nInscription process completed!");
  console.log("Contract:", contractAddress);
  console.log("Total NFTs:", finalSupply);
  console.log("NFT #0 owner:", firstOwner);
  console.log("Explorer:", deploymentInfo.explorer);
}

main().catch(error => {
  console.error("\nInscription failed:", error);
  process.exitCode = 1;
});
