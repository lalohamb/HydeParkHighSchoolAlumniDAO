import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Shield } from 'lucide-react';
import { useAccount, useBalance } from 'wagmi';
import { useIsSigner, useGetRequiredApprovals } from '../hooks/useTreasuryMultiSig';
import { TREASURY_MULTISIG_ADDRESS } from '../lib/contracts';


interface Transaction {
  id: string;
  type: 'withdrawal' | 'deposit';
  amount: string;
  category: string;
  description: string;
  date: string;
  status: string;
}

export default function Treasury() {
  const { address, isConnected } = useAccount();
  const { data: isSigner } = useIsSigner(address);
  const { data: requiredApprovals } = useGetRequiredApprovals();
  const { data: treasuryBalance } = useBalance({
    address: TREASURY_MULTISIG_ADDRESS,
  });
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    // Mock transaction data
    const mockTransactions: Transaction[] = [
      {
        id: '1',
        type: 'deposit',
        amount: '3.0',
        category: 'Initial Funding',
        description: 'Treasury seed funding from deployment',
        date: new Date().toLocaleDateString(),
        status: 'Completed'
      },
      {
        id: '2',
        type: 'withdrawal',
        amount: '0.5',
        category: 'Operations',
        description: 'Website hosting and maintenance',
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        status: 'Completed'
      },
      {
        id: '3',
        type: 'deposit',
        amount: '1.2',
        category: 'Donations',
        description: 'Alumni donation for scholarship fund',
        date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        status: 'Completed'
      },
      {
        id: '4',
        type: 'withdrawal',
        amount: '2.0',
        category: 'Scholarships',
        description: 'Student scholarship disbursement',
        date: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        status: 'Completed'
      }
    ];
    
    setTransactions(mockTransactions);
    setLoading(false);
  }, []);

  const formatBalance = (value: bigint | undefined) => {
    if (!value) return '0';
    return (Number(value) / 1e18).toFixed(4);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Treasury Dashboard</h1>
          {isConnected && isSigner && (
            <div className="flex items-center space-x-2 px-4 py-2 bg-blue-100 text-blue-900 rounded-lg">
              <Shield className="h-5 w-5" />
              <span className="font-semibold">MultiSig Signer</span>
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="col-span-2 bg-gradient-to-br from-blue-900 to-blue-700 rounded-xl p-8 text-white">
            <p className="text-blue-200 mb-2">Current Balance</p>
            <div className="text-5xl font-bold mb-4">
              {treasuryBalance ? formatBalance(treasuryBalance.value) : '0'} ETH
            </div>
            {TREASURY_MULTISIG_ADDRESS && (
              <p className="text-blue-100 text-sm mt-4 font-mono break-all">
                {TREASURY_MULTISIG_ADDRESS}
              </p>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-4">MultiSig Info</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Required Approvals</p>
                <p className="text-2xl font-bold text-blue-900">
                  {requiredApprovals?.toString() || 'N/A'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Your Status</p>
                <p className="text-lg font-semibold">
                  {isConnected ? (isSigner ? '✓ Signer' : '✗ Not Signer') : 'Connect Wallet'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Transactions</h2>
          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-900 border-t-transparent"></div>
              <p className="mt-2 text-gray-600">Loading transactions...</p>
            </div>
          ) : transactions.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No transactions found
            </div>
          ) : (
            <div className="space-y-4">
              {transactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-lg ${tx.type === 'deposit' ? 'bg-green-100' : 'bg-red-100'}`}>
                    {tx.type === 'deposit' ? <TrendingUp className="h-6 w-6 text-green-600" /> : <TrendingDown className="h-6 w-6 text-red-600" />}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{tx.description}</p>
                    <p className="text-sm text-gray-500">{tx.category} • {tx.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-bold ${tx.type === 'deposit' ? 'text-green-600' : 'text-red-600'}`}>
                    {tx.type === 'deposit' ? '+' : '-'}{tx.amount} ETH
                  </p>
                  <p className="text-xs text-gray-500">{tx.status}</p>
                </div>
              </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
