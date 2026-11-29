# Bonus design

The bonus contains a minimal ERC-721 contract and a static website. The contract owner can mint token 0 once. `tokenURI(0)` returns a Base64-encoded JSON data URI; its `image` field is a Base64-encoded SVG data URI. Thus the SVG artwork and metadata are available directly from the blockchain without an IPFS metadata request.

The original high-resolution PNG remains the shared project artwork and the mandatory NFT's distributed/IPFS artwork. The contract's SVG inscription is a compact on-chain interpretation, not the original PNG byte stream.
