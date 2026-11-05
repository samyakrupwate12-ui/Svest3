import BrandLogo from '../components/BrandLogo';
import { Link } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Briefcase,
  GraduationCap,
  TrendingUp,
  ShieldCheck,
  Users,
  CheckCircle,
  BarChart3,
  Landmark,
  FileText,
  Star,
} from 'lucide-react';

export default function NismCertifications() {
  const certifications = [
    {
      title: 'NISM Series XV – Research Analyst',
      icon: BarChart3,
      desc: 'For students and professionals interested in equity research, company analysis, valuation, and investment reports.',
      topics: [
        'Company Analysis',
        'Financial Statement Analysis',
        'Valuation Techniques',
        'Industry Research',
        'Equity Research Reports',
        'Ethics & Regulations',
      ],
      careers: ['Research Analyst', 'Equity Analyst', 'Financial Analyst'],
    },
    {
      title: 'NISM Series V-A – Mutual Fund Distributor',
      icon: Landmark,
      desc: 'For individuals who want to work in mutual fund distribution, advisory support, and wealth management.',
      topics: [
        'Mutual Fund Basics',
        'SIP & STP',
        'NAV',
        'Risk & Return',
        'Taxation',
        'Investor Services',
      ],
      careers: ['Mutual Fund Distributor', 'Relationship Manager', 'Wealth Manager'],
    },
    {
      title: 'Investment Adviser Level 1 – Series X-A',
      icon: FileText,
      desc: 'The first level for understanding investment advisory, financial planning basics, and client profiling.',
      topics: [
        'Financial Planning Basics',
        'Investment Products',
        'Risk Profiling',
        'Asset Allocation',
        'Capital Markets',
        'Regulatory Framework',
      ],
      careers: ['Investment Adviser Assistant', 'Financial Planner', 'Advisory Executive'],
    },
    {
      title: 'Investment Adviser Level 2 – Series X-B',
      icon: TrendingUp,
      desc: 'Advanced level focused on practical advisory, portfolio planning, and personal finance strategies.',
      topics: [
        'Portfolio Construction',
        'Retirement Planning',
        'Tax Planning',
        'Estate Planning',
        'Insurance Planning',
        'Advanced Strategies',
      ],
      careers: ['Investment Adviser', 'Wealth Manager', 'Financial Consultant'],
    },
    {
      title: 'Investment Adviser Level 3 – Series X-C',
      icon: Award,
      desc: 'Higher-level certification for experienced advisory and wealth management professionals.',
      topics: [
        'Advanced Wealth Management',
        'Behavioural Finance',
        'Complex Planning',
        'Practice Management',
        'Ethics',
        'Client Advisory Framework',
      ],
      careers: ['Senior Investment Adviser', 'Wealth Strategist', 'Portfolio Consultant'],
    },
    {
      title: 'NISM Series XII – Securities Markets Foundation',
      icon: BookOpen,
      desc: 'A beginner-friendly certification for understanding the basics of Indian financial markets.',
      topics: [
        'Stock Market Basics',
        'Financial Instruments',
        'Primary Markets',
        'Secondary Markets',
        'Depositories',
        'Investor Protection',
      ],
      careers: ['Finance Intern', 'Market Beginner', 'Student Learner'],
    },
  ];

  const benefits = [
    'Recognized across India’s financial industry',
    'Improves your resume and LinkedIn profile',
    'Builds practical financial market knowledge',
    'Useful for students, freshers, and professionals',
    'Required for some SEBI-regulated roles',
    'Helps you understand investments better',
  ];

  const faqs = [
    {
      q: 'Is NISM certification useful for students?',
      a: 'Yes. It helps students show practical finance knowledge beyond college subjects and can make their profile stronger for internships and placements.',
    },
    {
      q: 'Are NISM certifications mandatory?',
      a: 'Some NISM certifications are mandatory for specific SEBI-regulated roles, while others are optional but valuable for learning and career growth.',
    },
    {
      q: 'Which NISM certification should beginners start with?',
      a: 'Beginners can start with Securities Markets Foundation. Students interested in equity research can directly choose Research Analyst.',
    },
    {
      q: 'Can NISM help in getting a finance job?',
      a: 'It can improve your profile, especially for roles in research, mutual funds, advisory, wealth management, broking, and financial services.',
    },
  ];

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": "NISM Certifications Practice & Mock Tests",
    "description": "Comprehensive guide and mock tests for top SEBI-regulated NISM certifications including Series XV (Research Analyst) and Series V-A (Mutual Fund Distributor).",
    "provider": {
      "@type": "Organization",
      "name": "SVEST",
      "sameAs": "https://www.svest.in"
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white transition-colors">
      <title>NISM Certifications & Exam Preparation | SVEST</title>
      <meta name="description" content="Explore NISM certification information and preparation resources with SVEST." />
      <link rel="canonical" href="https://www.svest.in/nism-certifications" />
      <script type="application/ld+json">
        {JSON.stringify(courseSchema)}
      </script>
      <nav className="border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-950/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-blue-500">
            <BrandLogo />
          </Link>

          <div className="flex items-center gap-5 text-sm">
            <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              Home
            </Link>
            <Link to="/about" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              About
            </Link>
            <Link to="/dashboard" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              Dashboard
            </Link>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/60 via-white to-white dark:from-blue-600/20 dark:via-gray-950 dark:to-gray-950" />
        <div className="relative max-w-7xl mx-auto px-4 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300 text-sm mb-6">
            <GraduationCap size={16} />
            Financial Market Certifications
          </div>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            NISM Certifications &amp; Exam Preparation
          </h1>

          <p className="mt-6 max-w-3xl mx-auto text-gray-700 dark:text-gray-300 text-lg">
            NISM certifications help students and finance professionals build
            practical knowledge of securities markets, mutual funds, investment
            advisory, research analysis, and financial regulations.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">
              What are NISM Certifications?
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              NISM stands for National Institute of Securities Markets. It
              conducts certification exams related to India’s financial and
              securities markets. These certifications are useful for people who
              want to build a career in finance, investment advisory, mutual
              funds, equity research, broking, and wealth management.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
              They are valued because they focus on practical knowledge,
              regulations, ethics, and real-world financial market concepts.
            </p>
          </div>

          <div className="bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <ShieldCheck className="text-blue-500" />
              Why they matter
            </h3>
            <div className="space-y-3">
              {[
                'Adds credibility to your finance profile',
                'Helps in finance internships and jobs',
                'Builds practical market knowledge',
                'Useful for SEBI-regulated roles',
              ].map((item) => (
                <div key={item} className="flex gap-3 text-gray-700 dark:text-gray-300">
                  <CheckCircle className="text-green-500 shrink-0" size={20} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-100/50 dark:bg-gray-900/50 border-y border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold text-center mb-4">
            Why Choose a NISM Certification?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-center max-w-2xl mx-auto mb-10">
            NISM certifications are useful for building a strong foundation in
            finance and showing employers that you understand industry concepts.
          </p>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: Award,
                title: 'Industry Recognition',
                text: 'Recognized by many banks, brokers, mutual fund companies, and financial institutions.',
              },
              {
                icon: Briefcase,
                title: 'Career Growth',
                text: 'Helpful for roles in research, advisory, mutual funds, wealth management, and broking.',
              },
              {
                icon: BookOpen,
                title: 'Practical Learning',
                text: 'Covers real concepts like markets, products, regulations, risk, and ethics.',
              },
              {
                icon: Star,
                title: 'Resume Value',
                text: 'Makes your profile stronger as a student, fresher, or finance professional.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:border-blue-500/50 transition"
                >
                  <Icon className="text-blue-500 mb-4" size={30} />
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-4">
          Popular NISM Certifications
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-center max-w-2xl mx-auto mb-12">
          These certifications are commonly chosen by students and professionals
          who want to enter India’s financial services industry.
        </p>

        <div className="grid lg:grid-cols-2 gap-6">
          {certifications.map((cert) => {
            const Icon = cert.icon;
            return (
              <div
                key={cert.title}
                className="bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:border-blue-500/50 transition"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-blue-500/10 p-3 rounded-xl">
                    <Icon className="text-blue-500" size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{cert.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
                      {cert.desc}
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <h4 className="font-semibold mb-3 text-blue-700 dark:text-blue-300">
                    What you learn
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {cert.topics.map((topic) => (
                      <div
                        key={topic}
                        className="flex gap-2 text-sm text-gray-700 dark:text-gray-300"
                      >
                        <CheckCircle
                          className="text-green-500 shrink-0"
                          size={16}
                        />
                        {topic}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <h4 className="font-semibold mb-3 text-blue-700 dark:text-blue-300">
                    Career options
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {cert.careers.map((career) => (
                      <span
                        key={career}
                        className="px-3 py-1 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm"
                      >
                        {career}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-gray-100/50 dark:bg-gray-900/50 border-y border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold text-center mb-10">
            Who Should Pursue NISM Certifications?
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: GraduationCap,
                title: 'Students',
                text: 'To build finance knowledge and stand out before placements.',
              },
              {
                icon: Users,
                title: 'MBA & Finance Learners',
                text: 'To connect classroom concepts with actual market practices.',
              },
              {
                icon: Briefcase,
                title: 'Professionals',
                text: 'To upskill and move into finance, advisory, and market roles.',
              },
              {
                icon: TrendingUp,
                title: 'Investors',
                text: 'To understand markets, risk, products, and regulations better.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 text-center"
                >
                  <Icon className="text-blue-500 mx-auto mb-4" size={34} />
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Benefits of Becoming NISM Certified
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              NISM certifications can add value to your career by improving
              your knowledge, confidence, and professional credibility.
            </p>

            <div className="space-y-3">
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex gap-3 bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4"
                >
                  <CheckCircle className="text-green-500 shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600/20 to-gray-900 border border-blue-500/20 rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-4">
              Career Paths After NISM
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              Depending on the certification, NISM can support career paths in:
            </p>

            <div className="grid sm:grid-cols-2 gap-3">
              {[
                'Equity Research',
                'Investment Advisory',
                'Mutual Fund Distribution',
                'Wealth Management',
                'Financial Planning',
                'Stock Broking',
                'Portfolio Support',
                'Compliance Roles',
              ].map((role) => (
                <div
                  key={role}
                  className="bg-gray-50/70 dark:bg-gray-950/70 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-gray-700 dark:text-gray-300"
                >
                  {role}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-100/50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-5xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold text-center mb-10">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl p-6"
              >
                <h3 className="font-semibold text-lg mb-2">{faq.q}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-500 text-xs sm:text-sm">
          <div>
            © {new Date().getFullYear()} SVEST. Learn financial certifications with confidence.
          </div>
          <div className="flex gap-4 font-semibold text-gray-400 dark:text-gray-550">
            <Link to="/" className="hover:text-blue-500 transition-colors">SVEST Home</Link>
            <span>&middot;</span>
            <Link to="/about" className="hover:text-blue-500 transition-colors">About SVEST</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
