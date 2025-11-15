import {
  Vote,
  FileText,
  DollarSign,
  Calendar,
  Shield,
  TrendingUp,
  AlertCircle,
} from 'lucide-react';

export default function HowToUse() {
  const sections = [
    {
      title: 'Viewing and Creating Proposals',
      icon: FileText,
      color: 'bg-blue-600',
      steps: [
        'Navigate to the Proposals page from the main menu',
        'Browse active, past, and draft proposals',
        'Click "Create Proposal" to submit a new initiative',
        'Fill in title, description, category, and budget requirements',
        'Your proposal starts in "Draft" status for 5 days of community feedback',
        'Council reviews and moves approved proposals to voting',
      ],
      tips: [
        'Align your proposal with one of the four mission pillars',
        'Include clear success metrics and timeline',
        'Budget proposals over $10,000 require community vote',
      ],
    },
    {
      title: 'Voting on Proposals',
      icon: Vote,
      color: 'bg-blue-700',
      steps: [
        'View proposals in "Voting" status with active voting periods',
        'Read the full proposal description and budget details',
        'Cast your vote: Yes, No, or Abstain',
        'Your vote is weighted by your member tier (1x, 2x, or 3x)',
        'Votes are final and recorded on-chain',
        'Voting period lasts 7 days from start time',
      ],
      tips: [
        '20% quorum required for standard proposals',
        '60% yes votes needed to pass (75% for supermajority items)',
        'You can only vote once per proposal',
      ],
    },
    {
      title: 'Monitoring the Treasury',
      icon: DollarSign,
      color: 'bg-blue-800',
      steps: [
        'Visit the Treasury page to view current balance',
        'See all executed transactions with full transparency',
        'Track spending by category (scholarships, events, etc.)',
        'View pending transactions awaiting council signatures',
        'Check quarterly financial reports',
      ],
      tips: [
        'Treasury requires 3-of-7 council signatures for transactions',
        'Daily spending limit of 5,000 ETH for security',
        'All transactions are publicly verifiable on-chain',
      ],
    },
    {
      title: 'Attending Events',
      icon: Calendar,
      color: 'bg-blue-900',
      steps: [
        'Browse upcoming events on the Events page',
        'Filter by event type (reunions, mentorship, career talks)',
        'Click "Register" to sign up for an event',
        'Receive confirmation email with event details',
        'Add event to your personal calendar',
        'Check in at the event and connect with fellow alumni',
      ],
      tips: [
        'Decade reunions happen every 5 years',
        'All-alumni gatherings every 3 years',
        'Virtual events accessible from anywhere',
      ],
    },
    {
      title: 'Council Participation',
      icon: Shield,
      color: 'bg-blue-950',
      steps: [
        'Council members elected annually by decade cohort',
        '2-year terms with re-election eligibility',
        'Attend monthly council meetings (first Tuesday, 7 PM ET)',
        'Review proposals for mission alignment',
        'Sign treasury transactions via multi-sig wallet',
        'Represent your decade\'s interests in governance',
      ],
      tips: [
        'Council decisions require simple majority (4 of 7)',
        'Emergency actions require 5 of 7 council approval',
        'Removal requires 75% supermajority vote',
      ],
    },
  ];

  const proposalCategories = [
    {
      name: 'Financial',
      description: 'Treasury expenditures and budget allocations',
      examples: ['Scholarship fund allocation', 'Event budgets', 'Technology infrastructure'],
    },
    {
      name: 'Programmatic',
      description: 'New initiatives, events, and programs',
      examples: ['New mentorship program', 'Career fair', 'Alumni networking events'],
    },
    {
      name: 'Governance',
      description: 'Constitution amendments and rule changes',
      examples: ['Voting threshold changes', 'Council structure updates', 'Policy revisions'],
    },
    {
      name: 'Administrative',
      description: 'Operational procedures and tool changes',
      examples: ['Platform upgrades', 'Process improvements', 'Documentation updates'],
    },
  ];

  const votingWeights = [
    { tier: 'General Member', weight: '1x', description: 'All verified alumni' },
    { tier: 'Contributing Member', weight: '2x', description: '$100/year or 20 volunteer hours' },
    { tier: 'Council Member', weight: '3x', description: 'Elected decade representatives' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">How to Use the DAO Platform</h1>
          <p className="text-xl text-blue-100">
            A comprehensive guide to participating in governance and community activities
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="space-y-12">
          {sections.map((section, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className={`${section.color} p-3 rounded-lg`}>
                  <section.icon className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">{section.title}</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Steps</h3>
                  <ol className="space-y-3">
                    {section.steps.map((step, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-900 rounded-full flex items-center justify-center text-sm font-semibold">
                          {idx + 1}
                        </span>
                        <span className="text-gray-700">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Tips & Notes</h3>
                  <div className="space-y-3">
                    {section.tips.map((tip, idx) => (
                      <div key={idx} className="flex items-start space-x-3 bg-blue-50 p-3 rounded-lg">
                        <TrendingUp className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Proposal Categories</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {proposalCategories.map((category, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-gray-700">Examples:</p>
                  <ul className="space-y-1">
                    {category.examples.map((example, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Understanding Voting Weights</h2>
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-blue-900 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Member Tier</th>
                  <th className="px-6 py-4 text-center">Voting Weight</th>
                  <th className="px-6 py-4 text-left">Requirements</th>
                </tr>
              </thead>
              <tbody>
                {votingWeights.map((item, index) => (
                  <tr key={index} className="border-b border-gray-200 last:border-b-0">
                    <td className="px-6 py-4 font-semibold text-gray-900">{item.tier}</td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-block px-4 py-1 bg-blue-100 text-blue-900 rounded-full font-bold">
                        {item.weight}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{item.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-16 bg-blue-50 border-l-4 border-blue-600 rounded-lg p-6">
          <div className="flex items-start space-x-4">
            <AlertCircle className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Important Reminders</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>Always keep your wallet secure and never share your seed phrase</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>Your Soulbound Token cannot be transferred or sold</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>Votes are final and cannot be changed once cast</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>All governance actions are transparent and recorded on-chain</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>Respect the Code of Conduct in all community interactions</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <a
            href="/proposals"
            className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl p-6 hover:shadow-xl transition-shadow group"
          >
            <FileText className="h-10 w-10 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-bold mb-2">Browse Proposals</h3>
            <p className="text-blue-100">View and vote on active proposals</p>
          </a>

          <a
            href="/treasury"
            className="bg-gradient-to-br from-blue-700 to-blue-800 text-white rounded-xl p-6 hover:shadow-xl transition-shadow group"
          >
            <DollarSign className="h-10 w-10 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-bold mb-2">View Treasury</h3>
            <p className="text-blue-100">Monitor community funds and spending</p>
          </a>

          <a
            href="/events"
            className="bg-gradient-to-br from-blue-800 to-blue-900 text-white rounded-xl p-6 hover:shadow-xl transition-shadow group"
          >
            <Calendar className="h-10 w-10 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-bold mb-2">Upcoming Events</h3>
            <p className="text-blue-100">Register for reunions and programs</p>
          </a>
        </div>
      </div>
    </div>
  );
}
