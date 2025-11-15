# HYDE PARK HS ALUMNI DAO - DEPLOYMENT PLAN

## Overview

This document provides step-by-step instructions for deploying and running the Hyde Park High School Alumni DAO platform locally using Hardhat and MetaMask.

---

## Prerequisites

Before you begin, ensure you have:

1. **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
2. **MetaMask** browser extension - [Install here](https://metamask.io/)
3. **Git** (optional, for version control)
4. **Code editor** (VS Code recommended)

---

## Part 1: Initial Setup

### Step 1: Install Dependencies

```bash
npm install
```

This will install all necessary dependencies including:
- Hardhat (Ethereum development environment)
- OpenZeppelin Contracts (secure smart contract templates)
- Wagmi & Viem (Web3 libraries)
- React Router (navigation)
- Supabase (database client)
- TailwindCSS (styling)

### Step 2: Verify Environment Variables

Check that your `.env` file contains the Supabase credentials:

```env
VITE_SUPABASE_URL=https://muwjdnszjtqhukhtbgyo.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

You'll add contract addresses later.

---

## Part 2: Smart Contract Deployment

### Step 3: Compile Smart Contracts

```bash
npx hardhat compile
```

This compiles three smart contracts:
- `HPHASoulboundToken.sol` - Non-transferable membership tokens
- `HPHAGovernance.sol` - Proposal and voting system
- `HPHATreasury.sol` - Multi-signature treasury

### Step 4: Start Local Blockchain

Open a **new terminal window** and run:

```bash
npx hardhat node
```

**Keep this terminal running!** It's your local Ethereum blockchain.

You'll see output like:
```
Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/

Accounts
========
Account #0: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266 (10000 ETH)
Account #1: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8 (10000 ETH)
...
```

**Important:** Copy these account addresses and private keys - you'll need them for MetaMask.

### Step 5: Deploy Contracts

In your **original terminal**, run:

```bash
npx hardhat run scripts/deploy.ts --network localhost
```

You'll see output like:

```
Deploying Hyde Park HS Alumni DAO contracts...

Council Members:
  1970s: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8
  1980s: 0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC
  ...

✓ HPHASoulboundToken deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3
✓ HPHAGovernance deployed to: 0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
✓ HPHATreasury deployed to: 0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0

Save these addresses to your .env file:
VITE_SBT_CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
VITE_GOVERNANCE_CONTRACT_ADDRESS=0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
VITE_TREASURY_CONTRACT_ADDRESS=0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0
```

### Step 6: Update Environment Variables

Add the contract addresses to your `.env` file:

```env
VITE_SUPABASE_URL=https://muwjdnszjtqhukhtbgyo.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
VITE_SBT_CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
VITE_GOVERNANCE_CONTRACT_ADDRESS=0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
VITE_TREASURY_CONTRACT_ADDRESS=0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0
```

---

## Part 3: MetaMask Configuration

### Step 7: Configure MetaMask for Local Network

1. Open MetaMask browser extension
2. Click the network dropdown (top center)
3. Click "Add Network" → "Add network manually"
4. Enter these details:

   ```
   Network Name: Hardhat Local
   RPC URL: http://127.0.0.1:8545
   Chain ID: 1337
   Currency Symbol: ETH
   ```

5. Click "Save"

### Step 8: Import Test Accounts

1. In MetaMask, click your account icon → "Import Account"
2. Select "Private Key"
3. Paste the private key from Account #0 (from the Hardhat node output)
4. Click "Import"

**Repeat for multiple accounts** to test multi-signature functionality.

**Security Note:** These are TEST accounts only. Never use them on mainnet!

---

## Part 4: Running the Application

### Step 9: Start Development Server

In your original terminal:

```bash
npm run dev
```

The application will start at: **http://localhost:5173**

### Step 10: Connect Your Wallet

1. Open http://localhost:5173 in your browser
2. Click "Connect Wallet" in the header
3. MetaMask will pop up - click "Next" → "Connect"
4. Your wallet address will appear in the header

---

## Part 5: Testing the Platform

### Test 1: Verify Your Membership

Since contracts auto-minted tokens during deployment, your connected account should already have an SBT token.

### Test 2: Create a Proposal

1. Navigate to "Proposals" page
2. Click "Create Proposal"
3. Fill in proposal details
4. Submit to blockchain

### Test 3: Vote on Proposals

1. Have council members move proposal to voting
2. Cast votes (Yes/No/Abstain)
3. Watch vote tallies update in real-time

### Test 4: Check Treasury

1. Navigate to "Treasury" page
2. View current balance (100 ETH from deployment)
3. See transaction history

### Test 5: Register for Events

1. Navigate to "Events" page
2. Browse upcoming events
3. Click "Register" to sign up

---

## Part 6: Database Operations

### Step 11: Verify Database Connection

The database schema was created automatically during setup. To verify:

1. Visit your Supabase project dashboard
2. Go to "Table Editor"
3. You should see tables:
   - `profiles`
   - `proposals`
   - `votes`
   - `treasury_transactions`
   - `events`
   - `event_registrations`
   - `scholarships`
   - `council_members`

---

## Part 7: Troubleshooting

### Issue: MetaMask shows "Network Error"

**Solution:** Ensure Hardhat node is still running in its terminal window.

### Issue: "Nonce too high" error

**Solution:**
1. MetaMask → Settings → Advanced
2. Click "Clear activity tab data"
3. Try transaction again

### Issue: Contracts not deploying

**Solution:**
1. Stop Hardhat node (Ctrl+C)
2. Restart: `npx hardhat node`
3. Re-deploy: `npx hardhat run scripts/deploy.ts --network localhost`

### Issue: React app won't start

**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Issue: Can't connect wallet

**Solution:**
1. Verify you're on "Hardhat Local" network in MetaMask
2. Refresh the page
3. Try "Connect Wallet" again

---

## Part 8: Development Workflow

### Daily Development Routine

1. **Start Hardhat node** (keep running):
   ```bash
   npx hardhat node
   ```

2. **Start dev server** (separate terminal):
   ```bash
   npm run dev
   ```

3. **Make changes** to code
4. **Hot reload** will update automatically
5. **Test** in browser with MetaMask

### Redeploying Contracts (when you change .sol files)

1. **Compile:**
   ```bash
   npx hardhat compile
   ```

2. **Deploy:**
   ```bash
   npx hardhat run scripts/deploy.ts --network localhost
   ```

3. **Update .env** with new contract addresses
4. **Restart dev server** (Ctrl+C then `npm run dev`)
5. **Clear MetaMask activity** (Settings → Advanced → Clear activity tab data)

---

## Part 9: Useful Commands

### Build for Production

```bash
npm run build
```

Outputs optimized files to `dist/` folder.

### Type Check

```bash
npm run typecheck
```

Verifies TypeScript types without building.

### Run Linter

```bash
npm run lint
```

Checks code quality and formatting.

### Hardhat Console

```bash
npx hardhat console --network localhost
```

Interactive JavaScript console for testing contracts.

---

## Part 10: Architecture Overview

### Frontend Stack
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TailwindCSS** - Styling
- **React Router** - Navigation
- **Wagmi + Viem** - Web3 wallet connection
- **@tanstack/react-query** - Data fetching

### Backend Stack
- **Hardhat** - Ethereum development environment
- **Solidity 0.8.20** - Smart contract language
- **OpenZeppelin** - Secure contract libraries
- **Supabase** - PostgreSQL database with RLS

### Smart Contracts
1. **HPHASoulboundToken** (SBT)
   - ERC-721 based but non-transferable
   - Stores member tier and graduation data
   - Issues to verified alumni only

2. **HPHAGovernance**
   - Manages proposal lifecycle
   - Weighted voting by tier
   - Quorum and threshold enforcement

3. **HPHATreasury**
   - Multi-signature (3-of-7)
   - Daily spending limits
   - Full transaction transparency

---

## Part 11: Project Structure

```
hyde-park-alumni-dao/
├── contracts/               # Smart contracts
│   ├── HPHASoulboundToken.sol
│   ├── HPHAGovernance.sol
│   └── HPHATreasury.sol
├── scripts/                # Deployment scripts
│   └── deploy.ts
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── pages/             # Route pages
│   │   ├── Home.tsx
│   │   ├── HowToJoin.tsx
│   │   ├── HowToUse.tsx
│   │   ├── Proposals.tsx
│   │   ├── Treasury.tsx
│   │   ├── Events.tsx
│   │   └── Scholarships.tsx
│   ├── lib/               # Utilities
│   │   ├── supabase.ts
│   │   └── wagmi.ts
│   ├── App.tsx            # Main app component
│   └── main.tsx           # Entry point
├── CONSTITUTION.md        # DAO constitution
├── OPERATING_BYLAWS.md   # Operating procedures
├── hardhat.config.ts     # Hardhat configuration
├── package.json          # Dependencies
└── .env                  # Environment variables
```

---

## Part 12: Next Steps

After successful local deployment:

1. **Add Real Members**
   - Create verification system
   - Mint SBT tokens to alumni

2. **Test Governance**
   - Create real proposals
   - Run voting cycles
   - Execute approved proposals

3. **Plan Events**
   - Add event creation UI
   - Implement registration flow
   - Send email confirmations

4. **Deploy to Testnet**
   - Choose testnet (Sepolia recommended)
   - Get testnet ETH from faucet
   - Deploy contracts
   - Test with real wallets

5. **Plan Mainnet Deployment**
   - Security audit contracts
   - Set up production infrastructure
   - Train council members
   - Launch to community

---

## Part 13: Support and Resources

### Documentation
- **Hardhat Docs:** https://hardhat.org/docs
- **OpenZeppelin:** https://docs.openzeppelin.com/
- **Wagmi:** https://wagmi.sh/
- **Supabase:** https://supabase.com/docs
- **MetaMask:** https://docs.metamask.io/

### Community
- **DAO Discord:** [Create your server]
- **GitHub Issues:** [Create repository]
- **Email:** alumni@hydeparkhs-dao.org

### Security
- Always use test accounts for development
- Never commit private keys to Git
- Audit contracts before mainnet deployment
- Use hardware wallets for production

---

## Part 14: Quick Reference

### Environment Setup
```bash
# Install dependencies
npm install

# Compile contracts
npx hardhat compile

# Start blockchain (terminal 1)
npx hardhat node

# Deploy contracts (terminal 2)
npx hardhat run scripts/deploy.ts --network localhost

# Start dev server (terminal 2)
npm run dev
```

### MetaMask Setup
- Network: Hardhat Local
- RPC: http://127.0.0.1:8545
- Chain ID: 1337
- Symbol: ETH

### Contract Addresses
After deployment, add to `.env`:
- VITE_SBT_CONTRACT_ADDRESS
- VITE_GOVERNANCE_CONTRACT_ADDRESS
- VITE_TREASURY_CONTRACT_ADDRESS

---

## Conclusion

You now have a fully functional Alumni DAO platform running locally! The system includes:

✅ Constitution and bylaws
✅ Three smart contracts (SBT, Governance, Treasury)
✅ Complete web interface with school branding
✅ Database integration for off-chain data
✅ Wallet connection via MetaMask
✅ Educational pages (How to Join, How to Use)
✅ Full governance workflow

**Ready to unite the Hyde Park High School alumni community through decentralized governance!**

---

*"Once an Indian, always an Indian. Once a Thunderbird, always a Thunderbird."*
