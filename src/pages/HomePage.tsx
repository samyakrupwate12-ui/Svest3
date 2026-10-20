import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import {
  TrendingUp, Clock, BookOpen, ChevronRight,
  Mail, ArrowRight, Zap, Flame, Sun, Moon, Award, BarChart2, RefreshCw, Menu, X
} from 'lucide-react';

// CAT 2026 exam date — 29 November 2026, 09:00 IST (UTC+5:30)
const CAT_2026_DATE = new Date('2026-11-29T09:00:00+05:30');

function useCountdown(target: Date) {
  const calc = () => {
    const diff = target.getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
    const s = Math.floor(diff / 1000);
    return {
      days:    Math.floor(s / 86400),
      hours:   Math.floor((s % 86400) / 3600),
      minutes: Math.floor((s % 3600) / 60),
      seconds: s % 60,
      expired: false,
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "SVEST",
  "url": "https://www.svest.in",
  "logo": "https://www.svest.in/logo.png",
  "sameAs": [
    "https://www.youtube.com/placeholder-svest",
    "https://x.com/placeholder-svest",
    "https://www.linkedin.com/company/svest/",
    "https://www.instagram.com/placeholder-svest",
    "https://www.facebook.com/placeholder-svest"
  ]
};

// ─── CAT 2026 Countdown strip ──────────────────────────────────────────────
interface CatCountdownProps {
  navigate: (path: string) => void;
  user: unknown;
}

function CatCountdown({ navigate, user }: CatCountdownProps) {
  const { days, hours, minutes, seconds, expired } = useCountdown(CAT_2026_DATE);

  const pad = (n: number) => String(n).padStart(2, '0');

  if (expired) {
    return (
      <div className="mt-10 inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 rounded-2xl px-6 py-3">
        <span className="text-blue-700 dark:text-blue-300 font-semibold text-sm">🎓 CAT 2026 is here. Best of luck!</span>
      </div>
    );
  }

  const units = [
    { label: 'Days',    value: days },
    { label: 'Hours',   value: hours },
    { label: 'Mins',    value: minutes },
    { label: 'Secs',    value: seconds },
  ];

  return (
    <div className="mt-10 flex flex-col items-center gap-4">
      {/* Label row */}
      <div className="flex items-center gap-2 text-gray-400 dark:text-gray-500 text-xs font-semibold tracking-widest uppercase">
        <Clock size={12} />
        <span>CAT 2026 — 29 November 2026</span>
      </div>

      {/* Countdown tiles */}
      <div className="flex items-center gap-1 sm:gap-3">
        {units.map((u, i) => (
          <div key={u.label} className="flex items-center gap-1 sm:gap-3">
            <div className="flex flex-col items-center">
              <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl w-14 sm:w-16 h-14 sm:h-16 flex items-center justify-center">
                <span className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tabular-nums leading-none">
                  {pad(u.value)}
                </span>
              </div>
              <span className="mt-1.5 text-[10px] font-semibold text-gray-400 dark:text-gray-600 tracking-widest uppercase">
                {u.label}
              </span>
            </div>
            {i < units.length - 1 && (
              <span className="hidden sm:inline text-gray-300 dark:text-gray-700 font-bold text-xl mb-5 select-none">:</span>
            )}
          </div>
        ))}
      </div>

      {/* Supporting line + CTA */}
      <p className="text-gray-500 dark:text-gray-500 text-xs">
        Every day counts.{' '}
        <button
          onClick={() => navigate(user ? '/select' : '/login')}
          className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
        >
          Start preparing today →
        </button>
      </p>
    </div>
  );
}



export default function HomePage() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setMobileNavOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  return (
    <div className="min-h-screen min-w-0 bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors">
      <title>SVEST | CAT & NISM Preparation Platform</title>
      <meta name="description" content="SVEST is an exam preparation platform for CAT and NISM with daily practice, CAT PYQs, mock-style tests and preparation resources." />
      <link rel="canonical" href="https://www.svest.in/" />
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>

      {/* Navbar */}
      <nav className="bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-gray-200/70 dark:border-gray-800/50 sticky top-0 z-50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3">
          <div className="flex shrink-0 items-center gap-3">
            <img src="/logo.png" alt="SVEST" className="w-9 h-9 rounded-xl object-cover" />
            <span className="font-bold text-gray-900 dark:text-white text-lg tracking-tight">SVEST</span>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => navigate('/about')}
              className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              About
            </button>
            <button
              onClick={() => navigate('/learn')}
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
          <div className="flex sm:hidden items-center gap-2">
            <button onClick={toggleTheme} aria-label="Toggle theme" className="h-11 w-11 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-800">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button onClick={() => setMobileNavOpen(!mobileNavOpen)} aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileNavOpen} aria-controls="home-mobile-menu" className="h-11 w-11 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-800">
              {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {mobileNavOpen && (
          <div id="home-mobile-menu" className="sm:hidden grid grid-cols-2 gap-2 px-4 pb-4">
            {[['About', '/about'], ['Learn', '/learn'], [user ? 'Dashboard' : 'Sign In', user ? '/select' : '/login'], ['Get Started', user ? '/select' : '/login']].map(([label, path]) => (
              <button key={label} onClick={() => { setMobileNavOpen(false); navigate(path); }} className="min-h-11 rounded-lg bg-gray-100 dark:bg-gray-800 px-3 text-sm font-semibold">{label}</button>
            ))}
          </div>
        )}
      </nav>

      {/* 1. HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50 dark:from-blue-950/30 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-28 sm:pb-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-full px-4 py-1.5 mb-8">
              <Zap size={14} className="text-blue-600 dark:text-blue-400" />
              <span className="text-blue-700 dark:text-blue-300 text-xs font-medium">🎯 CAT + NISM Preparation Platform</span>
            </div>
            <h1 className="text-[2rem] sm:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white leading-[1.1] mb-6 tracking-tight">
              Prepare Smarter for CAT & NISM
            </h1>
            <h2 className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-450 mb-4">
              CAT &amp; NISM preparation, all in one place.
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              Practice with exam-style questions, mock tests, previous-year questions, daily sprints and performance tracking designed to help you prepare smarter.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => navigate(user ? '/select' : '/login')}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-sm shadow-lg shadow-blue-600/20"
              >
                Start Preparing <ArrowRight size={16} />
              </button>
              <button
                onClick={() => document.getElementById('cat-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 bg-gray-150 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium px-8 py-3.5 rounded-xl transition-colors text-sm"
              >
                Explore CAT
              </button>
            </div>

            {/* CAT 2026 Countdown */}
            <CatCountdown navigate={navigate} user={user} />
          </div>
        </div>
      </section>

      {/* 2. PREPARE FOR CAT */}
      <section id="cat-section" className="max-w-7xl mx-auto px-4 sm:px-6 py-20 border-t border-gray-100 dark:border-gray-900">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">Prepare for CAT</h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto text-base sm:text-lg">
            Prepare across VARC, DILR and QA with structured practice, previous-year questions, daily sprints and mock tests.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* VARC Card */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-7 hover:border-blue-300 dark:hover:border-blue-700/50 transition-all shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-3xl">📘</span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">VARC</h3>
            </div>
            <ul className="space-y-3.5 mb-8">
              {['Reading Comprehension', 'Verbal Ability', 'CAT PYQs'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300 font-medium">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* DILR Card */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-7 hover:border-blue-300 dark:hover:border-blue-700/50 transition-all shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-3xl">📊</span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">DILR</h3>
            </div>
            <ul className="space-y-3.5 mb-8">
              {['Data Interpretation', 'Logical Reasoning', 'CAT PYQs'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300 font-medium">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* QA Card */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-7 hover:border-blue-300 dark:hover:border-blue-700/50 transition-all shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-3xl">📐</span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">QA</h3>
            </div>
            <ul className="space-y-3.5 mb-8">
              {['Arithmetic', 'Algebra', 'Number System', 'Geometry', 'CAT PYQs'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300 font-medium">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => navigate('/cat')}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
          >
            Explore CAT &rarr;
          </button>
        </div>
      </section>

      {/* 3. PREPARE FOR NISM */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 border-t border-gray-100 dark:border-gray-900">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">Prepare for NISM</h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto text-base sm:text-lg">
            Prepare for NISM certifications with focused practice, mock tests, study resources and performance tracking.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {[
            {
              code: 'NISM Series XV',
              title: 'Research Analyst',
              desc: 'Practice mock tests covering valuation, equity analysis, and regulations.'
            },
            {
              code: 'NISM Series V-A',
              title: 'Mutual Fund Distributor',
              desc: 'Mock exams for mutual fund operations, schemes, NAV, and advisory basics.'
            },
            {
              code: 'NISM Series X-A',
              title: 'Investment Adviser',
              desc: 'Level 1 practice for financial planning, asset allocation, and client advisory.'
            },
            {
              code: 'NISM Series VIII',
              title: 'Equity Derivatives',
              desc: 'Practice on derivatives market mechanics, futures, options, and hedging strategies.'
            }
          ].map((cert) => (
            <div
              key={cert.code}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:border-teal-500/50 transition-all shadow-sm"
            >
              <div className="text-sm font-extrabold text-teal-650 dark:text-teal-400 mb-1">{cert.code}</div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{cert.title}</h3>
              <p className="text-gray-500 dark:text-gray-450 text-xs leading-relaxed">{cert.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => navigate('/nism-certifications')}
            className="inline-flex items-center gap-2 bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-gray-900 font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
          >
            Explore NISM &rarr;
          </button>
        </div>
      </section>

      {/* 4. EVERYTHING YOU NEED TO PREPARE */}
      <section className="bg-gray-50 dark:bg-gray-900/40 border-y border-gray-200 dark:border-gray-800 py-20 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">
              Everything You Need to Prepare
            </h2>
            <p className="text-gray-500 dark:text-gray-405 max-w-xl mx-auto text-base">
              A comprehensive toolset engineered to maximize your preparation quality.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: BookOpen,
                title: 'Practice Questions',
                desc: 'Build concepts through focused practice.',
                color: 'text-blue-600 dark:text-blue-400',
                bg: 'bg-blue-50 dark:bg-blue-950/50',
                link: '/cat',
                linkText: 'Start practice sessions'
              },
              {
                icon: Award,
                title: 'Mock Tests',
                desc: 'Experience realistic exam-style tests.',
                color: 'text-teal-600 dark:text-teal-400',
                bg: 'bg-teal-50 dark:bg-teal-950/50',
                link: '/nism-certifications',
                linkText: 'Explore NISM certifications'
              },
              {
                icon: Flame,
                title: 'Daily Sprint',
                desc: 'Stay consistent with focused daily practice.',
                color: 'text-amber-600 dark:text-amber-405',
                bg: 'bg-amber-50 dark:bg-amber-950/50',
                link: '/cat',
                linkText: 'Start your CAT Daily Sprint'
              },
              {
                icon: Clock,
                title: 'CAT PYQs',
                desc: 'Practice previous-year CAT questions.',
                color: 'text-purple-650 dark:text-purple-400',
                bg: 'bg-purple-50 dark:bg-purple-950/50',
                link: '/cat/pyqs',
                linkText: 'Practise CAT previous year questions'
              },
              {
                icon: BarChart2,
                title: 'Performance Tracking',
                desc: 'Track scores, attempts and progress.',
                color: 'text-green-600 dark:text-green-400',
                bg: 'bg-green-50 dark:bg-green-950/50'
              },
              {
                icon: RefreshCw,
                title: 'Retake & Improve',
                desc: 'Reattempt tests and improve your performance.',
                color: 'text-cyan-600 dark:text-cyan-400',
                bg: 'bg-cyan-50 dark:bg-cyan-950/50'
              }
            ].map((f) => (
              <div
                key={f.title}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:shadow-md dark:hover:shadow-none transition-all flex flex-col justify-between"
              >
                <div>
                  <div className={`w-11 h-11 ${f.bg} rounded-xl flex items-center justify-center mb-4`}>
                    <f.icon size={20} className={f.color} />
                  </div>
                  <h3 className="text-gray-950 dark:text-white font-bold text-base mb-2">{f.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed">{f.desc}</p>
                </div>
                {'link' in f && f.link && (
                  <button
                    onClick={() => navigate(f.link)}
                    className="mt-4 text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline flex items-center gap-1 cursor-pointer self-start"
                  >
                    {f.linkText} &rarr;
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. STATS */}
      <section className="border-b border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/20 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: '200+', label: 'Students' },
            { value: '1000+', label: 'Practice Questions' },
            { value: 'CAT + NISM', label: 'Supported Exams' },
            { value: '10+', label: 'Preparation Modules' }
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-black text-blue-600 dark:text-blue-400 mb-1">{stat.value}</div>
              <div className="text-gray-500 dark:text-gray-450 text-xs sm:text-sm font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CONTACT US */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">Contact Us</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-10 text-sm">
            For feedback, support, collaborations, or suggestions, connect with us.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <a
              href="mailto:samyakrupwate12@gmail.com"
              className="flex items-center gap-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 hover:border-blue-300 dark:hover:border-blue-700/50 transition-all group shadow-sm"
            >
              <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950 border border-blue-100 dark:border-blue-900 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Mail size={20} className="text-blue-600 dark:text-blue-400" />
              </div>
              <div className="text-left min-w-0">
                <div className="text-gray-900 dark:text-white font-bold text-sm">Email</div>
                <div className="text-gray-500 dark:text-gray-400 text-xs truncate">samyakrupwate12@gmail.com</div>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/company/svest/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 hover:border-blue-300 dark:hover:border-blue-700/50 transition-all group shadow-sm"
            >
              <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950 border border-blue-100 dark:border-blue-900 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600 dark:text-blue-400">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </div>
              <div className="text-left min-w-0">
                <div className="text-gray-900 dark:text-white font-bold text-sm">LinkedIn</div>
                <div className="text-gray-500 dark:text-gray-400 text-xs truncate">Follow SVEST on LinkedIn</div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/30 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
                <TrendingUp size={14} className="text-white" />
              </div>
              <span className="font-extrabold text-gray-900 dark:text-white text-base tracking-tight">SVEST</span>
            </div>
            <p className="text-gray-500 dark:text-gray-550 text-xs text-center md:text-left mt-1">Exam preparation for CAT &amp; NISM.</p>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-3 sm:gap-6 text-xs font-semibold text-gray-500 dark:text-gray-400">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Home</button>
            <button onClick={() => navigate('/cat')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">CAT</button>
            <button onClick={() => navigate('/learn')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Learn</button>
            <button onClick={() => navigate('/nism-certifications')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">NISM</button>
            <button onClick={() => navigate('/terms-and-conditions')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Terms</button>
            <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Contact</button>
          </div>

          <div className="flex items-center gap-4">
            <a href="mailto:samyakrupwate12@gmail.com" title="Email" className="text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
              <Mail size={18} />
            </a>
            <a href="https://www.linkedin.com/company/svest/" target="_blank" rel="noopener noreferrer" title="LinkedIn" className="text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-6 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-gray-150 dark:border-gray-900 pt-6 text-xs text-gray-500 dark:text-gray-500">
          <p className="text-[11px]">&copy; 2026 SVEST. All rights reserved.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <button onClick={() => navigate('/terms-and-conditions')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Terms &amp; Conditions</button>
            <span>&middot;</span>
            <button onClick={() => navigate('/privacy-policy')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Privacy Policy</button>
            <span>&middot;</span>
            <button onClick={() => navigate('/copyright-disclaimer')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Copyright &amp; Disclaimer</button>
            <span>&middot;</span>
            <button onClick={() => navigate('/refund-policy')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Refund Policy</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
