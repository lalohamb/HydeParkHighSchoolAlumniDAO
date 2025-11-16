import { FileText, Download, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Constitution() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <Link 
            to="/" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-blue-600 p-3 rounded-lg">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">DAO Constitution</h1>
                <p className="text-gray-600">Hyde Park High School Alumni DAO Governing Document</p>
              </div>
            </div>
            
            <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              <Download className="h-4 w-4" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        {/* Document Content */}
        <div className="bg-white rounded-xl shadow-lg p-8 prose prose-lg max-w-none">
          <div className="text-center mb-8 border-b pb-6">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              HYDE PARK HIGH SCHOOL ALUMNI DAO CONSTITUTION
            </h1>
            <p className="text-gray-600">
              <strong>Adopted:</strong> [Adoption Date] • <strong>Effective:</strong> [Effective Date]
            </p>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-blue-800 mb-4">PREAMBLE</h2>
              <p className="text-gray-700 leading-relaxed">
                We, the alumni of Hyde Park High School, united by our shared history as Indians and Thunderbirds, 
                do hereby establish this Constitution to create a decentralized, transparent, and inclusive governance 
                framework. This organization exists to strengthen our alumni network, preserve our legacy, empower 
                current students, and ensure our community thrives for generations to come.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-800 mb-4">ARTICLE I: NAME AND PURPOSE</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Section 1.1 - Name</h3>
              <p className="text-gray-700 mb-4">
                This organization shall be known as the <strong>Hyde Park High School Alumni DAO</strong> (hereinafter "the DAO").
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">Section 1.2 - Mission</h3>
              <p className="text-gray-700 mb-2">The mission of the DAO is to:</p>
              <ol className="list-decimal list-inside text-gray-700 space-y-2 ml-4">
                <li><strong>Community Engagement</strong> - Foster connections through reunions, mentoring, local meetups, and volunteer programs</li>
                <li><strong>Legacy Preservation</strong> - Support scholarship funds, historical archiving, and cultural preservation</li>
                <li><strong>Youth Empowerment</strong> - Provide programs for current students including career talks, internships, and alumni support</li>
                <li><strong>Digital Transformation</strong> - Maintain modern alumni platforms, tokenized membership, and digital governance tools</li>
              </ol>

              <h3 className="text-xl font-semibold text-gray-800 mb-3 mt-6">Section 1.3 - Values</h3>
              <p className="text-gray-700 mb-2">The DAO operates on principles of:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                <li><strong>Transparency</strong> - All governance actions and treasury operations are publicly visible</li>
                <li><strong>Inclusivity</strong> - All verified alumni have voice and vote</li>
                <li><strong>Equity</strong> - Fair representation across all graduation decades</li>
                <li><strong>Sustainability</strong> - Long-term thinking in all initiatives</li>
                <li><strong>Pride</strong> - Honoring the Indians and Thunderbirds legacy</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-800 mb-4">ARTICLE II: MEMBERSHIP</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Section 2.1 - Eligibility</h3>
              <p className="text-gray-700 mb-4">
                Membership is open to all verified graduates of Hyde Park High School.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">Section 2.2 - Verification</h3>
              <p className="text-gray-700 mb-2">Members must complete identity verification through:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4 mb-4">
                <li>Submission of graduation year and verification documents</li>
                <li>Issuance of a non-transferable Soulbound Token (SBT)</li>
                <li>Acceptance of the DAO Charter and Code of Conduct</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">Section 2.3 - Member Tiers</h3>
              
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <h4 className="font-semibold text-gray-800 mb-2">General Members</h4>
                <ul className="list-disc list-inside text-gray-700 text-sm space-y-1 ml-4">
                  <li>All verified alumni</li>
                  <li>1 vote per member</li>
                  <li>Access to all DAO platforms and events</li>
                </ul>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <h4 className="font-semibold text-gray-800 mb-2">Contributing Members</h4>
                <ul className="list-disc list-inside text-gray-700 text-sm space-y-1 ml-4">
                  <li>Annual donors, volunteers, or event contributors</li>
                  <li>2 votes per member</li>
                  <li>Recognition in annual reports</li>
                  <li>Special event access</li>
                </ul>
              </div>

              <div className="bg-indigo-50 p-4 rounded-lg mb-4">
                <h4 className="font-semibold text-gray-800 mb-2">Council Members</h4>
                <ul className="list-disc list-inside text-gray-700 text-sm space-y-1 ml-4">
                  <li>Elected decade representatives (1970s, 1980s, 1990s, 2000s, 2010s, 2020s, At-Large)</li>
                  <li>3 votes per member</li>
                  <li>Treasury signing authority</li>
                  <li>Strategic governance responsibilities</li>
                  <li>2-year terms with re-election eligibility</li>
                </ul>
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">Section 2.4 - Rights and Responsibilities</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">All members have the right to:</h4>
                  <ul className="list-disc list-inside text-gray-700 text-sm space-y-1 ml-4">
                    <li>Submit governance proposals</li>
                    <li>Vote on all matters</li>
                    <li>Access treasury transparency reports</li>
                    <li>Participate in DAO events and programs</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">All members are responsible to:</h4>
                  <ul className="list-disc list-inside text-gray-700 text-sm space-y-1 ml-4">
                    <li>Act in good faith for the benefit of the community</li>
                    <li>Respect the diversity of alumni perspectives</li>
                    <li>Maintain confidentiality of sensitive discussions</li>
                    <li>Uphold the reputation of Hyde Park High School</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-blue-800 mb-4">ARTICLE III: GOVERNANCE TOKEN</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Section 3.1 - Token Name and Symbol</h3>
              <p className="text-gray-700 mb-4">
                The governance token shall be known as <strong>HPHSA</strong> (Hyde Park High School Alumni).
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">Section 3.2 - Token Properties</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4 mb-4">
                <li><strong>Type:</strong> Non-transferable Soulbound Token (SBT)</li>
                <li><strong>Purpose:</strong> Identity verification, voting rights, reputation tracking</li>
                <li><strong>Issuance:</strong> One token per verified alumni member</li>
                <li><strong>Non-Transferability:</strong> Tokens cannot be sold, traded, or transferred</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">Section 3.3 - Token Functions</h3>
              <p className="text-gray-700 mb-2">HPHA tokens enable:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                <li>Access to DAO voting platform</li>
                <li>Weighted voting based on membership tier</li>
                <li>Participation tracking and reputation building</li>
                <li>Access to token-gated alumni resources</li>
              </ul>
            </section>

            {/* Continue with remaining articles... */}
            <div className="bg-blue-50 p-6 rounded-lg text-center">
              <p className="text-gray-700 mb-4">
                This is a preview of the Constitution. The complete document contains all articles covering:
              </p>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
                <ul className="space-y-1">
                  <li>• Article IV: Decade Council</li>
                  <li>• Article V: Treasury</li>
                  <li>• Article VI: Proposal and Voting Process</li>
                  <li>• Article VII: Amendments</li>
                </ul>
                <ul className="space-y-1">
                  <li>• Article VIII: Compliance and Liability</li>
                  <li>• Article IX: Dissolution</li>
                  <li>• Implementation Guidelines</li>
                  <li>• Governance Procedures</li>
                </ul>
              </div>
              <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Download Complete Constitution
              </button>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-8 flex justify-between">
          <Link 
            to="/operating-bylaws" 
            className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <FileText className="h-4 w-4 mr-2" />
            View Operating Bylaws
          </Link>
          <Link 
            to="/security-privacy" 
            className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            View Security & Privacy Policy
            <FileText className="h-4 w-4 ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}