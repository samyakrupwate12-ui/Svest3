import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import LegalFooter from '../components/legal/LegalFooter';
import { ShieldCheck, ArrowLeft, Mail } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors flex flex-col justify-between">
      <title>Privacy Policy | SVEST</title>
      <meta name="description" content="SVEST Privacy Policy - Learn how SVEST collects, uses, stores, and protects user information." />
      <link rel="canonical" href="https://www.svest.in/privacy-policy" />

      <Navbar title="Privacy Policy" />

      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="w-16 h-16 mx-auto mb-6 bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400">
          <ShieldCheck size={32} />
        </div>

        <h1 className="text-3xl sm:text-4xl font-black mb-4 tracking-tight">Privacy Policy</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-xl mx-auto leading-relaxed">
          The comprehensive SVEST Privacy Policy details how we collect, store, handle, and safeguard your personal data and account credentials in accordance with applicable data protection laws.
        </p>

        <div className="bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8 text-left mb-8 max-w-xl mx-auto">
          <h2 className="text-base font-bold text-gray-900 dark:text-white mb-2">Notice &amp; Contact</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
            For privacy-related inquiries, data requests, or policy updates, please reach out to our team at{' '}
            <a href="mailto:samyakrupwate12@gmail.com" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
              samyakrupwate12@gmail.com
            </a>.
          </p>
          <div className="flex flex-wrap gap-3">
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
            href="mailto:samyakrupwate12@gmail.com"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors shadow-xs"
          >
            <Mail size={16} /> Contact Privacy Officer
          </a>
        </div>
      </main>

      <LegalFooter />
    </div>
  );
}
