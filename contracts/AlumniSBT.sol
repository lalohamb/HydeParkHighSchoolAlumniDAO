// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title AlumniSBT
 * @dev Non-transferable soulbound NFT for Hyde Park High School Alumni DAO.
 *      Used strictly for identity verification and voting rights.
 */
contract AlumniSBT is ERC721, Ownable {
    uint256 public nextId = 1;

    mapping(address => bool) public hasMinted;

    constructor() ERC721("HydeParkAlumni", "HPHA") Ownable(msg.sender) {}

    function mint(address alumnus) external onlyOwner {
        require(!hasMinted[alumnus], "Already minted");
        _safeMint(alumnus, nextId);
        hasMinted[alumnus] = true;
        nextId++;
    }

    // --- Soulbound Logic ---
    function _update(address to, uint256 tokenId, address auth)
        internal
        override
        returns (address)
    {
        address from = _ownerOf(tokenId);
        // Allow minting (from == 0) and burning (to == 0) by owner, prevent transfers
        if (from != address(0) && to != address(0)) {
            revert("Soulbound: non-transferable");
        }
        return super._update(to, tokenId, auth);
    }

    function burn(uint256 tokenId) external onlyOwner {
        _burn(tokenId);
    }
}
