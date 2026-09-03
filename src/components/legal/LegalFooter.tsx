import { Link } from 'react-router-dom';
import { TrendingUp, Mail } from 'lucide-react';

export default function LegalFooter() {
  const handleContactClick = () => {
    // If on a page with #contact, smooth scroll, otherwise open mailto
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = 'mailto:samyakrupwate12@gmail.com';
    }
  };

  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-900/30 transition-colors mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-gray-200/80 dark:border-gray-800/80">
          {/* SVEST Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center group-hover:bg-blue-500 transition-colors">
                <TrendingUp size={16} className="text-white" />
              </div>
              <span className="font-extrabold text-gray-900 dark:text-white text-lg tracking-tight">SVEST</span>
            </Link>
            <p className="text-gray-500 dark:text-gray-400 text-xs text-center md:text-left">
              Independent examination-preparation &amp; learning resources.
            </p>
          </div>

          {/* Contact / Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="mailto:samyakrupwate12@gmail.com"
              title="Email SVEST"
              className="text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <Mail size={18} />
            </a>
            <a
              href="https://www.linkedin.com/company/svest/"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
              className="text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>

        {/* Legal Navigation Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          {/* Copyright notice as requested: © 2026 SVEST | All Rights Reserved. */}
          <div className="text-gray-600 dark:text-gray-400 font-medium text-center sm:text-left">
            &copy; 2026 SVEST | All Rights Reserved.
          </div>

          <nav aria-label="Legal footer links" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-medium text-gray-500 dark:text-gray-400">
            <Link
              to="/terms-and-conditions"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              to="/privacy-policy"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/copyright-disclaimer"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Copyright &amp; Disclaimer
            </Link>
            <Link
              to="/refund-policy"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Refund &amp; Cancellation Policy
            </Link>
            <button
              type="button"
              onClick={handleContactClick}
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Contact Us
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
