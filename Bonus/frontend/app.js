
const CONTRACT_ADDRESS = "0xCE8328aCE56DbF2Bd61dDeF60E646BC2Ac7e30d1";

const SEPOLIA_CHAIN_ID = 11155111n;

const ABI = [
  "function owner() view returns (address)",
  "function mintNFT(address recipient)"
];

const $ = (id) => document.getElementById(id);

const connectButton = $("connectButton");
const mintButton = $("mintButton");
const recipientInput = $("recipientAddress");
const status = $("status");
const walletLabel = $("wallet");

let provider;
let signer;
let contract;
let walletAddress;
let contractOwner;

function setStatus(message) {
  status.textContent = message;
}

function shorten(address) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function updateMintButton() {
  const isOwner =
    walletAddress &&
    contractOwner &&
    walletAddress.toLowerCase() === contractOwner.toLowerCase();

  mintButton.disabled = !isOwner;
}

async function connectWallet() {
  try {
    if (!window.ethereum) {
      throw new Error("Please install MetaMask.");
    }

    if (!ethers.isAddress(CONTRACT_ADDRESS)) {
      throw new Error("Please configure the contract address.");
    }

    connectButton.disabled = true;
    setStatus("Connecting wallet...");

    provider = new ethers.BrowserProvider(window.ethereum);

    await provider.send("eth_requestAccounts", []);

    let network = await provider.getNetwork();

    if (network.chainId !== SEPOLIA_CHAIN_ID) {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: "0xaa36a7" }]
      });

      provider = new ethers.BrowserProvider(window.ethereum);
      network = await provider.getNetwork();
    }

    if (network.chainId !== SEPOLIA_CHAIN_ID) {
      throw new Error("Please switch to Ethereum Sepolia.");
    }

    signer = await provider.getSigner();
    walletAddress = await signer.getAddress();

    contract = new ethers.Contract(
      CONTRACT_ADDRESS,
      ABI,
      signer
    );

    contractOwner = await contract.owner();

    walletLabel.textContent = shorten(walletAddress);
    connectButton.textContent = "Wallet Connected";

    updateMintButton();

    if (walletAddress.toLowerCase() !== contractOwner.toLowerCase()) {
      setStatus("Only the contract owner can mint NFTs.");
    } else {
      setStatus("Wallet connected successfully.");
    }

  } catch (error) {
    setStatus(error.shortMessage || error.message);
  } finally {
    connectButton.disabled = false;
  }
}

async function mintNFT() {
  try {
    if (!contract) {
      throw new Error("Connect your wallet first.");
    }

    const recipient = recipientInput.value.trim();

    if (!ethers.isAddress(recipient)) {
      throw new Error("Enter a valid 0x address.");
    }

    if (walletAddress.toLowerCase() !== contractOwner.toLowerCase()) {
      throw new Error("Only the contract owner can mint.");
    }

    mintButton.disabled = true;
    setStatus("Confirm the transaction in MetaMask...");

    const transaction = await contract.mintNFT(recipient);

    setStatus("Transaction submitted. Waiting for confirmation...");

    await transaction.wait();

    setStatus(`NFT successfully minted to ${shorten(recipient)}.`);

    recipientInput.value = "";

  } catch (error) {
    setStatus(error.shortMessage || error.reason || error.message);
  } finally {
    updateMintButton();
  }
}

connectButton.addEventListener("click", connectWallet);
mintButton.addEventListener("click", mintNFT);

if (window.ethereum) {
  window.ethereum.on("accountsChanged", () => location.reload());
  window.ethereum.on("chainChanged", () => location.reload());
}
