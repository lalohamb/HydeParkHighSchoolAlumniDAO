import { GraduationCap, Award } from 'lucide-react';

export default function Scholarships() {
  const scholarships = [
    {
      name: 'Legacy Scholarship',
      amount: 5000,
      count: 3,
      description: 'For students demonstrating academic excellence and community leadership',
      deadline: '2025-04-01',
    },
    {
      name: 'Achievement Scholarship',
      amount: 2500,
      count: 5,
      description: 'Recognizing outstanding academic performance and personal growth',
      deadline: '2025-04-01',
    },
    {
      name: 'Community Impact Scholarship',
      amount: 1000,
      count: 10,
      description: 'For students making meaningful contributions to their communities',
      deadline: '2025-04-01',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Scholarship Program</h1>
          <p className="text-xl text-gray-600">
            Supporting the next generation of Hyde Park High School students
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {scholarships.map((scholarship, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="text-center mb-6">
                <Award className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{scholarship.name}</h3>
                <div className="inline-block px-4 py-2 bg-blue-100 text-blue-900 rounded-full font-bold text-2xl">
                  ${scholarship.amount.toLocaleString()}
                </div>
                <p className="text-sm text-gray-600 mt-2">{scholarship.count} awards available</p>
              </div>
              <p className="text-gray-600 mb-4">{scholarship.description}</p>
              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-500">Application Deadline</p>
                <p className="font-semibold text-gray-900">
                  {new Date(scholarship.deadline).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-blue-900 to-blue-700 rounded-2xl p-12 text-white text-center">
          <GraduationCap className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Apply for a Scholarship</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Current Hyde Park High School seniors with a minimum 3.0 GPA are eligible to apply
          </p>
          <button className="px-8 py-4 bg-white text-blue-900 hover:bg-blue-50 rounded-lg text-lg font-semibold transition-colors shadow-lg">
            Start Application
          </button>
        </div>
      </div>
    </div>
  );
}
