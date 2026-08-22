import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import {
  TrendingUp, Clock, BookOpen, Target, ChartBar as BarChart2, Shield, ChevronRight,
  Mail, ArrowRight, CircleCheck as CheckCircle2, Zap, Flame, Sun, Moon, ChevronDown, ChevronUp
} from 'lucide-react';

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "SVEST",
  "url": "https://www.svest.in",
  "logo": "https://www.svest.in/logo.png",
  "sameAs": [
    "https://www.youtube.com/placeholder-svest",
    "https://x.com/placeholder-svest",
    "https://www.linkedin.com/placeholder-svest",
    "https://www.instagram.com/placeholder-svest",
    "https://www.facebook.com/placeholder-svest"
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is SVEST and is it free to use?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "SVEST is a modern exam preparation platform designed for CAT aspirants and finance professionals preparing for NISM certification exams. The platform is completely free, offering mock tests, study modes, and performance tracking."
      }
    },
    {
      "@type": "Question",
      "name": "Which NISM certification modules are covered on SVEST?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "SVEST covers top NISM certification exams including NISM Series XV Research Analyst, NISM Series V-A Mutual Fund Distributor, NISM Series VIII Equity Derivatives, and NISM Series X-A Investment Adviser."
      }
    },
    {
      "@type": "Question",
      "name": "Does SVEST use real exam timing and negative marking?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, mock tests on SVEST emulate the actual test environment with exact exam durations (e.g., 120 minutes) and the standard 25% negative marking scheme to help you practice pacing and precision."
      }
    },
    {
      "@type": "Question",
      "name": "How does the CAT Daily Sprint work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The CAT Daily Sprint delivers a structured set of 16 hand-picked questions every day: 4 Verbal Ability & Reading Comprehension (VARC), 1 Data Interpretation & Logical Reasoning (DILR) set, and 8 Quantitative Ability (QA) questions."
      }
    },
    {
      "@type": "Question",
      "name": "Can I track my test score history and performance progress?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Every practice and mock test attempt is saved locally or synced with your account. You can review section-wise accuracy, time taken, passing rate, and progress graphs over time."
      }
    },
    {
      "@type": "Question",
      "name": "Is SVEST mobile-friendly and optimized for smartphones?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. SVEST is designed with responsive HTML5 layout elements and minimum 16px body text sizes, ensuring a seamless prep experience on desktop, tablet, and mobile screens."
      }
    }
  ]
};

export default function HomePage() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "What is SVEST and is it free to use?",
      a: "SVEST is a modern exam preparation platform designed for CAT aspirants and finance professionals preparing for NISM certification exams. The platform is completely free, offering mock tests, study modes, and performance tracking."
    },
    {
      q: "Which NISM certification modules are covered on SVEST?",
      a: "SVEST covers top NISM certification exams including NISM Series XV Research Analyst, NISM Series V-A Mutual Fund Distributor, NISM Series VIII Equity Derivatives, and NISM Series X-A Investment Adviser."
    },
    {
      q: "Does SVEST use real exam timing and negative marking?",
      a: "Yes, mock tests on SVEST emulate the actual test environment with exact exam durations (e.g., 120 minutes) and the standard 25% negative marking scheme to help you practice pacing and precision."
    },
    {
      q: "How does the CAT Daily Sprint work?",
      a: "The CAT Daily Sprint delivers a structured set of 16 hand-picked questions every day: 4 Verbal Ability & Reading Comprehension (VARC), 1 Data Interpretation & Logical Reasoning (DILR) set, and 8 Quantitative Ability (QA) questions."
    },
    {
      q: "Can I track my test score history and performance progress?",
      a: "Yes. Every practice and mock test attempt is saved locally or synced with your account. You can review section-wise accuracy, time taken, passing rate, and progress graphs over time."
    },
    {
      q: "Is SVEST mobile-friendly and optimized for smartphones?",
      a: "Absolutely. SVEST is designed with responsive HTML5 layout elements and minimum 16px body text sizes, ensuring a seamless prep experience on desktop, tablet, and mobile screens."
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors">
      <title>Free NISM Mock Test Platform & Practice Exams | SVEST</title>
      <meta name="description" content="Practice free, exam-accurate NISM mock tests online. Prepare for Research Analyst, Mutual Fund Distributor, and Equity Derivatives certifications." />
      <link rel="canonical" href="https://www.svest.in/" />
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </script>
      {/* Navbar */}
      <nav className="bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-gray-200/70 dark:border-gray-800/50 sticky top-0 z-50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="SVEST" className="w-9 h-9 rounded-xl object-cover" />
            <span className="font-bold text-gray-900 dark:text-white text-lg tracking-tight">SVEST</span>
          </div>
          <div className="flex items-center gap-3">

  <button
    onClick={() => navigate('/about')}
    className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
  >
    About
  </button>
<button
  onClick={() => navigate('/nism-certifications')}
  className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
>
  Learn
</button>

  <button
    onClick={toggleTheme}
    aria-label="Toggle theme"
    className="w-9 h-9 rounded-lg border border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-700 transition-colors"
  >
    {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
  </button>

  {user ? (
              <button
                onClick={() => navigate('/select')}
                className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Dashboard <ChevronRight size={14} />
              </button>
            ) : (
              <>
                <button
                  onClick={() => navigate('/login')}
                  className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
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
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50 dark:from-blue-950/30 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-full px-4 py-1.5 mb-8">
              <Zap size={14} className="text-blue-600 dark:text-blue-400" />
              <span className="text-blue-700 dark:text-blue-300 text-xs font-medium">🎯 CAT &amp; NISM Preparation Platform</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white leading-[1.1] mb-6 tracking-tight">
              Free NISM Mock Test Platform – <br />
              <span className="bg-gradient-to-r from-blue-500 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
                Practice Online
              </span>
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              SVEST is a modern exam preparation platform built for CAT aspirants and NISM certification candidates. Practice Daily Sprints, take mock tests, track your performance, and improve consistently through structured learning.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => navigate(user ? '/select' : '/login')}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-sm shadow-lg shadow-blue-600/20"
              >
                Start Preparing <ArrowRight size={16} />
              </button>
              <button
                onClick={() => document.getElementById('tracks')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium px-8 py-3.5 rounded-xl transition-colors text-sm"
              >
                Explore Tracks
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards — CAT & NISM */}
      <section id="tracks" className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3 tracking-tight">Two Tracks, One Platform</h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">Structured preparation built around how each exam is actually structured.</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-7 hover:border-blue-300 dark:hover:border-blue-700/50 transition-all shadow-sm dark:shadow-none">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">📘</span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">CAT</h3>
            </div>
            <ul className="space-y-3">
              {[
                { icon: Flame, label: 'Daily Sprint' },
                { icon: BookOpen, label: 'Mock Tests' },
                { icon: BarChart2, label: 'Performance Analytics' },
              ].map((f) => (
                <li key={f.label} className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
                  <span className="w-8 h-8 bg-blue-50 dark:bg-blue-950 border border-blue-100 dark:border-blue-900 rounded-lg flex items-center justify-center flex-shrink-0">
                    <f.icon size={14} className="text-blue-600 dark:text-blue-400" />
                  </span>
                  {f.label}
                </li>
              ))}
            </ul>
            <button
              onClick={() => navigate(user ? '/cat' : '/login')}
              className="mt-6 w-full flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors"
            >
              Explore CAT <ChevronRight size={14} />
            </button>
          </div>

          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-7 hover:border-teal-300 dark:hover:border-teal-700/50 transition-all shadow-sm dark:shadow-none">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">📗</span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">NISM</h3>
            </div>
            <ul className="space-y-3">
              {[
                { icon: BookOpen, label: 'Practice Tests' },
                { icon: TrendingUp, label: 'Mock Tests' },
                { icon: Target, label: 'Study Mode' },
              ].map((f) => (
                <li key={f.label} className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
                  <span className="w-8 h-8 bg-teal-50 dark:bg-teal-950 border border-teal-100 dark:border-teal-900 rounded-lg flex items-center justify-center flex-shrink-0">
                    <f.icon size={14} className="text-teal-600 dark:text-teal-400" />
                  </span>
                  {f.label}
                </li>
              ))}
            </ul>
            <button
              onClick={() => navigate(user ? '/dashboard' : '/login')}
              className="mt-6 w-full flex items-center justify-center gap-1.5 bg-gray-900 dark:bg-white hover:bg-gray-700 dark:hover:bg-gray-100 text-white dark:text-gray-900 text-sm font-semibold py-2.5 rounded-lg transition-colors"
            >
              Explore NISM <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* Coming Soon roadmap */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">More Tracks on the Way</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Expanding beyond CAT &amp; NISM, one exam at a time.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {['CFA', 'Banking', 'SSC'].map((name) => (
            <div
              key={name}
              className="bg-gray-50 dark:bg-gray-900/60 border border-dashed border-gray-300 dark:border-gray-800 rounded-xl p-5 text-center opacity-70 cursor-not-allowed"
            >
              <div className="text-gray-500 dark:text-gray-500 font-semibold text-sm mb-1">{name}</div>
              <span className="text-[11px] font-medium text-gray-400 dark:text-gray-600 bg-gray-200/60 dark:bg-gray-800 px-2 py-0.5 rounded-full">
                Coming Soon
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: '100', label: 'Questions Per Test' },
            { value: '120', label: 'Minutes Duration' },
            { value: '25%', label: 'Negative Marking' },
            { value: '4+', label: 'NISM Series' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white mb-1">{stat.value}</div>
              <div className="text-gray-500 dark:text-gray-500 text-xs sm:text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* What is NISM */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">What is NISM?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            The National Institute of Securities Markets (NISM) is an educational initiative established by SEBI to enhance the quality and standards of securities market education in India. NISM certifications are important for careers in stock markets, mutual funds, research analysis, investment advisory, and financial services.
          </p>
        </div>
      </section>

      {/* What SVEST Offers */}
      <section className="bg-gray-50 dark:bg-gray-900/50 border-y border-gray-200 dark:border-gray-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">What SVEST Offers</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">Everything you need to prepare for NISM certification exams</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: BookOpen,
                title: 'Full-Length Mock Tests',
                desc: 'Practice realistic 100-question mock exams with timer and negative marking.',
                color: 'text-blue-600 dark:text-blue-400',
                bg: 'bg-blue-50 dark:bg-blue-950',
                border: 'border-blue-100 dark:border-blue-900',
              },
              {
                icon: Shield,
                title: 'Top NISM Certifications Covered',
                desc: 'Mock tests for NISM Series XV Research Analyst, Mutual Fund Distributor, Equity Derivatives, Investment Adviser, and more coming soon.',
                color: 'text-teal-600 dark:text-teal-400',
                bg: 'bg-teal-50 dark:bg-teal-950',
                border: 'border-teal-100 dark:border-teal-900',
              },
              {
                icon: Target,
                title: 'Detailed Performance Tracking',
                desc: 'Section-wise accuracy, time analysis, and progress trends after every attempt.',
                color: 'text-purple-600 dark:text-purple-400',
                bg: 'bg-purple-50 dark:bg-purple-950',
                border: 'border-purple-100 dark:border-purple-900',
              },
              {
                icon: Clock,
                title: 'Exam-Accurate Timing',
                desc: 'Real exam-duration timers so your pacing is battle-tested before test day.',
                color: 'text-amber-600 dark:text-amber-400',
                bg: 'bg-amber-50 dark:bg-amber-950',
                border: 'border-amber-100 dark:border-amber-900',
              },
              {
                icon: BarChart2,
                title: 'Attempt History',
                desc: 'Every attempt saved so you can track improvement over time.',
                color: 'text-green-600 dark:text-green-400',
                bg: 'bg-green-50 dark:bg-green-950',
                border: 'border-green-100 dark:border-green-900',
              },
              {
                icon: Zap,
                title: 'Clean, Distraction-Free Interface',
                desc: 'A focused exam interface so you can concentrate on the questions, not the UI.',
                color: 'text-cyan-600 dark:text-cyan-400',
                bg: 'bg-cyan-50 dark:bg-cyan-950',
                border: 'border-cyan-100 dark:border-cyan-900',
              },
            ].map((f) => (
              <div
                key={f.title}
                className={`bg-white dark:bg-gray-900 border ${f.border} rounded-2xl p-6 hover:shadow-md dark:hover:shadow-none transition-all`}
              >
                <div className={`w-11 h-11 ${f.bg} rounded-xl flex items-center justify-center mb-4`}>
                  <f.icon size={20} className={f.color} />
                </div>
                <h3 className="text-gray-900 dark:text-white font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-500 dark:text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">NISM Certifications Covered</h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">Practice mock tests for the most sought-after NISM certifications</p>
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
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:border-blue-300 dark:hover:border-blue-700/50 transition-all group shadow-sm dark:shadow-none"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-gray-900 dark:text-white font-semibold text-sm">{cert.name}</div>
                  <div className="text-blue-600 dark:text-blue-400 text-xs font-medium">{cert.subtitle}</div>
                </div>
                {cert.available && (
                  <span className="flex items-center gap-1 text-green-700 dark:text-green-400 text-xs bg-green-50 dark:bg-green-950 px-2 py-1 rounded-full border border-green-200 dark:border-green-900">
                    <CheckCircle2 size={10} /> Available
                  </span>
                )}
              </div>
              <p className="text-gray-500 dark:text-gray-500 text-xs leading-relaxed">{cert.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-gray-500 dark:text-gray-500 text-sm">More certifications coming soon</p>
        </div>
      </section>

      {/* Detailed Platform Information & FAQ Section */}
      <section className="bg-gray-50 dark:bg-gray-900/30 border-y border-gray-200 dark:border-gray-800 transition-colors py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight mb-4">
              Comprehensive Exam Preparation with SVEST
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl mx-auto">
              Learn about our platform, NISM modules covered, CAT preparation track, and find answers to common questions.
            </p>
          </div>

          <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 space-y-8 mb-16 text-sm leading-relaxed">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">What is SVEST?</h3>
              <p>
                SVEST is a high-performance, responsive online mock test platform built to support CAT and NISM exam candidates. We believe that top-quality certification prep material should be accessible to all students and professionals. SVEST delivers realistic practice exams, timed trackers, section analysis, and progress metrics completely free of cost.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Supported NISM Certification Modules</h3>
              <p>
                Our mock test system is tailored to cover the most high-demand financial market certifications. We cover fundamental analysis, technical analysis, portfolio planning, and regulatory compliance.
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li><strong>NISM Series XV (Research Analyst):</strong> Ideal for individuals aiming for careers in research reports, fundamental analysis, and equity research.</li>
                <li><strong>NISM Series V-A (Mutual Fund Distributor):</strong> For distribution partners, agent networks, relationship managers, and wealth management support.</li>
                <li><strong>NISM Series VIII (Equity Derivatives):</strong> Covering futures, options, hedging, and derivatives trading strategies.</li>
                <li><strong>NISM Series X-A (Investment Adviser):</strong> Focused on financial planning, client risk profiles, asset allocation, and tax schemes.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">How the Online Mock Tests Work</h3>
              <p>
                SVEST emulates the official SEBI/NISM exam environment. Every full-length mock test features exactly 100 questions to be completed within 120 minutes, including a 25% negative marking penalty for incorrect choices. The test interface includes a floating scientific calculator, a question navigator palette (answered, review, unvisited), and automatic saving so you never lose your progress.
              </p>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="border-t border-gray-200 dark:border-gray-800 pt-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center tracking-tight">
              Frequently Asked Questions (FAQ)
            </h2>

            <div className="space-y-4 max-w-3xl mx-auto">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={index}
                    className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden transition-all shadow-sm dark:shadow-none"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full flex items-center justify-between p-5 text-left font-semibold text-gray-900 dark:text-white text-sm sm:text-base hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp size={18} className="text-blue-500 shrink-0 ml-2" />
                      ) : (
                        <ChevronDown size={18} className="text-gray-400 dark:text-gray-500 shrink-0 ml-2" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="p-5 pt-0 text-sm text-gray-600 dark:text-gray-300 border-t border-gray-100 dark:border-gray-800/80 leading-relaxed bg-gray-50/50 dark:bg-gray-900/20">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA — intentionally kept on a colored gradient in both themes */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-slate-900 dark:from-blue-950 dark:to-slate-900" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">
            Ready to Start Practicing?
          </h2>
          <p className="text-blue-200 max-w-lg mx-auto mb-8 leading-relaxed">
            Join thousands of CAT aspirants and finance professionals preparing with SVEST.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate(user ? '/select' : '/login')}
              className="flex items-center gap-2 bg-white text-gray-900 font-semibold px-8 py-3.5 rounded-xl transition-colors text-sm hover:bg-gray-100"
            >
              Start Preparing <ArrowRight size={16} />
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
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">Contact Us</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-10 leading-relaxed">
            For feedback, support, collaborations, or suggestions, connect with us.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <a
              href="mailto:samyakrupwate12@gmail.com"
              className="flex items-center gap-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 hover:border-blue-300 dark:hover:border-blue-700/50 transition-all group shadow-sm dark:shadow-none"
            >
              <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950 border border-blue-100 dark:border-blue-900 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Mail size={20} className="text-blue-600 dark:text-blue-400" />
              </div>
              <div className="text-left min-w-0">
                <div className="text-gray-900 dark:text-white font-medium text-sm">Email</div>
                <div className="text-gray-500 dark:text-gray-400 text-xs truncate">samyakrupwate12@gmail.com</div>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/samyak-rupwate-49345832a"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 hover:border-blue-300 dark:hover:border-blue-700/50 transition-all group shadow-sm dark:shadow-none"
            >
              <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950 border border-blue-100 dark:border-blue-900 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600 dark:text-blue-400"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </div>
              <div className="text-left min-w-0">
                <div className="text-gray-900 dark:text-white font-medium text-sm">LinkedIn</div>
                <div className="text-gray-500 dark:text-gray-400 text-xs truncate">Samyak Rupwate</div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/30 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
              <TrendingUp size={14} className="text-white" />
            </div>
            <span className="font-semibold text-gray-900 dark:text-white text-sm">SVEST</span>
          </div>
          <p className="text-gray-500 dark:text-gray-500 text-xs">&copy; 2026 SVEST. All rights reserved.</p>
          <div className="flex items-center gap-4 flex-wrap">
            <a href="mailto:samyakrupwate12@gmail.com" title="Email" className="text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
              <Mail size={16} />
            </a>
            <a href="https://www.linkedin.com/in/samyak-rupwate-49345832a" target="_blank" rel="noopener noreferrer" title="Founder LinkedIn" className="text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <span className="text-gray-300 dark:text-gray-800">|</span>
            <a href="https://www.youtube.com/placeholder-svest" target="_blank" rel="noopener noreferrer" title="YouTube (Placeholder)" className="text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors text-xs font-semibold">
              YouTube
            </a>
            <a href="https://x.com/placeholder-svest" target="_blank" rel="noopener noreferrer" title="X (Twitter) (Placeholder)" className="text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors text-xs font-semibold">
              X
            </a>
            <a href="https://www.linkedin.com/placeholder-svest" target="_blank" rel="noopener noreferrer" title="LinkedIn (Placeholder)" className="text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors text-xs font-semibold">
              LinkedIn
            </a>
            <a href="https://www.instagram.com/placeholder-svest" target="_blank" rel="noopener noreferrer" title="Instagram (Placeholder)" className="text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors text-xs font-semibold">
              Instagram
            </a>
            <a href="https://www.facebook.com/placeholder-svest" target="_blank" rel="noopener noreferrer" title="Facebook (Placeholder)" className="text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors text-xs font-semibold">
              Facebook
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
