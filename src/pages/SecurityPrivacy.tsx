import { Shield, Download, ArrowLeft, Lock, Eye, Database, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SecurityPrivacy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <Link 
            to="/" 
            className="inline-flex items-center text-purple-600 hover:text-purple-800 mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-purple-600 p-3 rounded-lg">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Security & Privacy Policy</h1>
                <p className="text-gray-600">Protecting your data and ensuring transparency</p>
              </div>
            </div>
            
            <button className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
              <Download className="h-4 w-4" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        {/* Key Highlights */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow-md text-center">
            <Lock className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <h3 className="font-semibold text-gray-800">Encrypted</h3>
            <p className="text-sm text-gray-600">AES-256 encryption for all data</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md text-center">
            <Eye className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <h3 className="font-semibold text-gray-800">Transparent</h3>
            <p className="text-sm text-gray-600">Open governance on blockchain</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md text-center">
            <Database className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <h3 className="font-semibold text-gray-800">Controlled</h3>
            <p className="text-sm text-gray-600">You control your data</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md text-center">
            <Globe className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <h3 className="font-semibold text-gray-800">Compliant</h3>
            <p className="text-sm text-gray-600">GDPR & CCPA compliant</p>
          </div>
        </div>

        {/* Document Content */}
        <div className="bg-white rounded-xl shadow-lg p-8 prose prose-lg max-w-none">
          <div className="text-center mb-8 border-b pb-6">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              HYDE PARK HIGH SCHOOL ALUMNI DAO
            </h1>
            <h2 className="text-2xl font-semibold text-purple-700 mb-2">SECURITY & PRIVACY POLICY</h2>
            <p className="text-gray-600">
              <strong>Effective Date:</strong> [Date] • <strong>Last Updated:</strong> [Date]
            </p>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-purple-800 mb-4">1. INTRODUCTION</h2>
              <p className="text-gray-700 leading-relaxed">
                The Hyde Park High School Alumni DAO is committed to protecting the privacy and security of our 
                members' personal information. This policy outlines how we collect, use, store, and protect your 
                data in accordance with applicable privacy laws and blockchain best practices.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-purple-800 mb-4">2. INFORMATION WE COLLECT</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.1 Personal Information</h3>
              <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li><strong>Identity Verification:</strong> Full name, graduation year, student ID references</li>
                  <li><strong>Contact Information:</strong> Email address, phone number (optional), mailing address (optional)</li>
                  <li><strong>Professional Information:</strong> Career details, company information (optional, for directory)</li>
                  <li><strong>Academic Records:</strong> Graduation verification documents</li>
                  <li><strong>Financial Information:</strong> Donation history, membership tier status</li>
                </ul>
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.2 Technical Information</h3>
              <div className="bg-green-50 p-4 rounded-lg mb-4">
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li><strong>Wallet Addresses:</strong> Ethereum addresses for token distribution and voting</li>
                  <li><strong>Transaction Data:</strong> On-chain voting records, proposal submissions, treasury interactions</li>
                  <li><strong>Platform Usage:</strong> Login times, feature usage, engagement metrics</li>
                  <li><strong>Device Information:</strong> IP addresses, browser type, device identifiers (for security)</li>
                </ul>
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.3 Voluntary Information</h3>
              <div className="bg-yellow-50 p-4 rounded-lg mb-4">
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li><strong>Profile Data:</strong> Photos, biographical information, achievements</li>
                  <li><strong>Communication:</strong> Messages, forum posts, event RSVPs</li>
                  <li><strong>Preferences:</strong> Communication settings, privacy preferences, notification choices</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-purple-800 mb-4">3. HOW WE USE YOUR INFORMATION</h2>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-purple-800 mb-3">Primary Uses</h3>
                  <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                    <li>Identity verification and fraud prevention</li>
                    <li>Enabling governance participation</li>
                    <li>Facilitating community connections</li>
                    <li>Event management and coordination</li>
                    <li>Scholarship administration</li>
                  </ul>
                </div>
                <div className="bg-indigo-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-indigo-800 mb-3">Communication</h3>
                  <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                    <li>DAO governance updates</li>
                    <li>Community news and achievements</li>
                    <li>Technical notices and alerts</li>
                    <li>Event announcements</li>
                    <li>Newsletter content</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-purple-800 mb-4">5. DATA SECURITY MEASURES</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mb-3">5.1 Technical Safeguards</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-red-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-red-800 mb-2">Encryption</h4>
                  <p className="text-sm text-gray-700">All data encrypted in transit (TLS 1.3) and at rest (AES-256)</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-orange-800 mb-2">Access Controls</h4>
                  <p className="text-sm text-gray-700">Role-based access with multi-factor authentication</p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-yellow-800 mb-2">Network Security</h4>
                  <p className="text-sm text-gray-700">Firewalls, intrusion detection, and monitoring systems</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">Regular Audits</h4>
                  <p className="text-sm text-gray-700">Quarterly security assessments and penetration testing</p>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">5.2 Smart Contract Security</h3>
              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li><strong>Audited Contracts:</strong> All smart contracts professionally audited before deployment</li>
                  <li><strong>Multi-Signature Wallets:</strong> Treasury protected by 3-of-7 multi-sig requirements</li>
                  <li><strong>Upgrade Safeguards:</strong> Timelock delays and community approval for contract changes</li>
                  <li><strong>Bug Bounty Program:</strong> Rewards for responsible vulnerability disclosure</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-purple-800 mb-4">6. BLOCKCHAIN AND DECENTRALIZATION</h2>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">On-Chain Data</h3>
                  <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                    <li><strong>Public Nature:</strong> Blockchain transactions are permanently public</li>
                    <li><strong>Pseudonymous:</strong> Linked to wallet addresses, not directly to personal identity</li>
                    <li><strong>Immutable:</strong> Cannot be deleted or modified once recorded</li>
                    <li><strong>Transparent:</strong> All governance actions visible on blockchain explorers</li>
                  </ul>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-purple-800 mb-3">Off-Chain Data</h3>
                  <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                    <li><strong>Private Storage:</strong> Personal information stored in secure, private databases</li>
                    <li><strong>Access Controls:</strong> Strict permissions and audit trails</li>
                    <li><strong>Right to Deletion:</strong> Can be removed upon request (subject to legal requirements)</li>
                    <li><strong>Encryption:</strong> Multiple layers of encryption protection</li>
                  </ul>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">Decentralization Benefits</h3>
              <div className="bg-indigo-50 p-4 rounded-lg mb-6">
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li><strong>No Single Point of Failure:</strong> Distributed governance reduces centralized risks</li>
                  <li><strong>Community Control:</strong> Members control their own data and participation</li>
                  <li><strong>Transparency:</strong> Open governance processes and financial operations</li>
                  <li><strong>Censorship Resistance:</strong> Decentralized infrastructure protects against shutdowns</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-purple-800 mb-4">7. YOUR PRIVACY RIGHTS</h2>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-green-800 mb-3">Access and Control</h3>
                  <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                    <li>Request copies of all personal information we hold</li>
                    <li>Update or correct inaccurate information</li>
                    <li>Request deletion of personal data</li>
                    <li>Export your data in machine-readable formats</li>
                  </ul>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-blue-800 mb-3">Communication Preferences</h3>
                  <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                    <li>Unsubscribe from non-essential communications</li>
                    <li>Choose how often you receive updates</li>
                    <li>Select preferred communication methods</li>
                    <li>Control directory visibility</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-purple-800 mb-4">10. INCIDENT RESPONSE</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Security Breach Protocol</h3>
              <div className="bg-red-50 p-4 rounded-lg mb-6">
                <ol className="list-decimal list-inside text-gray-700 space-y-2">
                  <li><strong>Immediate Assessment:</strong> Evaluate scope and impact within 1 hour</li>
                  <li><strong>Containment:</strong> Stop ongoing breach and secure systems</li>
                  <li><strong>Member Notification:</strong> Alert affected members within 72 hours</li>
                  <li><strong>Regulatory Reporting:</strong> Notify authorities as required by law</li>
                  <li><strong>Remediation:</strong> Implement fixes and prevent future incidents</li>
                  <li><strong>Post-Incident Review:</strong> Analyze and improve security measures</li>
                </ol>
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">Member Responsibilities</h3>
              <div className="bg-yellow-50 p-4 rounded-lg mb-6">
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li><strong>Report Suspicious Activity:</strong> Immediately report potential security issues</li>
                  <li><strong>Secure Your Accounts:</strong> Use strong passwords and enable 2FA</li>
                  <li><strong>Keep Information Updated:</strong> Maintain current contact information</li>
                  <li><strong>Follow Security Guidelines:</strong> Adhere to platform security recommendations</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-purple-800 mb-4">14. CONTACT INFORMATION</h2>
              
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="bg-purple-50 p-4 rounded-lg text-center">
                  <Shield className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-purple-800 mb-2">Privacy Officer</h3>
                  <p className="text-sm text-gray-700 mb-2">privacy@hphs-alumni-dao.org</p>
                  <p className="text-xs text-gray-600">48-hour response time</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <Database className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-blue-800 mb-2">Data Requests</h3>
                  <p className="text-sm text-gray-700 mb-2">data-requests@hphs-alumni-dao.org</p>
                  <p className="text-xs text-gray-600">30-day processing time</p>
                </div>
                <div className="bg-red-50 p-4 rounded-lg text-center">
                  <Lock className="h-8 w-8 text-red-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-red-800 mb-2">Security Issues</h3>
                  <p className="text-sm text-gray-700 mb-2">security@hphs-alumni-dao.org</p>
                  <p className="text-xs text-gray-600">24/7 monitoring</p>
                </div>
              </div>
            </section>

            {/* Summary */}
            <div className="bg-purple-50 p-6 rounded-lg text-center">
              <h3 className="text-xl font-bold text-purple-800 mb-4">Our Commitment to You</h3>
              <p className="text-gray-700 mb-4">
                The Hyde Park High School Alumni DAO is committed to maintaining the highest standards of privacy 
                and security while fostering a vibrant, connected alumni community. This policy reflects our 
                dedication to protecting your personal information while enabling meaningful participation in our 
                decentralized organization.
              </p>
              <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600 mb-4">
                <div>
                  <h4 className="font-semibold mb-2">Privacy Protection</h4>
                  <ul className="space-y-1">
                    <li>• Data minimization</li>
                    <li>• Encryption at rest & transit</li>
                    <li>• Access controls</li>
                    <li>• Regular audits</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Your Rights</h4>
                  <ul className="space-y-1">
                    <li>• Data access & portability</li>
                    <li>• Correction & deletion</li>
                    <li>• Communication preferences</li>
                    <li>• Governance participation</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Compliance</h4>
                  <ul className="space-y-1">
                    <li>• GDPR compliant</li>
                    <li>• CCPA compliant</li>
                    <li>• Regular policy updates</li>
                    <li>• Transparent processes</li>
                  </ul>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                For questions about this policy or our privacy practices, please contact our Privacy Officer at 
                <a href="mailto:privacy@hphs-alumni-dao.org" className="text-purple-600 hover:text-purple-800"> privacy@hphs-alumni-dao.org</a>
              </p>
              <button className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                Download Complete Policy
              </button>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-8 flex justify-between">
          <Link 
            to="/constitution" 
            className="flex items-center text-purple-600 hover:text-purple-800 transition-colors"
          >
            <Shield className="h-4 w-4 mr-2" />
            View Constitution
          </Link>
          <Link 
            to="/operating-bylaws" 
            className="flex items-center text-purple-600 hover:text-purple-800 transition-colors"
          >
            View Operating Bylaws
            <Shield className="h-4 w-4 ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}