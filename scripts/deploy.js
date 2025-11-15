// scripts/deploy.js
// ----------------------------------------------------------
// Hyde Park High School Alumni DAO — Deployment Script
// ----------------------------------------------------------
// Deploys:
//   1. AlumniSBT
//   2. AlumniDAO
//   3. TreasuryMultiSig
//
// Requirements:
//   - Hardhat + ethers v6
//   - Node 18+
//   - 7 Council signer addresses
//
// Run:
//   npx hardhat run scripts/deploy.js --network localhost
// ----------------------------------------------------------

import hre from "hardhat";

async function main() {
  console.log("--------------------------------------------------");
  console.log("🚀 Initiating Hyde Park Alumni DAO Deployment...");
  console.log("--------------------------------------------------");

  const { ethers } = hre;

  // Load signers
  const signers = await ethers.getSigners();

  // Enforce a 7-signer multisig for governance
  if (signers.length < 7) {
    throw new Error("❌ Need at least 7 signers in the network.");
  }

  const councilAddresses = signers.slice(0, 7).map(s => s.address);

  console.log("👥 Council Signers (7-of-7):");
  console.log(councilAddresses);

  // ------------------------------------------------------------
  // 1. Deploy AlumniSBT
  // ------------------------------------------------------------
  console.log("\n📘 Deploying AlumniSBT (Soulbound Token)...");

  const SBTFactory = await ethers.getContractFactory("AlumniSBT");
  const sbt = await SBTFactory.deploy();

  await sbt.waitForDeployment();
  const sbtAddress = await sbt.getAddress();

  console.log(`✅ AlumniSBT deployed at: ${sbtAddress}`);

  // ------------------------------------------------------------
  // 2. Deploy AlumniDAO
  // ------------------------------------------------------------
  console.log("\n🏛️ Deploying AlumniDAO...");

  const DAOFactory = await ethers.getContractFactory("AlumniDAO");
  const dao = await DAOFactory.deploy(sbtAddress);

  await dao.waitForDeployment();
  const daoAddress = await dao.getAddress();

  console.log(`✅ AlumniDAO deployed at: ${daoAddress}`);

  // ------------------------------------------------------------
  // 3. Deploy TreasuryMultiSig
  // ------------------------------------------------------------
  console.log("\n💰 Deploying TreasuryMultiSig...");

  const MultiSigFactory = await ethers.getContractFactory("TreasuryMultiSig");
  const multi = await MultiSigFactory.deploy(councilAddresses);

  await multi.waitForDeployment();
  const multiAddress = await multi.getAddress();

  console.log(`✅ TreasuryMultiSig deployed at: ${multiAddress}`);

  // ------------------------------------------------------------
  // Optional Setup (Mint + Tier Assignment)
  // ------------------------------------------------------------
  console.log("\n🛠️ Initializing DAO State...");

  // Mint SBT to all council members
  for (let i = 0; i < councilAddresses.length; i++) {
    const addr = councilAddresses[i];
    const tx = await sbt.mint(addr);
    await tx.wait();
    console.log(`🎓 SBT minted to: ${addr}`);
  }

  // Assign tiers (1 = Contributor, 2 = Council)
  console.log("\n🏷️ Assigning tiers to Council members...");
  for (let i = 0; i < councilAddresses.length; i++) {
    const addr = councilAddresses[i];
    const tx = await dao.setTier(addr, 2); // Tier.Council = 2
    await tx.wait();
    console.log(`🏅 Council tier assigned to: ${addr}`);
  }

  console.log("\n--------------------------------------------------");
  console.log("🎉 Deployment Complete!");
  console.log("--------------------------------------------------");
  console.log({
    AlumniSBT: sbtAddress,
    AlumniDAO: daoAddress,
    TreasuryMultiSig: multiAddress,
  });
  console.log("--------------------------------------------------\n");
}

// Hardhat recommended structure
main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error("❌ Deployment Error:", error);
    process.exit(1);
  });
