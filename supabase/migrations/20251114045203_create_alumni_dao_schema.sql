/*
  # Hyde Park HS Alumni DAO Database Schema

  ## Overview
  This migration creates the complete database structure for the Hyde Park High School Alumni DAO,
  including member management, governance, proposals, voting, treasury tracking, and events.

  ## New Tables

  ### 1. `profiles`
  Stores alumni member information and verification status
  - `id` (uuid, FK to auth.users)
  - `email` (text)
  - `full_name` (text)
  - `graduation_year` (integer)
  - `decade_group` (text) - 1970s, 1980s, etc.
  - `member_tier` (text) - general, contributing, council
  - `wallet_address` (text) - Ethereum address
  - `sbt_token_id` (text) - Soulbound token identifier
  - `verification_status` (text) - pending, verified, rejected
  - `avatar_url` (text)
  - `bio` (text)
  - `is_council_member` (boolean)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 2. `proposals`
  Governance proposals submitted by members
  - `id` (uuid, PK)
  - `title` (text)
  - `description` (text)
  - `category` (text) - financial, programmatic, governance, administrative
  - `proposer_id` (uuid, FK to profiles)
  - `budget_amount` (decimal)
  - `status` (text) - draft, review, voting, passed, rejected, executed
  - `vote_start_date` (timestamptz)
  - `vote_end_date` (timestamptz)
  - `quorum_percentage` (integer)
  - `pass_threshold` (integer)
  - `requires_supermajority` (boolean)
  - `execution_notes` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 3. `votes`
  Individual votes cast on proposals
  - `id` (uuid, PK)
  - `proposal_id` (uuid, FK to proposals)
  - `voter_id` (uuid, FK to profiles)
  - `vote_choice` (text) - yes, no, abstain
  - `vote_weight` (integer)
  - `transaction_hash` (text) - blockchain tx hash
  - `created_at` (timestamptz)

  ### 4. `treasury_transactions`
  All treasury movements and transactions
  - `id` (uuid, PK)
  - `transaction_type` (text) - deposit, withdrawal, transfer
  - `amount` (decimal)
  - `currency` (text)
  - `category` (text) - scholarship, event, technology, etc.
  - `description` (text)
  - `proposal_id` (uuid, FK to proposals, nullable)
  - `initiated_by` (uuid, FK to profiles)
  - `transaction_hash` (text)
  - `multisig_signatures` (jsonb) - array of signer addresses
  - `status` (text) - pending, executed, failed
  - `created_at` (timestamptz)

  ### 5. `events`
  Alumni events and reunions
  - `id` (uuid, PK)
  - `title` (text)
  - `description` (text)
  - `event_type` (text) - reunion, mentorship, career_talk, volunteer
  - `target_decade` (text, nullable) - specific decade or 'all'
  - `event_date` (timestamptz)
  - `location` (text)
  - `max_attendees` (integer)
  - `registration_deadline` (timestamptz)
  - `created_by` (uuid, FK to profiles)
  - `created_at` (timestamptz)

  ### 6. `event_registrations`
  Track who registered for events
  - `id` (uuid, PK)
  - `event_id` (uuid, FK to events)
  - `member_id` (uuid, FK to profiles)
  - `status` (text) - registered, attended, cancelled
  - `registered_at` (timestamptz)

  ### 7. `scholarships`
  Scholarship applications and awards
  - `id` (uuid, PK)
  - `applicant_name` (text)
  - `applicant_email` (text)
  - `graduation_year` (integer)
  - `gpa` (decimal)
  - `essay` (text)
  - `scholarship_type` (text) - legacy, achievement, community_impact
  - `amount` (decimal)
  - `status` (text) - applied, under_review, awarded, rejected
  - `reviewed_by` (uuid, FK to profiles, nullable)
  - `created_at` (timestamptz)

  ### 8. `council_members`
  Current decade council composition
  - `id` (uuid, PK)
  - `member_id` (uuid, FK to profiles)
  - `decade_representation` (text)
  - `term_start_date` (date)
  - `term_end_date` (date)
  - `is_active` (boolean)
  - `created_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Policies ensure members can only access appropriate data
  - Council members have elevated permissions for governance operations
  - Public read access for proposals and voting results (transparency)
  - Private data (scholarship essays, personal info) restricted to authorized users

  ## Indexes
  - Added for common query patterns (proposal status, vote lookups, event dates)
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  graduation_year integer NOT NULL,
  decade_group text NOT NULL,
  member_tier text DEFAULT 'general' CHECK (member_tier IN ('general', 'contributing', 'council')),
  wallet_address text UNIQUE,
  sbt_token_id text,
  verification_status text DEFAULT 'pending' CHECK (verification_status IN ('pending', 'verified', 'rejected')),
  avatar_url text,
  bio text,
  is_council_member boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create proposals table
CREATE TABLE IF NOT EXISTS proposals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL CHECK (category IN ('financial', 'programmatic', 'governance', 'administrative')),
  proposer_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  budget_amount decimal(12, 2) DEFAULT 0,
  status text DEFAULT 'draft' CHECK (status IN ('draft', 'review', 'voting', 'passed', 'rejected', 'executed')),
  vote_start_date timestamptz,
  vote_end_date timestamptz,
  quorum_percentage integer DEFAULT 20,
  pass_threshold integer DEFAULT 60,
  requires_supermajority boolean DEFAULT false,
  execution_notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create votes table
CREATE TABLE IF NOT EXISTS votes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  proposal_id uuid REFERENCES proposals(id) ON DELETE CASCADE NOT NULL,
  voter_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  vote_choice text NOT NULL CHECK (vote_choice IN ('yes', 'no', 'abstain')),
  vote_weight integer NOT NULL DEFAULT 1,
  transaction_hash text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(proposal_id, voter_id)
);

-- Create treasury_transactions table
CREATE TABLE IF NOT EXISTS treasury_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  transaction_type text NOT NULL CHECK (transaction_type IN ('deposit', 'withdrawal', 'transfer')),
  amount decimal(12, 2) NOT NULL,
  currency text DEFAULT 'ETH',
  category text CHECK (category IN ('scholarship', 'event', 'youth_program', 'technology', 'administration', 'other')),
  description text NOT NULL,
  proposal_id uuid REFERENCES proposals(id) ON DELETE SET NULL,
  initiated_by uuid REFERENCES profiles(id) ON DELETE SET NULL,
  transaction_hash text,
  multisig_signatures jsonb,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'executed', 'failed')),
  created_at timestamptz DEFAULT now()
);

-- Create events table
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  event_type text NOT NULL CHECK (event_type IN ('reunion', 'mentorship', 'career_talk', 'volunteer', 'other')),
  target_decade text,
  event_date timestamptz NOT NULL,
  location text NOT NULL,
  max_attendees integer,
  registration_deadline timestamptz,
  created_by uuid REFERENCES profiles(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now()
);

-- Create event_registrations table
CREATE TABLE IF NOT EXISTS event_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id uuid REFERENCES events(id) ON DELETE CASCADE NOT NULL,
  member_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  status text DEFAULT 'registered' CHECK (status IN ('registered', 'attended', 'cancelled')),
  registered_at timestamptz DEFAULT now(),
  UNIQUE(event_id, member_id)
);

-- Create scholarships table
CREATE TABLE IF NOT EXISTS scholarships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  applicant_name text NOT NULL,
  applicant_email text NOT NULL,
  graduation_year integer NOT NULL,
  gpa decimal(3, 2) NOT NULL,
  essay text NOT NULL,
  scholarship_type text NOT NULL CHECK (scholarship_type IN ('legacy', 'achievement', 'community_impact')),
  amount decimal(10, 2),
  status text DEFAULT 'applied' CHECK (status IN ('applied', 'under_review', 'awarded', 'rejected')),
  reviewed_by uuid REFERENCES profiles(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now()
);

-- Create council_members table
CREATE TABLE IF NOT EXISTS council_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  decade_representation text NOT NULL,
  term_start_date date NOT NULL,
  term_end_date date NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  UNIQUE(member_id, decade_representation, term_start_date)
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_profiles_decade ON profiles(decade_group);
CREATE INDEX IF NOT EXISTS idx_profiles_tier ON profiles(member_tier);
CREATE INDEX IF NOT EXISTS idx_proposals_status ON proposals(status);
CREATE INDEX IF NOT EXISTS idx_proposals_category ON proposals(category);
CREATE INDEX IF NOT EXISTS idx_votes_proposal ON votes(proposal_id);
CREATE INDEX IF NOT EXISTS idx_treasury_status ON treasury_transactions(status);
CREATE INDEX IF NOT EXISTS idx_events_date ON events(event_date);
CREATE INDEX IF NOT EXISTS idx_scholarships_status ON scholarships(status);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE treasury_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE scholarships ENABLE ROW LEVEL SECURITY;
ALTER TABLE council_members ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Public profiles are viewable by authenticated users"
  ON profiles FOR SELECT
  TO authenticated
  USING (verification_status = 'verified');

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- RLS Policies for proposals
CREATE POLICY "Anyone can view proposals in voting or later stages"
  ON proposals FOR SELECT
  TO authenticated
  USING (status IN ('voting', 'passed', 'rejected', 'executed'));

CREATE POLICY "Users can view own draft proposals"
  ON proposals FOR SELECT
  TO authenticated
  USING (proposer_id = auth.uid());

CREATE POLICY "Verified members can create proposals"
  ON proposals FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.verification_status = 'verified'
    )
  );

CREATE POLICY "Proposers can update own draft proposals"
  ON proposals FOR UPDATE
  TO authenticated
  USING (proposer_id = auth.uid() AND status = 'draft')
  WITH CHECK (proposer_id = auth.uid() AND status = 'draft');

CREATE POLICY "Council members can update proposal status"
  ON proposals FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_council_member = true
    )
  );

-- RLS Policies for votes
CREATE POLICY "Anyone can view votes"
  ON votes FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Verified members can vote"
  ON votes FOR INSERT
  TO authenticated
  WITH CHECK (
    voter_id = auth.uid() AND
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.verification_status = 'verified'
    )
  );

-- RLS Policies for treasury_transactions
CREATE POLICY "Anyone can view executed treasury transactions"
  ON treasury_transactions FOR SELECT
  TO authenticated
  USING (status = 'executed');

CREATE POLICY "Council members can view all treasury transactions"
  ON treasury_transactions FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_council_member = true
    )
  );

CREATE POLICY "Council members can create treasury transactions"
  ON treasury_transactions FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_council_member = true
    )
  );

-- RLS Policies for events
CREATE POLICY "Anyone can view events"
  ON events FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Verified members can create events"
  ON events FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.verification_status = 'verified'
    )
  );

CREATE POLICY "Event creators can update own events"
  ON events FOR UPDATE
  TO authenticated
  USING (created_by = auth.uid())
  WITH CHECK (created_by = auth.uid());

-- RLS Policies for event_registrations
CREATE POLICY "Users can view own event registrations"
  ON event_registrations FOR SELECT
  TO authenticated
  USING (member_id = auth.uid());

CREATE POLICY "Event creators can view registrations for their events"
  ON event_registrations FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = event_registrations.event_id
      AND events.created_by = auth.uid()
    )
  );

CREATE POLICY "Verified members can register for events"
  ON event_registrations FOR INSERT
  TO authenticated
  WITH CHECK (
    member_id = auth.uid() AND
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.verification_status = 'verified'
    )
  );

CREATE POLICY "Users can cancel own registrations"
  ON event_registrations FOR UPDATE
  TO authenticated
  USING (member_id = auth.uid())
  WITH CHECK (member_id = auth.uid());

-- RLS Policies for scholarships
CREATE POLICY "Council members can view all scholarships"
  ON scholarships FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_council_member = true
    )
  );

CREATE POLICY "Anyone can submit scholarship applications"
  ON scholarships FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Council members can update scholarship status"
  ON scholarships FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_council_member = true
    )
  );

-- RLS Policies for council_members
CREATE POLICY "Anyone can view council members"
  ON council_members FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Council members can manage council roster"
  ON council_members FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.is_council_member = true
    )
  );

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_proposals_updated_at
  BEFORE UPDATE ON proposals
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
