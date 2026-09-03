import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import LegalFooter from '../components/legal/LegalFooter';
import { Copyright, ArrowLeft, Mail } from 'lucide-react';

export default function CopyrightDisclaimerPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors flex flex-col justify-between">
      <title>Copyright & Disclaimer | SVEST</title>
      <meta name="description" content="SVEST Copyright, Intellectual Property & Examination Disclaimer Notice." />
      <link rel="canonical" href="https://www.svest.in/copyright-disclaimer" />

      <Navbar title="Copyright & Disclaimer" />

      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="w-16 h-16 mx-auto mb-6 bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400">
          <Copyright size={32} />
        </div>

        <h1 className="text-3xl sm:text-4xl font-black mb-4 tracking-tight">Copyright &amp; Disclaimer</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-xl mx-auto leading-relaxed">
          Intellectual property ownership guidelines, examination disclaimers, and proprietary content notices for SVEST.
        </p>

        <div className="bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8 text-left mb-8 max-w-xl mx-auto space-y-4">
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-2">Original Content &amp; Fair Use</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              All proprietary mock tests, original solutions, explanations, Daily Sprint features, and design assets are the intellectual property of SVEST (&copy; 2026). CAT Previous Year Questions and official NISM titles remain the property of their respective official bodies.
            </p>
          </div>

          <div className="pt-3 border-t border-gray-150 dark:border-gray-800">
            <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-1">Copyright Inquiries</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              For licensing, rights inquiries, or intellectual property verification, contact our legal desk at{' '}
              <a href="mailto:samyakrupwate12@gmail.com" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
                samyakrupwate12@gmail.com
              </a>.
            </p>
            <Link
              to="/terms-and-conditions"
              className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
            >
              <ArrowLeft size={14} /> Back to Terms &amp; Conditions
            </Link>
          </div>
        </div>

        <div>
          <a
            href="mailto:samyakrupwate12@gmail.com?subject=SVEST%20Copyright%20Query"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors shadow-xs"
          >
            <Mail size={16} /> Contact Legal Desk
          </a>
        </div>
      </main>

      <LegalFooter />
    </div>
  );
}
