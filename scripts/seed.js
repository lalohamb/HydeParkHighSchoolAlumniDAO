// scripts/seeddao.js
// ---------------------------------------------------------------
// Hyde Park High School Alumni DAO — Seeding Script
// Seeds the DAO with:
//   • Initial alumni SBTs
//   • Tier assignments
//   • Example proposals
//   • Sample votes
//   • Optional treasury seed ETH
//
// Run AFTER deploy.js
//   npx hardhat run scripts/seeddao.js --network localhost
// ---------------------------------------------------------------

import hre from "hardhat";
import dotenv from "dotenv";

dotenv.config();

async function main() {
  console.log("--------------------------------------------------");
  console.log("🌱 Seeding Hyde Park Alumni DAO...");
  console.log("--------------------------------------------------");

  const { ethers } = hre;

  // ------------------------------------------------------------
  // 0. Load Deployed Contract Addresses
  // ------------------------------------------------------------
  const SBT_ADDRESS     = process.env.SBT_ADDRESS;
  const DAO_ADDRESS     = process.env.DAO_ADDRESS;
  const MULTISIG_ADDRESS = process.env.MULTISIG_ADDRESS;
  console.log(SBT_ADDRESS,DAO_ADDRESS,MULTISIG_ADDRESS) 

  if (!SBT_ADDRESS || !DAO_ADDRESS || !MULTISIG_ADDRESS) {
    throw new Error("❌ Missing contract addresses in .env");
  }

  console.log("Using deployed contracts:");
  console.log({
    AlumniSBT: SBT_ADDRESS,
    AlumniDAO: DAO_ADDRESS,
    TreasuryMultiSig: MULTISIG_ADDRESS,
  });

  // Load contracts
  const SBT = await ethers.getContractAt("AlumniSBT", SBT_ADDRESS);
  const DAO = await ethers.getContractAt("AlumniDAO", DAO_ADDRESS);

  const signers = await ethers.getSigners();

  // ------------------------------------------------------------
  // 1. Define Seed Data
  // ------------------------------------------------------------

  // Up to 10 seed alumni members
  const alumni = signers.slice(0, 10).map(s => s.address);

  // Tier mapping:
  // General = 0
  // Contributor = 1
  // Council = 2
  const tierAssignments = {
    [alumni[0]]: 2,  // Council
    [alumni[1]]: 2,  // Council
    [alumni[2]]: 2,  // Council
    [alumni[3]]: 1,  // Contributor
    [alumni[4]]: 1,  // Contributor
  };

  // Example proposal IPFS URIs
  const proposals = [
    "ipfs://proposal-001-school-library-upgrade",
    "ipfs://proposal-002-scholarship-fund-initiation",
    "ipfs://proposal-003-community-mentorship-program",
  ];

  // ------------------------------------------------------------
  // 2. Mint SBTs to alumni (skip if already minted)
  // ------------------------------------------------------------
  console.log("\n🎓 Minting Alumni Soulbound Tokens (SBTs)...");

  for (const addr of alumni) {
    try {
      const tx = await SBT.mint(addr);
      await tx.wait();
      console.log(`   ✔ SBT minted → ${addr}`);
    } catch (error) {
      if (error.message.includes("Already minted")) {
        console.log(`   ↺ Already minted → ${addr}`);
      } else {
        console.log(`   ❌ Error minting to ${addr}: ${error.message}`);
      }
    }
  }

  // ------------------------------------------------------------
  // 3. Assign Membership Tiers
  // ------------------------------------------------------------
  console.log("\n🏷️ Assigning Membership Tiers...");

  for (const [addr, tier] of Object.entries(tierAssignments)) {
    const tx = await DAO.setTier(addr, tier);
    await tx.wait();
    console.log(`   ✔ Tier ${tier} assigned to ${addr}`);
  }

  // ------------------------------------------------------------
  // 4. Create Seed Proposals
  // ------------------------------------------------------------
  console.log("\n📄 Creating Sample Proposals...");

  const createdProposalIds = [];

  // Use first council member (signers[0]) to create proposals
  const councilDAO = DAO.connect(signers[0]);

  for (const uri of proposals) {
    try {
      console.log(`   Attempting to create proposal: ${uri}`);
      const tx = await councilDAO.createProposal(uri);
      console.log(`   Transaction sent, waiting for receipt...`);
      const receipt = await tx.wait();
      console.log(`   Receipt received, parsing logs...`);

      const event = receipt.logs
        .map(log => {
          try { return DAO.interface.parseLog(log); } catch { return null; }
        })
        .filter(x => x && x.name === "ProposalCreated")[0];

      const proposalId = event?.args?.id;
      if (proposalId !== undefined) {
        createdProposalIds.push(proposalId);
        console.log(`   ✔ Proposal Created (#${proposalId}) → ${uri}`);
      } else {
        console.log(`   ❌ No ProposalCreated event found for → ${uri}`);
        console.log(`   Receipt logs:`, receipt.logs.length);
      }
    } catch (error) {
      console.log(`   ❌ Error creating proposal → ${uri}:`);
      console.log(`   Error message: ${error.message}`);
      if (error.reason) console.log(`   Error reason: ${error.reason}`);
    }
  }

  // ------------------------------------------------------------
  // 5. Cast Seed Votes
  // ------------------------------------------------------------
  console.log("\n🗳️ Casting Sample Votes...");

  if (createdProposalIds.length < 2) {
    console.log("   ⚠️ Not enough proposals created for voting demo");
    return { proposals: createdProposalIds, alumni };
  }

  // VoteType enum:
  // None = 0
  // Yes = 1
  // No = 2
  // Abstain = 3

  const firstProposal = createdProposalIds[0];
  const secondProposal = createdProposalIds[1];

  // 3 council members vote Yes on first proposal
  for (let i = 0; i < 3; i++) {
    const daoAs = DAO.connect(signers[i]);
    const tx = await daoAs.vote(firstProposal, 1);
    await tx.wait();
    console.log(`   ✔ Council member ${signers[i].address} voted YES`);
  }

  // 2 contributors vote No on the second proposal
  const daoAs4 = DAO.connect(signers[3]);
  const daoAs5 = DAO.connect(signers[4]);

  await (await daoAs4.vote(secondProposal, 2)).wait();
  console.log(`   ✔ Contributor ${signers[3].address} voted NO`);

  await (await daoAs5.vote(secondProposal, 2)).wait();
  console.log(`   ✔ Contributor ${signers[4].address} voted NO`);

  // ------------------------------------------------------------
  // 6. Optional: Seed Treasury with ETH
  // ------------------------------------------------------------
  console.log("\n💰 Seeding Treasury with ETH...");

  const treasurySeedTx = await signers[0].sendTransaction({
    to: MULTISIG_ADDRESS,
    value: ethers.parseEther("3.0"),
  });

  await treasurySeedTx.wait();
  console.log("   ✔ Treasury funded with 3 ETH");

  // ------------------------------------------------------------

  console.log("\n--------------------------------------------------");
  console.log("🌱 DAO Seeding Complete!");
  console.log("--------------------------------------------------\n");

  return {
    proposals: createdProposalIds,
    alumni,
  };
}

// Hardhat execution block
main()
  .then(() => process.exit(0))
  .catch(err => {
    console.error("❌ Seed Error:", err);
    process.exit(1);
  });
