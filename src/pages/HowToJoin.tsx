import { CheckCircle, Wallet, FileCheck, Shield, Users, ArrowRight } from 'lucide-react';
import { useAccount, useConnect } from 'wagmi';
import { useHasMinted, useGetSBTBalance } from '../hooks/useAlumniSBT';

export default function HowToJoin() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { data: hasMinted } = useHasMinted(address);
  const { data: sbtBalance } = useGetSBTBalance(address);
  
  const handleConnect = () => {
    const injectedConnector = connectors.find(c => c.id === 'injected');
    if (injectedConnector) {
      connect({ connector: injectedConnector });
    }
  };
  const steps = [
    {
      number: 1,
      title: 'Verify Your Alumni Status',
      description: 'Provide documentation showing you graduated from Hyde Park High School',
      icon: FileCheck,
      details: [
        'Graduation year and yearbook reference',
        'Student ID or diploma (optional)',
        'Two alumni references (speeds up verification)',
        'Government-issued ID for identity verification',
      ],
    },
    {
      number: 2,
      title: 'Install MetaMask Wallet',
      description: 'Set up a digital wallet to connect to the blockchain',
      icon: Wallet,
      details: [
        'Download MetaMask browser extension from metamask.io',
        'Create a new wallet or import existing one',
        'Securely store your seed phrase',
        'Connect to the local Hardhat network (Chain ID: 1337)',
      ],
    },
    {
      number: 3,
      title: 'Complete Verification',
      description: 'Submit your application and wait for council approval',
      icon: Shield,
      details: [
        'Fill out the online verification form',
        'Upload required documentation',
        'Verification typically takes 3-5 business days',
        'You\'ll receive email notification when approved',
      ],
    },
    {
      number: 4,
      title: 'Receive Your SBT Token',
      description: 'Get your non-transferable Soulbound Token',
      icon: CheckCircle,
      details: [
        'Once verified, your SBT is minted to your wallet',
        'Token cannot be sold, traded, or transferred',
        'Proves your membership and voting rights',
        'Weighted by member tier (General, Contributing, Council)',
      ],
    },
    {
      number: 5,
      title: 'Start Participating',
      description: 'Join the community and make your voice heard',
      icon: Users,
      details: [
        'Submit governance proposals',
        'Vote on community initiatives',
        'Register for alumni events',
        'Connect with fellow Indians and Thunderbirds',
      ],
    },
  ];

  const tiers = [
    {
      name: 'General Member',
      weight: '1 vote',
      requirements: 'Verified alumni',
      benefits: [
        'Access to all DAO platforms',
        'Submit proposals',
        'Vote on all matters',
        'Attend alumni events',
      ],
    },
    {
      name: 'Contributing Member',
      weight: '2 votes',
      requirements: '$100/year donation or 20 volunteer hours',
      benefits: [
        'All General Member benefits',
        'Increased voting weight',
        'Recognition in annual reports',
        'Special event access',
      ],
    },
    {
      name: 'Council Member',
      weight: '3 votes',
      requirements: 'Elected by decade cohort',
      benefits: [
        'All Contributing Member benefits',
        'Maximum voting weight',
        'Treasury signing authority',
        'Strategic governance role',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">How to Join the DAO</h1>
          <p className="text-xl text-blue-100">
            Follow these steps to become a verified member of the Hyde Park HS Alumni DAO
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="space-y-12">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <div className="bg-blue-900 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold">
                    {step.number}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <step.icon className="h-8 w-8 text-blue-600" />
                    <h2 className="text-2xl font-bold text-gray-900">{step.title}</h2>
                  </div>
                  <p className="text-lg text-gray-700 mb-4">{step.description}</p>
                  <ul className="space-y-2">
                    {step.details.map((detail, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Membership Tiers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tiers.map((tier, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl shadow-lg p-6 border-2 ${
                  index === 2 ? 'border-blue-600' : 'border-gray-200'
                }`}
              >
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                  <div className="inline-block px-4 py-2 bg-blue-100 text-blue-900 rounded-full font-semibold">
                    {tier.weight}
                  </div>
                </div>
                <p className="text-sm text-gray-600 text-center mb-6 font-medium">
                  {tier.requirements}
                </p>
                <ul className="space-y-3">
                  {tier.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-900 to-blue-700 rounded-2xl p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Connect your wallet to begin the verification process and join hundreds of alumni
            already participating in the DAO.
          </p>
          {isConnected ? (
            <div className="space-y-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <p className="text-sm text-blue-200 mb-2">Connected Wallet:</p>
                <p className="font-mono text-lg">{address?.slice(0, 6)}...{address?.slice(-4)}</p>
              </div>
              {hasMinted ? (
                <div className="bg-green-500/20 backdrop-blur-sm rounded-lg p-4">
                  <CheckCircle className="h-8 w-8 text-green-400 mx-auto mb-2" />
                  <p className="text-lg font-semibold text-green-100">You're already a verified member!</p>
                  <p className="text-sm text-green-200">SBT Balance: {sbtBalance?.toString() || '0'}</p>
                </div>
              ) : (
                <div className="bg-yellow-500/20 backdrop-blur-sm rounded-lg p-4">
                  <p className="text-lg font-semibold text-yellow-100">Wallet Connected</p>
                  <p className="text-sm text-yellow-200">Complete the verification process to receive your SBT</p>
                </div>
              )}
            </div>
          ) : (
            <button 
              onClick={handleConnect}
              className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-blue-900 hover:bg-blue-50 rounded-lg text-lg font-semibold transition-colors shadow-lg"
            >
              <Wallet className="h-5 w-5" />
              <span>Connect Wallet to Begin</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          )}
          <p className="mt-6 text-sm text-blue-200">
            Don't have MetaMask?{' '}
            <a
              href="https://metamask.io"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              Download it here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
