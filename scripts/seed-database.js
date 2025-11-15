// scripts/seed-database.js
// Seeds the Supabase database with sample proposals

import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const sampleProposals = [
  {
    title: "School Library Technology Upgrade",
    description: "Modernize the Hyde Park High School library with new computers, tablets, and digital learning resources to better serve current students and provide a community learning center for alumni.",
    category: "programmatic",
    budget_amount: 25000,
    status: "voting",
    vote_start_date: new Date().toISOString(),
    vote_end_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
    proposer_id: "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"
  },
  {
    title: "Alumni Scholarship Fund Initiative",
    description: "Establish an annual scholarship fund to support graduating Hyde Park students pursuing higher education. The fund would provide $2,000 scholarships to 5 students each year.",
    category: "financial",
    budget_amount: 50000,
    status: "voting",
    vote_start_date: new Date().toISOString(),
    vote_end_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    proposer_id: "0x70997970C51812dc3A010C7d01b50e0d17dc79C8"
  },
  {
    title: "Community Mentorship Program",
    description: "Create a structured mentorship program connecting Hyde Park alumni with current students. The program would include career guidance, internship opportunities, and professional development workshops.",
    category: "programmatic",
    budget_amount: 15000,
    status: "review",
    vote_start_date: null,
    vote_end_date: null,
    proposer_id: "0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC"
  },
  {
    title: "Annual Alumni Reunion Event",
    description: "Organize a comprehensive alumni reunion event featuring networking sessions, school tours, and fundraising activities. This would strengthen alumni connections and boost community engagement.",
    category: "administrative",
    budget_amount: 12000,
    status: "draft",
    vote_start_date: null,
    vote_end_date: null,
    proposer_id: "0x90F79bf6EB2c4f870365E785982E1f101E93b906"
  },
  {
    title: "DAO Governance Structure Update",
    description: "Propose updates to the DAO governance structure to improve decision-making efficiency and increase alumni participation in voting processes.",
    category: "governance",
    budget_amount: 0,
    status: "passed",
    vote_start_date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 days ago
    vote_end_date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
    proposer_id: "0x15d34AAf54267DB7D7c367839AAf71A00a2C6A65"
  }
];

async function seedDatabase() {
  console.log('🌱 Seeding Supabase database with sample proposals...');
  
  try {
    const { data, error } = await supabase
      .from('proposals')
      .insert(sampleProposals);

    if (error) {
      console.error('❌ Error seeding database:', error);
      return;
    }

    console.log('✅ Successfully seeded database with', sampleProposals.length, 'proposals');
    console.log('📊 Proposal statuses:');
    const statusCounts = sampleProposals.reduce((acc, p) => {
      acc[p.status] = (acc[p.status] || 0) + 1;
      return acc;
    }, {});
    
    Object.entries(statusCounts).forEach(([status, count]) => {
      console.log(`   ${status}: ${count}`);
    });
    
  } catch (error) {
    console.error('❌ Unexpected error:', error);
  }
}

seedDatabase()
  .then(() => process.exit(0))
  .catch(error => {
    console.error('❌ Seed Error:', error);
    process.exit(1);
  });