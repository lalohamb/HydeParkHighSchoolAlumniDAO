import { useState, useEffect } from 'react';
import { FileText, Plus, Filter, Clock, CheckCircle, XCircle, X } from 'lucide-react';
import { useAccount } from 'wagmi';
import { useVoteOnProposal, useGetVotingWeight, useGetNextProposalId, useCreateProposal } from '../hooks/useAlumniDAO';
import { useMintSBT, useHasMinted } from '../hooks/useAlumniSBT';
import { VoteType } from '../lib/contracts';

interface Proposal {
  id: number;
  title: string;
  description: string;
  yesVotes: number;
  noVotes: number;
  abstainVotes: number;
  startTime: Date;
  endTime: Date;
  executed: boolean;
  status: 'active' | 'ended' | 'executed';
}

export default function Proposals() {
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newProposalURI, setNewProposalURI] = useState('');
  const [proposalTitle, setProposalTitle] = useState('');
  const [proposalDescription, setProposalDescription] = useState('');
  const [fundingAmount, setFundingAmount] = useState('');
  const [recipientAddress, setRecipientAddress] = useState('');
  const [createError, setCreateError] = useState('');

  const { address, isConnected } = useAccount();
  const { data: nextProposalId } = useGetNextProposalId();
  const { vote, isPending: isVoting } = useVoteOnProposal();
  const { createProposal, isPending: isCreating, isConfirmed, error: createTxError } = useCreateProposal();
  const { data: votingWeight } = useGetVotingWeight(address);
  const { mint, isPending: isMinting } = useMintSBT();
  const { data: hasMinted } = useHasMinted(address);

  // Close modal after successful creation
  useEffect(() => {
    if (isConfirmed) {
      const timer = setTimeout(() => {
        setShowCreateModal(false);
        setNewProposalURI('');
        setProposalTitle('');
        setProposalDescription('');
        setFundingAmount('');
        setRecipientAddress('');
        setCreateError('');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isConfirmed]);

  useEffect(() => {
    // Mock data with different statuses
    const mockProposals: Proposal[] = [
      {
        id: 0,
        title: "School Library Technology Upgrade",
        description: "ipfs://proposal-001-school-library-upgrade",
        yesVotes: 9,
        noVotes: 0,
        abstainVotes: 0,
        startTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        endTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        executed: false,
        status: 'active'
      },
      {
        id: 1,
        title: "Alumni Scholarship Fund Initiative",
        description: "ipfs://proposal-002-scholarship-fund-initiation",
        yesVotes: 12,
        noVotes: 4,
        abstainVotes: 2,
        startTime: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        endTime: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        executed: false,
        status: 'ended'
      },
      {
        id: 2,
        title: "Community Mentorship Program",
        description: "ipfs://proposal-003-community-mentorship-program",
        yesVotes: 15,
        noVotes: 2,
        abstainVotes: 1,
        startTime: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
        endTime: new Date(Date.now() - 13 * 24 * 60 * 60 * 1000),
        executed: true,
        status: 'executed'
      },
      {
        id: 3,
        title: "Annual Alumni Reunion Planning",
        description: "ipfs://proposal-004-reunion-planning",
        yesVotes: 3,
        noVotes: 1,
        abstainVotes: 0,
        startTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        endTime: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
        executed: false,
        status: 'active'
      }
    ];
    
    setProposals(mockProposals);
    setLoading(false);
  }, []);

  const filteredProposals = proposals.filter(proposal => 
    filter === 'all' || proposal.status === filter
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Governance Proposals</h1>
            <p className="mt-2 text-lg text-gray-600">
              Submit, review, and vote on community initiatives
            </p>
            {nextProposalId && (
              <p className="text-sm text-blue-600">Total Proposals: {nextProposalId.toString()}</p>
            )}
            {isConnected && (
              <div className="text-sm text-gray-600 space-y-1">
                <p>SBT Status: {hasMinted ? '✅ Minted' : '❌ Not Minted'}</p>
                <p>Voting Weight: {votingWeight?.toString() || '0'}</p>
              </div>
            )}
          </div>
          {isConnected && (
            <div className="flex gap-3">
              {!hasMinted && (
                <button 
                  onClick={() => address && mint(address)}
                  disabled={isMinting}
                  className="mt-4 md:mt-0 px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors shadow-md disabled:opacity-50"
                >
                  {isMinting ? 'Minting...' : 'Mint SBT'}
                </button>
              )}
              <button 
                onClick={() => setShowCreateModal(true)}
                className="mt-4 md:mt-0 inline-flex items-center space-x-2 px-6 py-3 bg-blue-900 hover:bg-blue-800 text-white rounded-lg font-semibold transition-colors shadow-md"
              >
                <Plus className="h-5 w-5" />
                <span>Create Proposal</span>
              </button>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="h-5 w-5 text-gray-500" />
            <span className="font-semibold text-gray-700">Filter by Status:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {['all', 'active', 'ended', 'executed'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === status
                    ? 'bg-blue-900 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-900 border-t-transparent"></div>
            <p className="mt-4 text-gray-600">Loading proposals...</p>
          </div>
        ) : filteredProposals.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No proposals found</h3>
            <p className="text-gray-600">
              {filter === 'all'
                ? 'No proposals found. Create the first one!'
                : `No proposals with status "${filter}"`}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProposals.map((proposal) => (
              <div
                key={proposal.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{proposal.title}</h3>
                      <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold ${
                        proposal.status === 'active' ? 'bg-blue-100 text-blue-800' :
                        proposal.status === 'ended' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-purple-100 text-purple-800'
                      }`}>
                        {proposal.status === 'active' ? <Clock className="h-4 w-4" /> :
                         proposal.status === 'ended' ? <XCircle className="h-4 w-4" /> :
                         <CheckCircle className="h-4 w-4" />}
                        <span>{proposal.status.toUpperCase()}</span>
                      </span>
                    </div>
                    <p className="text-gray-600 mb-3">{proposal.description}</p>
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <span className="text-gray-500">
                        Start: {proposal.startTime.toLocaleDateString()}
                      </span>
                      <span className="text-gray-500">
                        End: {proposal.endTime.toLocaleDateString()}
                      </span>
                      <span className="text-gray-600">
                        Yes: <span className="font-semibold text-green-600">{proposal.yesVotes}</span>
                      </span>
                      <span className="text-gray-600">
                        No: <span className="font-semibold text-red-600">{proposal.noVotes}</span>
                      </span>
                      <span className="text-gray-600">
                        Abstain: <span className="font-semibold text-gray-600">{proposal.abstainVotes}</span>
                      </span>
                    </div>
                  </div>
                </div>
                {proposal.status === 'active' && isConnected && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    {votingWeight && votingWeight > 0n ? (
                      <>
                        <div className="mb-3 text-sm text-gray-600">
                          Your voting weight: <span className="font-semibold">{votingWeight.toString()}</span>
                        </div>
                        <div className="flex space-x-3">
                          <button
                            onClick={() => vote(BigInt(proposal.id), VoteType.Yes)}
                            disabled={isVoting}
                            className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors disabled:opacity-50"
                          >
                            {isVoting ? 'Voting...' : 'Vote Yes'}
                          </button>
                          <button
                            onClick={() => vote(BigInt(proposal.id), VoteType.No)}
                            disabled={isVoting}
                            className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-colors disabled:opacity-50"
                          >
                            {isVoting ? 'Voting...' : 'Vote No'}
                          </button>
                          <button
                            onClick={() => vote(BigInt(proposal.id), VoteType.Abstain)}
                            disabled={isVoting}
                            className="flex-1 px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-700 rounded-lg font-semibold transition-colors disabled:opacity-50"
                          >
                            {isVoting ? 'Voting...' : 'Abstain'}
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="text-center text-sm text-gray-600 py-2">
                        You need an Alumni SBT to vote on proposals
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Create Proposal Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Create New Proposal</h2>
                  <button
                    onClick={() => setShowCreateModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <form onSubmit={async (e) => {
                  e.preventDefault();
                  setCreateError('');
                  
                  // Check if user has Alumni SBT
                  if (!votingWeight || votingWeight === 0n) {
                    setCreateError('You need an Alumni SBT to create proposals');
                    return;
                  }
                  
                  // Validate required fields
                  if (!proposalTitle.trim()) {
                    setCreateError('Title is required');
                    return;
                  }
                  if (!proposalDescription.trim()) {
                    setCreateError('Description is required');
                    return;
                  }
                  
                  // Validate funding fields
                  if (fundingAmount && parseFloat(fundingAmount) > 0 && !recipientAddress.trim()) {
                    setCreateError('Recipient address required when funding is requested');
                    return;
                  }
                  
                  // Use URI if provided, otherwise create structured data URI
                  let uri = newProposalURI;
                  if (!uri) {
                    const proposalData = {
                      title: proposalTitle.trim(),
                      description: proposalDescription.trim(),
                      fundingAmount: fundingAmount ? parseFloat(fundingAmount) : 0,
                      recipientAddress: recipientAddress.trim(),
                      timestamp: Date.now(),
                      version: '1.0'
                    };
                    uri = `data:application/json,${encodeURIComponent(JSON.stringify(proposalData))}`;
                  } else if (!uri.startsWith('ipfs://') && !uri.startsWith('data:')) {
                    setCreateError('URI must start with ipfs:// or data:');
                    return;
                  }
                  
                  createProposal(uri);
                }} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={proposalTitle}
                      onChange={(e) => setProposalTitle(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter proposal title"
                      disabled={isCreating}
                      maxLength={100}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description *
                    </label>
                    <textarea
                      required
                      value={proposalDescription}
                      onChange={(e) => setProposalDescription(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Describe your proposal in detail"
                      disabled={isCreating}
                      rows={4}
                      maxLength={1000}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Funding Amount (ETH)
                    </label>
                    <input
                      type="number"
                      step="0.001"
                      value={fundingAmount}
                      onChange={(e) => setFundingAmount(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="0.0 (leave empty if no funding needed)"
                      disabled={isCreating}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Recipient Address (if funding required)
                    </label>
                    <input
                      type="text"
                      value={recipientAddress}
                      onChange={(e) => setRecipientAddress(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="0x... (required if funding > 0)"
                      disabled={isCreating}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Custom URI (Optional)
                    </label>
                    <input
                      type="text"
                      value={newProposalURI}
                      onChange={(e) => setNewProposalURI(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="ipfs://... (leave empty to auto-generate)"
                      disabled={isCreating}
                    />
                    <p className="mt-1 text-xs text-gray-500">Leave empty to auto-generate from title and description</p>
                    
                    {createError && (
                      <p className="mt-2 text-sm text-red-600">{createError}</p>
                    )}
                    {createTxError && (
                      <p className="mt-2 text-sm text-red-600">Transaction failed: {createTxError.message}</p>
                    )}
                    {isConfirmed && (
                      <p className="mt-2 text-sm text-green-600">Proposal created successfully!</p>
                    )}
                  </div>

                  <div className="flex space-x-4 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setShowCreateModal(false);
                        setNewProposalURI('');
                        setProposalTitle('');
                        setProposalDescription('');
                        setFundingAmount('');
                        setRecipientAddress('');
                        setCreateError('');
                      }}
                      disabled={isCreating}
                      className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold transition-colors disabled:opacity-50"
                    >
                      {isConfirmed ? 'Close' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      disabled={isCreating || isConfirmed}
                      className="flex-1 px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-lg font-semibold transition-colors disabled:opacity-50"
                    >
                      {isCreating ? 'Creating...' : isConfirmed ? 'Created!' : 'Create Proposal'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}