// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "./AlumniSBT.sol";

/**
 * @title AlumniDAO
 * @dev Simple multi-tier governance model for Hyde Park High School Alumni DAO.
 */
contract AlumniDAO {
    AlumniSBT public immutable sbt;

    enum Tier { General, Contributor, Council }
    enum VoteType { None, Yes, No, Abstain }

    struct Proposal {
        uint256 id;
        string descriptionURI;   // Reference on IPFS (or similar)
        uint256 yesVotes;
        uint256 noVotes;
        uint256 abstainVotes;
        uint256 start;
        uint256 end;
        bool executed;
        bool exists;
    }

    mapping(uint256 => Proposal) public proposals;
    mapping(address => Tier) public tiers;
    mapping(uint256 => mapping(address => VoteType)) public voteRecord;

    uint256 public nextProposalId;
    uint256 public constant VOTING_DURATION = 7 days;
    uint256 public constant QUORUM = 20; // percent
    uint256 public constant THRESHOLD = 60; // percent majority

    event ProposalCreated(uint256 id, address creator, string uri);
    event VoteCast(address voter, uint256 id, VoteType vote);
    event ProposalExecuted(uint256 id, bool passed);

    constructor(address _sbt) {
        sbt = AlumniSBT(_sbt);
    }

    // Admin updates membership tier
    function setTier(address member, Tier tier) external {
        require(msg.sender == sbt.owner(), "Not authorized");
        tiers[member] = tier;
    }

    // Tier-based voting weight
    function getWeight(address voter) public view returns (uint256) {
        Tier t = tiers[voter];
        if (t == Tier.General) return 1;
        if (t == Tier.Contributor) return 2;
        if (t == Tier.Council) return 3;
        return 0;
    }

    // --- Governance ---
    function createProposal(string memory uri) external returns (uint256) {
        require(sbt.hasMinted(msg.sender), "Not an alumni");

        uint256 pid = nextProposalId++;

        proposals[pid] = Proposal({
            id: pid,
            descriptionURI: uri,
            yesVotes: 0,
            noVotes: 0,
            abstainVotes: 0,
            start: block.timestamp,
            end: block.timestamp + VOTING_DURATION,
            executed: false,
            exists: true
        });

        emit ProposalCreated(pid, msg.sender, uri);
        return pid;
    }

    function vote(uint256 pid, VoteType v) external {
        Proposal storage p = proposals[pid];
        require(p.exists, "Invalid id");
        require(block.timestamp >= p.start && block.timestamp <= p.end, "Voting closed");
        require(sbt.hasMinted(msg.sender), "Not an alumni");
        require(voteRecord[pid][msg.sender] == VoteType.None, "Already voted");

        uint256 w = getWeight(msg.sender);
        require(w > 0, "Tier not assigned");

        voteRecord[pid][msg.sender] = v;

        if (v == VoteType.Yes) p.yesVotes += w;
        else if (v == VoteType.No) p.noVotes += w;
        else if (v == VoteType.Abstain) p.abstainVotes += w;

        emit VoteCast(msg.sender, pid, v);
    }

    function execute(uint256 pid) external {
        Proposal storage p = proposals[pid];
        require(p.exists, "Invalid id");
        require(!p.executed, "Already executed");
        require(block.timestamp > p.end, "Voting not ended");

        uint256 totalVotes = p.yesVotes + p.noVotes + p.abstainVotes;
        uint256 quorumVotes = (sbt.nextId() - 1) * QUORUM / 100;

        bool passed = false;

        if (totalVotes >= quorumVotes) {
            uint256 yesPercent = (p.yesVotes * 100) / totalVotes;
            if (yesPercent >= THRESHOLD) {
                passed = true;
            }
        }

        p.executed = true;
        emit ProposalExecuted(pid, passed);
        // The Council MultiSig handles real-world execution
    }
}
