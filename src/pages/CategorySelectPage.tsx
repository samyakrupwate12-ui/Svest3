import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { BookOpen, ChartBar as BarChart2, TrendingUp, GraduationCap, ChevronRight } from 'lucide-react';

// This list is intentionally data-driven — adding CFA, Banking, SSC, etc.
// later only means adding an entry here (or, eventually, reading them from
// a `categories` table). No layout changes needed.
interface Category {
  id: string;
  emoji: string;
  name: string;
  description: string;
  features: { icon: typeof BookOpen; label: string }[];
  available: boolean;
  onSelect: (navigate: ReturnType<typeof useNavigate>) => void;
}

const categories: Category[] = [
  {
    id: 'cat',
    emoji: '📘',
    name: 'CAT',
    description: 'Daily Sprint, Mock Tests & Analytics for CAT preparation.',
    features: [
      { icon: TrendingUp, label: 'Daily Sprint' },
      { icon: BookOpen, label: 'Mock Tests' },
      { icon: BarChart2, label: 'Analytics' },
    ],
    available: true,
    onSelect: (navigate) => navigate('/cat'),
  },
  {
    id: 'nism',
    emoji: '📗',
    name: 'NISM',
    description: 'Practice Tests, Mock Tests & Study Mode for NISM certifications.',
    features: [
      { icon: BookOpen, label: 'Practice Tests' },
      { icon: TrendingUp, label: 'Mock Tests' },
      { icon: GraduationCap, label: 'Study Mode' },
    ],
    available: true,
    onSelect: (navigate) => navigate('/dashboard'),
  },
];

export default function CategorySelectPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors">
      <title>Choose Your Preparation Track | SVEST</title>
      <meta name="robots" content="noindex, nofollow" />
      <link rel="canonical" href="https://www.svest.in/select" />
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Choose Your Preparation</h1>
          <p className="text-gray-500 dark:text-gray-400">Pick a track to continue — you can switch anytime.</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => cat.available && cat.onSelect(navigate)}
              disabled={!cat.available}
              className="text-left bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-7 hover:border-blue-300 dark:hover:border-blue-700 transition-all group disabled:opacity-50 disabled:cursor-not-allowed shadow-sm dark:shadow-none"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-4xl">{cat.emoji}</span>
                {cat.available ? (
                  <ChevronRight size={20} className="text-gray-400 dark:text-gray-600 group-hover:text-blue-500 dark:group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                ) : (
                  <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full">Coming soon</span>
                )}
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{cat.name}</h2>
              <p className="text-gray-500 dark:text-gray-500 text-sm mb-5 leading-relaxed">{cat.description}</p>
              <div className="flex flex-wrap gap-3">
                {cat.features.map((f) => (
                  <span key={f.label} className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800/60 px-2.5 py-1.5 rounded-lg">
                    <f.icon size={12} />
                    {f.label}
                  </span>
                ))}
              </div>
            </button>
          ))}

          {/* Placeholder slot — shows the grid is built to scale to more categories */}
          <div className="hidden sm:flex items-center justify-center border border-dashed border-gray-300 dark:border-gray-800 rounded-2xl p-7 text-gray-400 dark:text-gray-600 text-sm">
            More categories coming soon (CFA, Banking, SSC...)
          </div>
        </div>
      </div>
    </div>
  );
}
