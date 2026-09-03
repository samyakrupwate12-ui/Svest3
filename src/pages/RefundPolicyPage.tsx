import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import LegalFooter from '../components/legal/LegalFooter';
import { RotateCcw, ArrowLeft, Mail } from 'lucide-react';

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors flex flex-col justify-between">
      <title>Refund & Cancellation Policy | SVEST</title>
      <meta name="description" content="SVEST Refund & Cancellation Policy - Information regarding refund eligibility, cancellation conditions, and billing." />
      <link rel="canonical" href="https://www.svest.in/refund-policy" />

      <Navbar title="Refund Policy" />

      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="w-16 h-16 mx-auto mb-6 bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400">
          <RotateCcw size={32} />
        </div>

        <h1 className="text-3xl sm:text-4xl font-black mb-4 tracking-tight">Refund &amp; Cancellation Policy</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-xl mx-auto leading-relaxed">
          Refund eligibility, cancellation conditions, and applicable timeframes are evaluated per product guidelines at checkout. Please review our policy guidelines below.
        </p>

        <div className="bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8 text-left mb-8 max-w-xl mx-auto space-y-4">
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-2">Digital Learning Products</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Because SVEST provides immediate digital access upon successful payment confirmation, cancellation or refund eligibility is subject to the specific product terms specified at the time of purchase.
            </p>
          </div>

          <div className="pt-3 border-t border-gray-150 dark:border-gray-800">
            <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-1">Billing Assistance</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              If you experienced a transaction failure, duplicate charge, or have questions about your billing, please email us directly with your payment reference at{' '}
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
            href="mailto:samyakrupwate12@gmail.com?subject=SVEST%20Refund%20Query"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors shadow-xs"
          >
            <Mail size={16} /> Contact Support
          </a>
        </div>
      </main>

      <LegalFooter />
    </div>
  );
}
