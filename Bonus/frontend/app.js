
const CONTRACT_ADDRESS = "0x13ec6f9F139EC185c9fD266E324c9cdfC789F8FD";
const SEPOLIA_CHAIN_ID = 11155111n;

const ABI = [
  "function owner() view returns (address)",
  "function minted() view returns (bool)",
  "function mint() external",
  "function ownerOf(uint256 tokenId) view returns (address)",
  "function tokenURI(uint256 tokenId) view returns (string)"
];

const connectButton = document.getElementById("connectButton");
const mintButton = document.getElementById("mintButton");
const walletLabel = document.getElementById("wallet");
const ownerLabel = document.getElementById("nftOwner");
const statusLabel = document.getElementById("status");
const transactionLink = document.getElementById("transactionLink");
const artwork = document.getElementById("artwork");

let provider;
let signer;
let contract;
let walletAddress;
let isMinted = false;
let isContractOwner = false;

function setStatus(message) {
  statusLabel.textContent = message;
}

function shortenAddress(address) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function showError(error) {
  setStatus(
    error.shortMessage ||
    error.reason ||
    error.message ||
    "Something went wrong."
  );
}

artwork.addEventListener("error", () => {
  setStatus("Could not load the Eagle artwork.");
});

async function checkNFT() {
  if (!contract) return;

  try {
    const [minted, contractOwner] = await Promise.all([
      contract.minted(),
      contract.owner()
    ]);

    isMinted = minted;

    isContractOwner =
      walletAddress?.toLowerCase() === contractOwner.toLowerCase();

    if (isMinted) {
      const tokenOwner = await contract.ownerOf(0);

      ownerLabel.textContent = shortenAddress(tokenOwner);

      mintButton.disabled = true;
      mintButton.textContent = "NFT ALREADY MINTED";

      setStatus("The Eternal Eagle has been minted successfully.");
    } else {
      ownerLabel.textContent = "Not minted";

      mintButton.disabled = !isContractOwner;
      mintButton.textContent = isContractOwner
        ? "Mint The Eternal Eagle"
        : "Owner only";

      setStatus(
        isContractOwner
          ? "You can mint this NFT."
          : "Only the contract owner can mint this NFT."
      );
    }
  } catch (error) {
    showError(error);
  }
}

async function connectWallet() {
  try {
    if (!window.ethereum) {
      throw new Error("MetaMask is not installed.");
    }

    connectButton.disabled = true;
    setStatus("Connecting to MetaMask...");

    provider = new ethers.BrowserProvider(window.ethereum);

    await provider.send("eth_requestAccounts", []);

    const network = await provider.getNetwork();

    if (network.chainId !== SEPOLIA_CHAIN_ID) {
      throw new Error("Please switch MetaMask to Ethereum Sepolia.");
    }

    signer = await provider.getSigner();
    walletAddress = await signer.getAddress();

    contract = new ethers.Contract(
      CONTRACT_ADDRESS,
      ABI,
      signer
    );

    walletLabel.textContent = shortenAddress(walletAddress);
    connectButton.textContent = "Wallet Connected";

    await checkNFT();

  } catch (error) {
    showError(error);
  } finally {
    connectButton.disabled = false;
  }
}

async function mintNFT() {
  try {
    if (!contract || !walletAddress) {
      throw new Error("Connect your wallet first.");
    }

    if (isMinted) {
      throw new Error("This NFT has already been minted.");
    }

    if (!isContractOwner) {
      throw new Error("Only the contract owner can mint.");
    }

    mintButton.disabled = true;
    transactionLink.textContent = "";

    setStatus("Confirm the transaction in MetaMask...");

    const transaction = await contract.mint();

    transactionLink.href =
      `https://sepolia.etherscan.io/tx/${transaction.hash}`;

    transactionLink.textContent = "View transaction on Etherscan";

    setStatus("Transaction submitted. Waiting for confirmation...");

    const receipt = await transaction.wait();

    if (receipt.status !== 1) {
      throw new Error("The mint transaction failed.");
    }

    await checkNFT();

    setStatus("The Eternal Eagle was minted successfully!");

  } catch (error) {
    showError(error);
  } finally {
    if (!isMinted) {
      mintButton.disabled = !isContractOwner;
    }
  }
}

connectButton.addEventListener("click", connectWallet);
mintButton.addEventListener("click", mintNFT);

if (window.ethereum) {
  window.ethereum.on("chainChanged", () => {
    window.location.reload();
  });

  window.ethereum.on("accountsChanged", () => {
    window.location.reload();
  });
}
