import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { TrendingUp, Clock, BookOpen, Target, ChartBar as BarChart2, Shield, ChevronRight, Mail, ArrowRight, CircleCheck as CheckCircle2, Zap } from 'lucide-react';

export default function HomePage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navbar */}
      <nav className="bg-gray-950/80 backdrop-blur-xl border-b border-gray-800/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
              <TrendingUp size={18} className="text-white" />
            </div>
            <span className="font-bold text-white text-lg tracking-tight">SVEST</span>
          </div>
          <div className="flex items-center gap-3">

  <button
    onClick={() => navigate('/about')}
    className="text-gray-400 hover:text-white text-sm px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors"
  >
    About
  </button>
<button
  onClick={() => navigate('/nism-certifications')}
  className="text-gray-400 hover:text-white text-sm px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors"
>
  Learn
</button>

  {user ? (
              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Dashboard <ChevronRight size={14} />
              </button>
            ) : (
              <>
                <button
                  onClick={() => navigate('/login')}
                  className="text-gray-400 hover:text-white text-sm px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={() => navigate('/login')}
                  className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                >
                  Get Started <ChevronRight size={14} />
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/30 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-blue-950 border border-blue-800 rounded-full px-4 py-1.5 mb-8">
              <Zap size={14} className="text-blue-400" />
              <span className="text-blue-300 text-xs font-medium">Modern NISM Mock Test Platform</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6 tracking-tight">
              Master Your<br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                NISM Certifications
              </span>
            </h1>
            <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              SVEST is a modern mock test platform designed for finance students and professionals preparing for NISM certifications. Practice real exam-level questions, improve your accuracy, and gain confidence with a professional exam interface.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => navigate(user ? '/dashboard' : '/login')}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-sm shadow-lg shadow-blue-600/20"
              >
                Start Mock Test <ArrowRight size={16} />
              </button>
              <button
                onClick={() => document.getElementById('certifications')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 font-medium px-8 py-3.5 rounded-xl transition-colors text-sm"
              >
                Explore Certifications
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-gray-800 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: '100', label: 'Questions Per Test' },
            { value: '120', label: 'Minutes Duration' },
            { value: '25%', label: 'Negative Marking' },
            { value: '4+', label: 'NISM Series' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-gray-500 text-xs sm:text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* What is NISM */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">What is NISM?</h2>
          <p className="text-gray-400 leading-relaxed">
            The National Institute of Securities Markets (NISM) is an educational initiative established by SEBI to enhance the quality and standards of securities market education in India. NISM certifications are important for careers in stock markets, mutual funds, research analysis, investment advisory, and financial services.
          </p>
        </div>
      </section>

      {/* What SVEST Offers */}
      <section className="bg-gray-900/50 border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">What SVEST Offers</h2>
            <p className="text-gray-400 max-w-xl mx-auto">Everything you need to prepare for NISM certification exams</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: BookOpen,
                title: 'Full-Length Mock Tests',
                desc: 'Practice realistic 100-question mock exams with timer and negative marking.',
                color: 'text-blue-400',
                bg: 'bg-blue-950',
                border: 'border-blue-900',
              },
              {
                icon: Shield,
                title: 'Top NISM Certifications Covered',
                desc: 'Mock tests for NISM Series XV Research Analyst, Mutual Fund Distributor, Equity Derivatives, Investment Adviser, and more coming soon.',
                color: 'text-teal-400',
                bg: 'bg-teal-950',
                border: 'border-teal-900',
              },
              {
                icon: Target,
                title: 'Real Exam Interface',
                desc: 'Experience a professional exam dashboard similar to actual certification exams.',
                color: 'text-amber-400',
                bg: 'bg-amber-950',
                border: 'border-amber-900',
              },
              {
                icon: BarChart2,
                title: 'Instant Result Analytics',
                desc: 'Get score analysis, accuracy tracking, topic-wise performance, and detailed explanations.',
                color: 'text-green-400',
                bg: 'bg-green-950',
                border: 'border-green-900',
              },
              {
                icon: Clock,
                title: '25% Negative Marking',
                desc: 'Practice with the same scoring structure used in real NISM exams.',
                color: 'text-red-400',
                bg: 'bg-red-950',
                border: 'border-red-900',
              },
              {
                icon: Zap,
                title: 'Detailed Explanations',
                desc: 'Every question comes with a clear explanation to help you understand the concept.',
                color: 'text-cyan-400',
                bg: 'bg-cyan-950',
                border: 'border-cyan-900',
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className={`bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-gray-600 transition-all group`}
              >
                <div className={`w-12 h-12 ${feature.bg} ${feature.border} border rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <feature.icon size={22} className={feature.color} />
                </div>
                <h3 className="text-white font-semibold text-base mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">NISM Certifications Covered</h2>
          <p className="text-gray-400 max-w-xl mx-auto">Practice mock tests for the most sought-after NISM certifications</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {[
            {
              name: 'NISM Series XV',
              subtitle: 'Research Analyst',
              desc: 'Covers fundamental analysis, technical analysis, valuation, and research report preparation.',
              available: true,
            },
            {
              name: 'NISM Series V-A',
              subtitle: 'Mutual Fund Distributor',
              desc: 'Covers mutual fund basics, NAV, schemes, regulations, and investor services.',
              available: true,
            },
            {
              name: 'NISM Series VIII',
              subtitle: 'Equity Derivatives',
              desc: 'Covers futures, options, risk management, and derivatives market regulations.',
              available: true,
            },
            {
              name: 'NISM Series X-A',
              subtitle: 'Investment Adviser',
              desc: 'Covers investment advisory, financial planning, and securities analysis.',
              available: true,
            },
          ].map((cert) => (
            <div
              key={cert.name}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-blue-700/50 transition-all group"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-white font-semibold text-sm">{cert.name}</div>
                  <div className="text-blue-400 text-xs font-medium">{cert.subtitle}</div>
                </div>
                {cert.available && (
                  <span className="flex items-center gap-1 text-green-400 text-xs bg-green-950 px-2 py-1 rounded-full border border-green-900">
                    <CheckCircle2 size={10} /> Available
                  </span>
                )}
              </div>
              <p className="text-gray-500 text-xs leading-relaxed">{cert.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm">More certifications coming soon</p>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950 to-slate-900" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">
            Ready to Start Practicing?
          </h2>
          <p className="text-blue-200 max-w-lg mx-auto mb-8 leading-relaxed">
            Join thousands of finance students and professionals preparing for NISM certifications with SVEST.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate(user ? '/dashboard' : '/login')}
              className="flex items-center gap-2 bg-white text-gray-900 font-semibold px-8 py-3.5 rounded-xl transition-colors text-sm hover:bg-gray-100"
            >
              Start Mock Test <ArrowRight size={16} />
            </button>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2 bg-blue-800/50 hover:bg-blue-700/50 border border-blue-700/50 text-blue-200 font-medium px-8 py-3.5 rounded-xl transition-colors text-sm"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">Contact Us</h2>
          <p className="text-gray-400 mb-10 leading-relaxed">
            For feedback, support, collaborations, or suggestions, connect with us.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <a
              href="mailto:samyakrupwate12@gmail.com"
              className="flex items-center gap-4 bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-blue-700/50 transition-all group"
            >
              <div className="w-12 h-12 bg-blue-950 border border-blue-900 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Mail size={20} className="text-blue-400" />
              </div>
              <div className="text-left min-w-0">
                <div className="text-white font-medium text-sm">Email</div>
                <div className="text-gray-400 text-xs truncate">samyakrupwate12@gmail.com</div>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/samyak-rupwate-49345832a"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-blue-700/50 transition-all group"
            >
              <div className="w-12 h-12 bg-blue-950 border border-blue-900 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-400"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </div>
              <div className="text-left min-w-0">
                <div className="text-white font-medium text-sm">LinkedIn</div>
                <div className="text-gray-400 text-xs truncate">Samyak Rupwate</div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
              <TrendingUp size={14} className="text-white" />
            </div>
            <span className="font-semibold text-white text-sm">SVEST</span>
          </div>
          <p className="text-gray-500 text-xs">&copy; 2026 SVEST. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="mailto:samyakrupwate12@gmail.com" className="text-gray-500 hover:text-gray-300 transition-colors">
              <Mail size={16} />
            </a>
            <a href="https://www.linkedin.com/in/samyak-rupwate-49345832a" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-300 transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
