// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/utils/Base64.sol";

contract TokenizeArtBonus is ERC721 {
    address public immutable owner;
    bool public minted;

    constructor() ERC721("42: The Eternal Eagle - Inscription", "EAGLE42") {
        owner = msg.sender;
    }

    function mint() external {
        require(msg.sender == owner, "Only owner can mint");
        require(!minted, "Already minted");
        minted = true;
        _safeMint(owner, 0);
    }

    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        require(_ownerOf(tokenId) != address(0), "Token does not exist");

        // The SVG and JSON are returned as Base64 data URIs.
        // This compact SVG inscription is stored in the contract source code.
        string memory svg = string.concat(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">',
            '<rect width="800" height="800" fill="#071426"/>',
            '<circle cx="400" cy="350" r="270" fill="none" stroke="#20bfff" stroke-width="9"/>',
            '<path d="M150 340 L300 180 L400 270 L500 180 L650 340 L540 320 L400 430 L260 320Z" fill="#dcecff" stroke="#f3c879" stroke-width="9"/>',
            '<path d="M400 275 L365 350 L400 330 L435 350Z" fill="#e9b85c"/>',
            '<text x="400" y="590" text-anchor="middle" font-family="monospace" font-size="220" font-weight="bold" fill="#f4f0df">42</text>',
            '<text x="400" y="675" text-anchor="middle" font-family="monospace" font-size="30" letter-spacing="8" fill="#20bfff">ETERNAL EAGLE</text>',
            '</svg>'
        );

        string memory image = string.concat(
            "data:image/svg+xml;base64,",
            Base64.encode(bytes(svg))
        );

        string memory json = string.concat(
            '{"name":"42: The Eternal Eagle - On-chain Inscription",',
            '"description":"A one-of-one 42 artwork inscription. Its SVG image and metadata are encoded directly in the token URI on Ethereum Sepolia.",',
            '"image":"', image, '",',
            '"artist":"namoussa"}'
        );

        return string.concat(
            "data:application/json;base64,",
            Base64.encode(bytes(json))
        );
    }
}
