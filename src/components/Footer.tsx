import { GraduationCap, Send, ExternalLink, Linkedin, Mail, MapPin, Shield, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900 text-gray-300 mt-auto border-t-4 border-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          <div className="col-span-1 md:col-span-5">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-blue-600 p-2 rounded-lg">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Hyde Park HS Alumni DAO</h3>
                <p className="text-sm text-blue-300 font-semibold">Indians • Thunderbirds</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Uniting six decades of Hyde Park alumni through transparent, blockchain-powered
              governance. From Chicago's South Side to the world.
            </p>
            <div className="flex items-start space-x-2 text-sm text-gray-400 mb-3">
              <MapPin className="h-4 w-4 mt-0.5 text-blue-400 flex-shrink-0" />
              <span>Hyde Park, Chicago, IL 60615</span>
            </div>
            <div className="flex items-start space-x-2 text-sm text-gray-400">
              <Mail className="h-4 w-4 mt-0.5 text-blue-400 flex-shrink-0" />
              <a href="mailto:alumni@hydeparkhs-dao.org" className="hover:text-blue-400 transition-colors">
                alumni@hydeparkhs-dao.org
              </a>
            </div>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h4 className="text-white font-bold mb-6 text-lg">Get Started</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/how-to-join" className="hover:text-blue-400 transition-colors flex items-center space-x-2">
                  <span>How to Join</span>
                </Link>
              </li>
              <li>
                <Link to="/how-to-use" className="hover:text-blue-400 transition-colors flex items-center space-x-2">
                  <span>How to Use</span>
                </Link>
              </li>
              <li>
                <Link to="/proposals" className="hover:text-blue-400 transition-colors flex items-center space-x-2">
                  <span>Proposals</span>
                </Link>
              </li>
              <li>
                <Link to="/treasury" className="hover:text-blue-400 transition-colors flex items-center space-x-2">
                  <span>Treasury</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h4 className="text-white font-bold mb-6 text-lg">Community</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/events" className="hover:text-blue-400 transition-colors flex items-center space-x-2">
                  <span>Events</span>
                </Link>
              </li>
              <li>
                <Link to="/scholarships" className="hover:text-blue-400 transition-colors flex items-center space-x-2">
                  <span>Scholarships</span>
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors flex items-center space-x-2">
                  <span>Member Directory</span>
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors flex items-center space-x-2">
                  <span>Contact Council</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-3">
            <h4 className="text-white font-bold mb-6 text-lg">Governance</h4>
            <ul className="space-y-3 text-sm mb-6">
              <li>
                <Link to="/constitution" className="hover:text-blue-400 transition-colors flex items-center space-x-2">
                  <FileText className="h-4 w-4" />
                  <span>Constitution</span>
                </Link>
              </li>
              <li>
                <Link to="/operating-bylaws" className="hover:text-blue-400 transition-colors flex items-center space-x-2">
                  <FileText className="h-4 w-4" />
                  <span>Operating Bylaws</span>
                </Link>
              </li>
              <li>
                <Link to="/security-privacy" className="hover:text-blue-400 transition-colors flex items-center space-x-2">
                  <Shield className="h-4 w-4" />
                  <span>Security & Privacy</span>
                </Link>
              </li>
            </ul>

            <h4 className="text-white font-semibold mb-4 text-sm">Connect With Us</h4>
            <div className="flex space-x-3">
              <a
                href="https://t.me/hp4life"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800 hover:bg-blue-600 rounded-lg transition-all hover:scale-110"
                aria-label="Telegram"
              >
                <Send className="h-5 w-5" />
              </a>
              <a
                href="https://hp4life.club"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800 hover:bg-purple-600 rounded-lg transition-all hover:scale-110 flex items-center space-x-1"
                aria-label="hp4life.com"
              >
                <ExternalLink className="h-4 w-4" />
                <span className="text-xs font-semibold">hp4life</span>
              </a>
              <a
                href="https://www.linkedin.com/groups/16015062/"
                className="p-3 bg-gray-800 hover:bg-blue-600 rounded-lg transition-all hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-400">
              <p>&copy; {new Date().getFullYear()} Hyde Park High School Alumni DAO. All rights reserved.</p>
              <p className="mt-1">
                <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
                {' • '}
                <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
                {' • '}
                <a href="#" className="hover:text-blue-400 transition-colors">Code of Conduct</a>
              </p>
            </div>
            <div className="text-sm text-gray-400 text-center md:text-right">
              <p className="italic text-blue-300 font-semibold mb-1">
                "Once an Indian, always an Indian."
              </p>
              <p className="italic text-blue-300 font-semibold">
                "Once a Thunderbird, always a Thunderbird."
              </p>
              <p className="mt-2 text-xs">
                Built on Ethereum • Powered by community
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
