import { Link, useLocation } from 'react-router-dom';
import { GraduationCap, Menu, X, Wallet } from 'lucide-react';
import { useState } from 'react';
import { useAccount, useConnect, useDisconnect } from 'wagmi';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  const isActive = (path: string) => location.pathname === path;

  const navigation = [
    { name: 'Home', path: '/' },
    { name: 'Proposals', path: '/proposals' },
    { name: 'Treasury', path: '/treasury' },
    { name: 'Events', path: '/events' },
    { name: 'Scholarships', path: '/scholarships' },
  ];

  const handleConnect = () => {
    const injectedConnector = connectors.find(c => c.id === 'injected');
    if (injectedConnector) {
      connect({ connector: injectedConnector });
    }
  };

  return (
    <header className="bg-gradient-to-r from-blue-950 via-blue-900 to-blue-800 text-white shadow-2xl sticky top-0 z-50 border-b-2 border-blue-600">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-white/10 backdrop-blur-sm p-2 rounded-lg group-hover:bg-white/20 transition-all">
              <GraduationCap className="h-8 w-8 group-hover:scale-110 transition-transform" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight group-hover:text-blue-200 transition-colors">
                Hyde Park HS Alumni DAO
              </h1>
              <p className="text-xs text-blue-300 font-semibold">Indians • Thunderbirds • Est. 1970</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(item.path)
                    ? 'bg-blue-800 text-white'
                    : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {isConnected ? (
              <div className="flex items-center space-x-2">
                <div className="px-3 py-1.5 bg-blue-800 rounded-lg text-sm">
                  {address?.slice(0, 6)}...{address?.slice(-4)}
                </div>
                <button
                  onClick={() => disconnect()}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-medium transition-colors"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <button
                onClick={handleConnect}
                className="flex items-center space-x-2 px-4 py-2 bg-white text-blue-900 hover:bg-blue-50 rounded-lg text-sm font-medium transition-colors"
              >
                <Wallet className="h-4 w-4" />
                <span>Connect Wallet</span>
              </button>
            )}
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-blue-100 hover:bg-blue-800"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive(item.path)
                    ? 'bg-blue-800 text-white'
                    : 'text-blue-100 hover:bg-blue-800 hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-blue-600">
              {isConnected ? (
                <div className="space-y-2">
                  <div className="px-3 py-2 bg-blue-800 rounded-lg text-sm">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </div>
                  <button
                    onClick={() => disconnect()}
                    className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-medium"
                  >
                    Disconnect
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleConnect}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-white text-blue-900 hover:bg-blue-50 rounded-lg text-sm font-medium"
                >
                  <Wallet className="h-4 w-4" />
                  <span>Connect Wallet</span>
                </button>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
