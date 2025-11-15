import { Users, Vote, Coins, Calendar, GraduationCap, ArrowRight, Building2, Heart, BookOpen, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const stats = [
    { label: 'Alumni Across 6 Decades', value: '1,247', icon: Users, subtext: '1970s - 2020s' },
    { label: 'Scholarships Awarded', value: '$127K', icon: GraduationCap, subtext: 'Since inception' },
    { label: 'Community Treasury', value: '100 ETH', icon: Coins, subtext: 'Transparently managed' },
    { label: 'Multi-Gen Events', value: '43', icon: Calendar, subtext: 'This year' },
  ];

  const testimonials = [
    {
      quote: "Watching my granddaughter benefit from the scholarship our generation helped fund - that's the power of this DAO.",
      author: "Margaret Williams",
      class: "Class of 1974",
      role: "Council Member - 1970s Cohort",
      decade: "1970s"
    },
    {
      quote: "As a blockchain developer, I'm proud we're using Web3 to preserve Hyde Park's legacy for future generations.",
      author: "Marcus Johnson",
      class: "Class of 2018",
      role: "Tech Volunteer",
      decade: "2010s"
    },
    {
      quote: "This isn't just an alumni network - it's a living testament to Chicago's South Side excellence and unity.",
      author: "Dr. Patricia Rodriguez",
      class: "Class of 1995",
      role: "Council Member - 1990s Cohort",
      decade: "1990s"
    },
  ];

  const impactAreas = [
    {
      icon: Building2,
      title: "Chicago South Side Pride",
      description: "Rooted in Hyde Park's rich history, we honor the neighborhood that shaped generations of leaders, scholars, and changemakers.",
      stats: "Serving families across Kenwood, Woodlawn, and beyond"
    },
    {
      icon: Heart,
      title: "Multi-Generational Unity",
      description: "From Indians to Thunderbirds, from 1970s to 2020s graduates - every voice matters, every decade contributes.",
      stats: "6 decade cohorts • Equal representation"
    },
    {
      icon: BookOpen,
      title: "Academic Excellence",
      description: "Upholding Hyde Park's tradition of scholarship through mentorship, career guidance, and financial support for current students.",
      stats: "95% college acceptance rate maintained"
    },
    {
      icon: Sparkles,
      title: "Digital Innovation",
      description: "Pioneering transparent governance through blockchain technology while staying true to our values of integrity and accountability.",
      stats: "100% on-chain transparency"
    },
  ];

  const decadeHighlights = [
    { decade: "1970s", alumni: "187", impact: "Founded scholarship fund", color: "from-amber-600 to-amber-500" },
    { decade: "1980s", alumni: "214", impact: "Built mentorship program", color: "from-orange-600 to-orange-500" },
    { decade: "1990s", alumni: "298", impact: "Established career network", color: "from-red-600 to-red-500" },
    { decade: "2000s", alumni: "312", impact: "Launched digital archive", color: "from-blue-600 to-blue-500" },
    { decade: "2010s", alumni: "189", impact: "Created STEM initiative", color: "from-indigo-600 to-indigo-500" },
    { decade: "2020s", alumni: "47", impact: "Pioneered blockchain DAO", color: "from-cyan-600 to-cyan-500" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div
        className="relative bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white py-32 px-4 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          }} />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-8">
            <div className="inline-block mb-4">
              <div className="flex items-center justify-center space-x-2 text-blue-200 text-sm font-semibold tracking-wider">
                <span>EST. 1970</span>
                <span>•</span>
                <span>CHICAGO, IL</span>
                <span>•</span>
                <span>SOUTH SIDE LEGACY</span>
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              Hyde Park High School<br />
              <span className="text-blue-300">Alumni DAO</span>
            </h1>
            <div className="flex items-center justify-center space-x-4 mb-8">
              <div className="h-1 w-24 bg-blue-400"></div>
              <p className="text-2xl md:text-3xl font-semibold text-blue-100">
                Indians • Thunderbirds
              </p>
              <div className="h-1 w-24 bg-blue-400"></div>
            </div>
            <p className="text-xl md:text-2xl mb-4 max-w-4xl mx-auto text-blue-50 leading-relaxed">
              Six decades of alumni, united by Chicago pride and academic excellence,
              <br />now pioneering transparent community governance through blockchain.
            </p>
            <p className="text-lg text-blue-200 italic mb-8">
              "Once an Indian, always an Indian. Once a Thunderbird, always a Thunderbird."
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/how-to-join"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white text-blue-900 hover:bg-blue-50 rounded-lg text-lg font-bold transition-all shadow-2xl hover:shadow-blue-500/50 hover:scale-105"
              >
                <span>Join Our Legacy</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/how-to-use"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-blue-800/50 hover:bg-blue-700/50 backdrop-blur-sm rounded-lg text-lg font-bold transition-all border-2 border-blue-300"
              >
                <span>Learn More</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-xl p-6 hover:shadow-2xl transition-all hover:-translate-y-1 border-t-4 border-blue-600"
            >
              <div className="flex items-start justify-between mb-3">
                <stat.icon className="h-10 w-10 text-blue-600" />
              </div>
              <p className="text-4xl font-bold text-gray-900 mb-1">{stat.value}</p>
              <p className="text-gray-700 font-semibold mb-1">{stat.label}</p>
              <p className="text-sm text-gray-500">{stat.subtext}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Building Bridges Across Generations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From the civil rights era to the digital age, Hyde Park alumni have always been innovators.
            Now we're uniting every decade through transparent, democratic governance.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-20">
          {decadeHighlights.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2"
            >
              <div className={`bg-gradient-to-br ${item.color} p-6 text-white h-full`}>
                <div className="text-3xl font-bold mb-2">{item.decade}</div>
                <div className="text-2xl font-bold mb-3">{item.alumni}</div>
                <div className="text-xs text-white/90">alumni</div>
                <div className="mt-4 text-sm font-medium border-t border-white/30 pt-3">
                  {item.impact}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {impactAreas.map((area, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-8 border border-gray-100"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-4 rounded-xl shadow-lg">
                  <area.icon className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {area.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{area.description}</p>
                  <div className="inline-block px-4 py-2 bg-blue-50 rounded-lg">
                    <p className="text-sm font-semibold text-blue-900">{area.stats}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Voices Across Generations</h2>
            <p className="text-xl text-blue-200">
              From the 1970s to today, alumni share why they believe in our mission
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:border-white/40 transition-all"
              >
                <div className="mb-6">
                  <div className="text-6xl text-blue-400 leading-none mb-4">"</div>
                  <p className="text-lg text-white leading-relaxed italic">
                    {testimonial.quote}
                  </p>
                </div>
                <div className="border-t border-white/20 pt-6">
                  <p className="font-bold text-white text-lg">{testimonial.author}</p>
                  <p className="text-blue-300 font-semibold">{testimonial.class}</p>
                  <p className="text-blue-200 text-sm mt-1">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">How Our DAO Works</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Traditional alumni values meet cutting-edge blockchain technology for
              transparent, democratic governance that honors every generation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-white/10 backdrop-blur-sm rounded-full w-20 h-20 flex items-center justify-center text-3xl font-bold mx-auto mb-6 border-4 border-white/30 group-hover:border-white/60 transition-all group-hover:scale-110">
                1
              </div>
              <h3 className="text-2xl font-bold mb-4">Verify & Connect</h3>
              <p className="text-blue-100 leading-relaxed">
                Prove your Hyde Park legacy, connect your wallet, and receive your non-transferable
                Soulbound Token proving membership across any decade
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-white/10 backdrop-blur-sm rounded-full w-20 h-20 flex items-center justify-center text-3xl font-bold mx-auto mb-6 border-4 border-white/30 group-hover:border-white/60 transition-all group-hover:scale-110">
                2
              </div>
              <h3 className="text-2xl font-bold mb-4">Participate & Vote</h3>
              <p className="text-blue-100 leading-relaxed">
                Submit proposals, vote on initiatives, and help direct scholarships, events,
                and programs that benefit current students and alumni alike
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-white/10 backdrop-blur-sm rounded-full w-20 h-20 flex items-center justify-center text-3xl font-bold mx-auto mb-6 border-4 border-white/30 group-hover:border-white/60 transition-all group-hover:scale-110">
                3
              </div>
              <h3 className="text-2xl font-bold mb-4">Build Legacy</h3>
              <p className="text-blue-100 leading-relaxed">
                Watch your contributions compound over time as we strengthen our network,
                support students, and preserve Hyde Park's heritage for generations to come
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="bg-gradient-to-br from-blue-900 to-blue-700 rounded-3xl shadow-2xl p-12 md:p-16 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '32px 32px'
            }} />
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Shape Our Future?
            </h2>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-blue-50 leading-relaxed">
              Whether you graduated in 1972 or 2022, your voice matters. Join alumni across
              six decades in building a legacy of excellence, integrity, and innovation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/how-to-join"
                className="inline-flex items-center justify-center space-x-2 px-10 py-5 bg-white text-blue-900 hover:bg-blue-50 rounded-xl text-xl font-bold transition-all shadow-2xl hover:shadow-white/50 hover:scale-105"
              >
                <span>Join the Movement</span>
                <ArrowRight className="h-6 w-6" />
              </Link>
              <Link
                to="/proposals"
                className="inline-flex items-center space-x-2 px-10 py-5 bg-blue-800/50 hover:bg-blue-700/50 backdrop-blur-sm rounded-xl text-xl font-bold transition-all border-2 border-white/50"
              >
                <Vote className="h-6 w-6" />
                <span>View Proposals</span>
              </Link>
            </div>
            <div className="mt-8 pt-8 border-t border-white/20">
              <p className="text-blue-100 text-lg">
                Questions? Contact us at{' '}
                <a href="mailto:alumni@hydeparkhs-dao.org" className="underline font-semibold hover:text-white">
                  alumni@hydeparkhs-dao.org
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
