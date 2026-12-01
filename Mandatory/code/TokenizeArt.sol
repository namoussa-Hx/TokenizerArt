
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";

contract TokenizeArt is ERC721URIStorage {
    // IPFS URI of the NFT metadata JSON.
    string private constant TOKEN_URI =
        "ipfs://bafkreidwense3uvba6hl57vzjdpqiyqjxacdosnxxlex6ne6opdo4pefze";

    // Wallet that deploys the contract.
    address public immutable owner;

    // Ensures that the NFT can only be minted once.
    bool public minted;

    constructor() ERC721("TokenizeArt 42 Eagle", "T42E") {
        owner = msg.sender;
        minted = false;
    }

    function mint() external {
        require(msg.sender == owner, "Only owner can mint");
        require(!minted, "NFT already minted");

        // Mark as minted before creating the token.
        minted = true;

        // Mint token ID 0 to the contract owner.
        _safeMint(owner, 0);

        // Attach the IPFS metadata URI.
        _setTokenURI(0, TOKEN_URI);
    }
}
