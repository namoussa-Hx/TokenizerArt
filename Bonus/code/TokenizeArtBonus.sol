
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Base64.sol";

contract ImageChunk {
    constructor(bytes memory data) {
        assembly {
            return(add(data, 0x20), mload(data))
        }
    }
}

contract TokenizeArtBonus is ERC721, Ownable {
    address[] private imageChunks;
    uint256 public imageSize;

    string public artist;
    string public artworkTitle;
    string public description;

    bool public inscriptionComplete;
    uint256 private nextTokenId;

    uint256 public constant MAX_CHUNK_SIZE = 24000;

    constructor(
        string memory artist_,
        string memory title_,
        string memory description_
    )
        ERC721("TokenizeArt", "TART")
        Ownable(msg.sender)
    {
        artist = artist_;
        artworkTitle = title_;
        description = description_;
    }

    function storeImageChunk(bytes calldata data) external onlyOwner {
        require(!inscriptionComplete, "Inscription already complete");
        require(data.length > 0, "Empty image chunk");
        require(data.length <= MAX_CHUNK_SIZE, "Chunk too large");

        ImageChunk chunk = new ImageChunk(data);

        imageChunks.push(address(chunk));
        imageSize += data.length;
    }

    function finalizeInscription() external onlyOwner {
        require(!inscriptionComplete, "Already finalized");
        require(imageSize > 0, "Image not uploaded");

        inscriptionComplete = true;
    }

    function mintNFT(address recipient) external onlyOwner {
        require(inscriptionComplete, "Inscription not complete");
        require(recipient != address(0), "Invalid recipient");

        uint256 tokenId = nextTokenId;
        nextTokenId++;

        _safeMint(recipient, tokenId);
    }

    function getImage() public view returns (bytes memory) {
        bytes memory image = new bytes(imageSize);
        uint256 offset = 0;

        for (uint256 i = 0; i < imageChunks.length; i++) {
            address chunkAddress = imageChunks[i];

            uint256 chunkSize;
            assembly {
                chunkSize := extcodesize(chunkAddress)
            }

            assembly {
                extcodecopy(
                    chunkAddress,
                    add(add(image, 0x20), offset),
                    0,
                    chunkSize
                )
            }

            offset += chunkSize;
        }

        return image;
    }

    function tokenURI(uint256 tokenId)
        public
        view
        override
        returns (string memory)
    {
        require(_ownerOf(tokenId) != address(0), "Token does not exist");
        require(inscriptionComplete, "Inscription not complete");

        string memory imageBase64 = Base64.encode(getImage());

        string memory imageURI = string.concat(
            "data:image/webp;base64,",
            imageBase64
        );

        string memory json = string.concat(
            '{"name":"',
            artworkTitle,
            ' #42","description":"',
            description,
            '","artist":"',
            artist,
            '","image":"',
            imageURI,
            '"}'
        );

        return string.concat(
            "data:application/json;base64,",
            Base64.encode(bytes(json))
        );
    }

    function getImageChunkCount() external view returns (uint256) {
        return imageChunks.length;
    }

    function getImageChunk(uint256 index) external view returns (address) {
        return imageChunks[index];
    }

    function totalSupplyMinted() external view returns (uint256) {
        return nextTokenId;
    }
}
