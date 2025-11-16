import { FileText, Download, ArrowLeft, Users, Calendar, DollarSign, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function OperatingBylaws() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <Link 
            to="/" 
            className="inline-flex items-center text-green-600 hover:text-green-800 mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-green-600 p-3 rounded-lg">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Operating Bylaws</h1>
                <p className="text-gray-600">Detailed operational procedures and guidelines</p>
              </div>
            </div>
            
            <button className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
              <Download className="h-4 w-4" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Navigation</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <a href="#membership" className="flex items-center space-x-2 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
              <Users className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium">Membership</span>
            </a>
            <a href="#council" className="flex items-center space-x-2 p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
              <Shield className="h-5 w-5 text-purple-600" />
              <span className="text-sm font-medium">Council Operations</span>
            </a>
            <a href="#treasury" className="flex items-center space-x-2 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
              <DollarSign className="h-5 w-5 text-green-600" />
              <span className="text-sm font-medium">Treasury</span>
            </a>
            <a href="#calendar" className="flex items-center space-x-2 p-3 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
              <Calendar className="h-5 w-5 text-orange-600" />
              <span className="text-sm font-medium">Calendar</span>
            </a>
          </div>
        </div>

        {/* Document Content */}
        <div className="bg-white rounded-xl shadow-lg p-8 prose prose-lg max-w-none">
          <div className="text-center mb-8 border-b pb-6">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              HYDE PARK HIGH SCHOOL ALUMNI DAO
            </h1>
            <h2 className="text-2xl font-semibold text-green-700 mb-2">OPERATING BYLAWS</h2>
            <p className="text-gray-600">
              <strong>Effective Date:</strong> [Date] • <strong>Last Amended:</strong> [Date]
            </p>
          </div>

          <div className="space-y-8">
            <section id="membership">
              <h2 className="text-2xl font-bold text-green-800 mb-4">SECTION 1: MEMBERSHIP OPERATIONS</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mb-3">1.1 Onboarding Process</h3>
              <ol className="list-decimal list-inside text-gray-700 space-y-2 ml-4 mb-6">
                <li>Prospective member submits application through Alumni Portal</li>
                <li>Verification documents reviewed within 5 business days:
                  <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                    <li>Graduation year</li>
                    <li>Student ID or yearbook reference</li>
                    <li>Government-issued ID</li>
                    <li>Two alumni references (optional, for expedited review)</li>
                  </ul>
                </li>
                <li>Upon approval, member receives HPHA Soulbound Token</li>
                <li>Welcome email with platform access credentials</li>
              </ol>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">1.2 Membership Dues</h3>
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li><strong>General Members:</strong> Voluntary donations encouraged</li>
                  <li><strong>Contributing Members:</strong> Minimum $100 annual donation or 20 volunteer hours</li>
                  <li><strong>Dues calendar:</strong> January 1 - December 31</li>
                  <li><strong>Grace period:</strong> 30 days for renewal</li>
                  <li><strong>Hardship waivers:</strong> Available upon request</li>
                </ul>
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">1.3 Membership Status</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">Active</h4>
                  <p className="text-sm text-gray-700">Current dues paid, can vote and submit proposals</p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-yellow-800 mb-2">Inactive</h4>
                  <p className="text-sm text-gray-700">Unpaid dues, can view but not participate</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-orange-800 mb-2">Suspended</h4>
                  <p className="text-sm text-gray-700">Code of Conduct violation, temporary restriction</p>
                </div>
                <div className="bg-red-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-red-800 mb-2">Revoked</h4>
                  <p className="text-sm text-gray-700">Serious misconduct, permanent removal (requires 75% vote)</p>
                </div>
              </div>
            </section>

            <section id="council">
              <h2 className="text-2xl font-bold text-green-800 mb-4">SECTION 2: DECADE COUNCIL OPERATIONS</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.1 Meeting Schedule</h3>
              <div className="bg-purple-50 p-4 rounded-lg mb-6">
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li><strong>Regular meetings:</strong> Monthly, first Tuesday, 7:00 PM ET</li>
                  <li><strong>Special meetings:</strong> As needed with 72-hour notice</li>
                  <li><strong>Annual retreat:</strong> Q4 strategic planning session</li>
                  <li><strong>Quorum:</strong> 5 of 7 members</li>
                </ul>
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.2 Decision-Making</h3>
              <div className="overflow-x-auto mb-6">
                <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Decision Type</th>
                      <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Requirement</th>
                      <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Recording</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <td className="px-4 py-2 text-sm text-gray-700">Routine matters</td>
                      <td className="px-4 py-2 text-sm text-gray-700">Simple majority (4 of 7)</td>
                      <td className="px-4 py-2 text-sm text-gray-700">On-chain</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-sm text-gray-700">Treasury transactions</td>
                      <td className="px-4 py-2 text-sm text-gray-700">3 of 7 multi-sig</td>
                      <td className="px-4 py-2 text-sm text-gray-700">Blockchain</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-sm text-gray-700">Emergency actions</td>
                      <td className="px-4 py-2 text-sm text-gray-700">5 of 7</td>
                      <td className="px-4 py-2 text-sm text-gray-700">On-chain</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.3 Council Duties by Quarter</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">Q1 (January - March)</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Approve annual budget</li>
                    <li>• Review scholarship applications</li>
                    <li>• Plan reunion calendar</li>
                  </ul>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">Q2 (April - June)</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Award scholarships</li>
                    <li>• Execute approved initiatives</li>
                    <li>• Mid-year financial review</li>
                  </ul>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-yellow-800 mb-2">Q3 (July - September)</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Summer reunion coordination</li>
                    <li>• Youth program implementation</li>
                    <li>• Platform maintenance</li>
                  </ul>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-800 mb-2">Q4 (October - December)</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Council elections</li>
                    <li>• Annual reporting</li>
                    <li>• Strategic planning for next year</li>
                  </ul>
                </div>
              </div>
            </section>

            <section id="treasury">
              <h2 className="text-2xl font-bold text-green-800 mb-4">SECTION 5: TREASURY MANAGEMENT</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mb-3">5.2 Expense Categories (Annual Budget %)</h3>
              <div className="bg-green-50 p-6 rounded-lg mb-6">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-700">40%</div>
                    <div className="text-sm text-gray-600">Scholarships</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-700">25%</div>
                    <div className="text-sm text-gray-600">Events & Reunions</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-700">15%</div>
                    <div className="text-sm text-gray-600">Youth Programs</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-700">10%</div>
                    <div className="text-sm text-gray-600">Technology</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-700">5%</div>
                    <div className="text-sm text-gray-600">Administration</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-700">5%</div>
                    <div className="text-sm text-gray-600">Emergency Reserve</div>
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">5.3 Spending Authority</h3>
              <div className="overflow-x-auto mb-6">
                <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Amount</th>
                      <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Approval Required</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <td className="px-4 py-2 text-sm text-gray-700">$0 - $500</td>
                      <td className="px-4 py-2 text-sm text-gray-700">2-of-7 Council multi-sig</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-sm text-gray-700">$501 - $5,000</td>
                      <td className="px-4 py-2 text-sm text-gray-700">3-of-7 Council multi-sig</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-sm text-gray-700">$5,001 - $10,000</td>
                      <td className="px-4 py-2 text-sm text-gray-700">4-of-7 Council multi-sig</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-sm text-gray-700">$10,001+</td>
                      <td className="px-4 py-2 text-sm text-gray-700">Community vote (60%) + 3-of-7 multi-sig</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="calendar">
              <h2 className="text-2xl font-bold text-green-800 mb-4">SECTION 13: OPERATIONAL CALENDAR</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Annual Operating Rhythm</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">January</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• New budget in effect</li>
                      <li>• Scholarship applications open</li>
                      <li>• Council strategic planning</li>
                    </ul>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">February</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Winter community forum</li>
                      <li>• Q1 initiative kickoffs</li>
                    </ul>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-yellow-800 mb-2">March</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Financial audit begins</li>
                      <li>• Event planning for summer</li>
                    </ul>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-purple-800 mb-2">April</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Scholarship applications due</li>
                      <li>• Q1 financial report</li>
                    </ul>
                  </div>
                  <div className="bg-pink-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-pink-800 mb-2">May</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Scholarship recipients announced</li>
                      <li>• Spring reunions</li>
                    </ul>
                  </div>
                  <div className="bg-indigo-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-indigo-800 mb-2">June</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Scholarships distributed</li>
                      <li>• Graduations attended</li>
                    </ul>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-red-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-red-800 mb-2">July</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Q2 financial report</li>
                      <li>• Mid-year performance review</li>
                    </ul>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-orange-800 mb-2">August</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Back-to-school programs</li>
                      <li>• Mentorship matching</li>
                    </ul>
                  </div>
                  <div className="bg-teal-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-teal-800 mb-2">September</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Budget drafting begins</li>
                      <li>• Event retrospectives</li>
                    </ul>
                  </div>
                  <div className="bg-cyan-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-cyan-800 mb-2">October</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Q3 financial report</li>
                      <li>• Budget community review</li>
                      <li>• Council election nominations open</li>
                    </ul>
                  </div>
                  <div className="bg-emerald-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-emerald-800 mb-2">November</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Annual budget vote</li>
                      <li>• Council elections</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-slate-800 mb-2">December</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Annual report published</li>
                      <li>• New Council seated</li>
                      <li>• Holiday celebration</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Summary */}
            <div className="bg-green-50 p-6 rounded-lg text-center">
              <p className="text-gray-700 mb-4">
                This document contains comprehensive operational procedures covering all aspects of DAO management.
              </p>
              <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600 mb-4">
                <div>
                  <h4 className="font-semibold mb-2">Covered Sections</h4>
                  <ul className="space-y-1">
                    <li>• Membership Operations</li>
                    <li>• Council Procedures</li>
                    <li>• Proposal Management</li>
                    <li>• Voting Procedures</li>
                    <li>• Treasury Management</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Programs</h4>
                  <ul className="space-y-1">
                    <li>• Scholarship Program</li>
                    <li>• Events and Programs</li>
                    <li>• Technology Platform</li>
                    <li>• Communications</li>
                    <li>• Dispute Resolution</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Governance</h4>
                  <ul className="space-y-1">
                    <li>• Smart Contract Governance</li>
                    <li>• Amendment Process</li>
                    <li>• Operational Calendar</li>
                    <li>• Definitions</li>
                    <li>• Adoption Procedures</li>
                  </ul>
                </div>
              </div>
              <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">
                Download Complete Bylaws
              </button>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-8 flex justify-between">
          <Link 
            to="/constitution" 
            className="flex items-center text-green-600 hover:text-green-800 transition-colors"
          >
            <FileText className="h-4 w-4 mr-2" />
            View Constitution
          </Link>
          <Link 
            to="/security-privacy" 
            className="flex items-center text-green-600 hover:text-green-800 transition-colors"
          >
            View Security & Privacy Policy
            <FileText className="h-4 w-4 ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}