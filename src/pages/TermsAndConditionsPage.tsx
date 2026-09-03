import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import LegalHeader from '../components/legal/LegalHeader';
import TableOfContents, { type TocItem } from '../components/legal/TableOfContents';
import LegalSection from '../components/legal/LegalSection';
import BackToTop from '../components/legal/BackToTop';
import LegalFooter from '../components/legal/LegalFooter';
import {
  ShieldAlert,
  ArrowRight,
  ExternalLink,
  Mail,
  AlertCircle,
  CheckCircle2,
  FileText,
  Info,
} from 'lucide-react';

export const TOC_ITEMS: TocItem[] = [
  { id: 'acceptance-of-terms', number: 1, title: 'Acceptance of Terms' },
  { id: 'about-svest', number: 2, title: 'About SVEST' },
  { id: 'eligibility', number: 3, title: 'Eligibility' },
  { id: 'user-accounts', number: 4, title: 'User Accounts' },
  { id: 'services-and-content', number: 5, title: 'Services & Content' },
  { id: 'nism-services', number: 6, title: 'NISM Services' },
  { id: 'cat-services', number: 7, title: 'CAT Services' },
  { id: 'cat-previous-year-questions', number: 8, title: 'CAT Previous Year Questions' },
  { id: 'payments-and-purchases', number: 9, title: 'Payments & Purchases' },
  { id: 'access-period', number: 10, title: 'Access Period' },
  { id: 'refunds-and-cancellations', number: 11, title: 'Refunds & Cancellations' },
  { id: 'acceptable-use', number: 12, title: 'Acceptable Use' },
  { id: 'intellectual-property', number: 13, title: 'Intellectual Property' },
  { id: 'third-party-content-and-links', number: 14, title: 'Third-Party Content & Links' },
  { id: 'accuracy-of-information', number: 15, title: 'Accuracy of Information' },
  { id: 'examination-disclaimer', number: 16, title: 'Examination Disclaimer' },
  { id: 'service-availability', number: 17, title: 'Service Availability' },
  { id: 'account-suspension-and-termination', number: 18, title: 'Account Suspension & Termination' },
  { id: 'limitation-of-liability', number: 19, title: 'Limitation of Liability' },
  { id: 'indemnification', number: 20, title: 'Indemnification' },
  { id: 'privacy', number: 21, title: 'Privacy' },
  { id: 'changes-to-terms', number: 22, title: 'Changes to Terms' },
  { id: 'governing-law', number: 23, title: 'Governing Law' },
  { id: 'contact-us', number: 24, title: 'Contact Us' },
];

export default function TermsAndConditionsPage() {
  const navigate = useNavigate();
  const [activeId, setActiveId] = useState<string>(TOC_ITEMS[0].id);

  // Active section tracking on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = TOC_ITEMS.length - 1; i >= 0; i--) {
        const item = TOC_ITEMS[i];
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(item.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleContactClick = () => {
    // Uses SVEST existing contact mechanism
    window.location.href = 'mailto:samyakrupwate12@gmail.com?subject=SVEST%20Terms%20Inquiry';
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors">
      {/* SEO Tags */}
      <title>Terms &amp; Conditions | SVEST</title>
      <meta
        name="description"
        content="Please read the SVEST Terms & Conditions carefully before accessing or using our examination-preparation and educational platform."
      />
      <link rel="canonical" href="https://www.svest.in/terms-and-conditions" />

      {/* Existing SVEST Header */}
      <Navbar title="Terms & Conditions" />

      {/* Dedicated Legal Header */}
      <LegalHeader
        title="Terms & Conditions"
        subtitle="Please read these terms carefully before accessing or using SVEST."
        effectiveDate="September 2026"
        badgeText="User Agreement"
        lastUpdated="September 2026"
      />

      {/* Main Content Layout with Sticky TOC */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Table of Contents Column (Sticky on Desktop, Collapsible on Mobile) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 z-20">
            <TableOfContents
              items={TOC_ITEMS}
              activeId={activeId}
              onItemClick={(id) => setActiveId(id)}
            />
          </aside>

          {/* Legal Content Column (Max width ~900-1000px overall) */}
          <article className="lg:col-span-8 min-w-0">
            
            {/* 1. ACCEPTANCE OF TERMS */}
            <LegalSection id="acceptance-of-terms" number={1} title="Acceptance of Terms">
              <p>
                By accessing, browsing, registering on, or using the SVEST website, application, products, services, study materials, mock tests, or other resources, you agree to be bound by these Terms &amp; Conditions.
              </p>
              <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 text-amber-900 dark:text-amber-200 text-sm">
                <strong>Important Notice:</strong> If you do not agree with these Terms &amp; Conditions, you should not access or use SVEST.
              </div>
              <p>
                These Terms apply to all users of the platform, including visitors, registered users, and users who purchase or access paid services.
              </p>
            </LegalSection>

            {/* 2. ABOUT SVEST */}
            <LegalSection id="about-svest" number={2} title="About SVEST">
              <p>
                SVEST is an independent educational platform providing examination-preparation and learning resources.
              </p>
              <p>SVEST may provide resources related to:</p>
              <ul className="list-disc list-outside pl-5 space-y-1.5 marker:text-blue-500">
                <li>NISM examination preparation</li>
                <li>NISM Daily Sprint</li>
                <li>CAT preparation</li>
                <li>CAT Daily Sprint</li>
                <li>CAT Mock Tests</li>
                <li>CAT Previous Year Questions</li>
                <li>Practice questions</li>
                <li>Study materials</li>
                <li>Revision resources</li>
                <li>Solutions and explanations</li>
                <li>Performance analysis</li>
                <li>Other educational resources</li>
              </ul>
              <p>
                SVEST's services are designed to support learning and examination preparation.
              </p>
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 text-sm">
                <span className="font-semibold text-gray-900 dark:text-white">Outcome Disclaimer:</span> Use of SVEST does not guarantee any specific score, percentile, rank, admission, certification, employment, or career outcome.
              </div>
            </LegalSection>

            {/* 3. ELIGIBILITY */}
            <LegalSection id="eligibility" number={3} title="Eligibility">
              <p>
                Users must provide accurate information when creating an account or purchasing a service.
              </p>
              <p>
                By using SVEST, you confirm that you have the legal capacity to enter into these Terms &amp; Conditions.
              </p>
              <p>
                If you are below the applicable age of majority, use of paid services should be undertaken with the involvement or consent of a parent or legal guardian where required by applicable law.
              </p>
            </LegalSection>

            {/* 4. USER ACCOUNTS */}
            <LegalSection id="user-accounts" number={4} title="User Accounts">
              <p>
                Certain SVEST services may require an account.
              </p>
              <p>Users agree to:</p>
              <ul className="list-disc list-outside pl-5 space-y-1.5 marker:text-blue-500">
                <li>Provide accurate information</li>
                <li>Keep account information updated</li>
                <li>Maintain the confidentiality of login credentials</li>
                <li>Not share paid account access without authorization</li>
                <li>Not allow unauthorized persons to use their account</li>
                <li>Notify SVEST of suspected unauthorized access</li>
              </ul>
              <p>
                Users are responsible for activity conducted through their account.
              </p>
              <p>
                SVEST may suspend or terminate accounts involved in misuse, fraud, unauthorized access, or violation of these Terms.
              </p>
            </LegalSection>

            {/* 5. SERVICES & CONTENT */}
            <LegalSection id="services-and-content" number={5} title="Services & Content">
              <p>
                SVEST may provide free and paid educational resources.
              </p>
              <p>Services may include:</p>
              <ul className="list-disc list-outside pl-5 space-y-1.5 marker:text-blue-500">
                <li>Mock tests</li>
                <li>Practice questions</li>
                <li>Daily preparation programs</li>
                <li>Study notes</li>
                <li>Flashcards</li>
                <li>Explanations</li>
                <li>Solutions</li>
                <li>Performance reports</li>
                <li>Revision material</li>
                <li>Other educational content</li>
              </ul>
              <p>
                SVEST reserves the right to modify, update, replace, suspend, or discontinue any feature, service, or content.
              </p>
              <p>
                Where changes are made, SVEST will make reasonable efforts to maintain the quality and usefulness of its services.
              </p>
            </LegalSection>

            {/* 6. NISM SERVICES */}
            <LegalSection id="nism-services" number={6} title="NISM Services">
              <p>
                SVEST may provide NISM examination-preparation resources, including practice questions, mock tests, study resources, and Daily Sprint programs.
              </p>
              <p>
                NISM-related resources provided by SVEST are intended for educational and preparation purposes.
              </p>
              <div className="p-4 rounded-xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-150 dark:border-blue-900/60 text-sm space-y-2">
                <p className="font-semibold text-blue-900 dark:text-blue-200">
                  Non-Affiliation Notice:
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  SVEST is an independent educational platform and is not affiliated with, endorsed by, sponsored by, or officially associated with the National Institute of Securities Markets (NISM), unless explicitly stated otherwise.
                </p>
              </div>
              <p>
                NISM's official study material and intellectual property remain the property of NISM or their respective rights holders.
              </p>
              <p>
                SVEST's independently created questions, explanations, analysis, presentation, Daily Sprint content, and other original materials remain the property of SVEST.
              </p>
            </LegalSection>

            {/* 7. CAT SERVICES */}
            <LegalSection id="cat-services" number={7} title="CAT Services">
              <p>
                SVEST may provide CAT preparation resources including:
              </p>
              <ul className="list-disc list-outside pl-5 space-y-1.5 marker:text-blue-500">
                <li>CAT Daily Sprint</li>
                <li>CAT Mock Tests</li>
                <li>Practice questions</li>
                <li>CAT PYQs</li>
                <li>Solutions</li>
                <li>Explanations</li>
                <li>Performance analysis</li>
                <li>Revision resources</li>
              </ul>
              <p>
                These services are independently developed educational resources.
              </p>
              <div className="p-4 rounded-xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-150 dark:border-blue-900/60 text-sm space-y-2">
                <p className="font-semibold text-blue-900 dark:text-blue-200">
                  Independence &amp; Non-Affiliation:
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  SVEST is not affiliated with, endorsed by, sponsored by, or officially associated with the Indian Institutes of Management (IIMs) or the CAT examination authority unless explicitly stated otherwise.
                </p>
              </div>
            </LegalSection>

            {/* 8. CAT PREVIOUS YEAR QUESTIONS */}
            <LegalSection id="cat-previous-year-questions" number={8} title="CAT Previous Year Questions">
              <p>
                CAT Previous Year Questions provided on SVEST are made available for educational, reference, and examination-preparation purposes.
              </p>
              <p>
                SVEST does not claim ownership of original CAT examination questions or official examination materials.
              </p>
              <p>
                Where SVEST provides original solutions, explanations, classifications, analysis, presentation, or other independently created supporting content, those original elements belong to SVEST.
              </p>
              <p className="font-medium text-gray-800 dark:text-gray-200">
                Users must not represent SVEST's CAT PYQ content as official CAT or IIM material.
              </p>
            </LegalSection>

            {/* 9. PAYMENTS & PURCHASES */}
            <LegalSection id="payments-and-purchases" number={9} title="Payments & Purchases">
              <p>
                Certain SVEST services may require payment.
              </p>
              <p>Before completing a purchase, users should review:</p>
              <ul className="list-disc list-outside pl-5 space-y-1.5 marker:text-blue-500">
                <li>Product description</li>
                <li>Pricing</li>
                <li>Access period</li>
                <li>Included features</li>
                <li>Applicable refund/cancellation terms</li>
              </ul>
              <p>
                Prices displayed on SVEST may be changed from time to time.
              </p>
              <p>
                Any applicable taxes or payment-processing charges will be handled according to the information displayed during checkout.
              </p>
              <p>
                A purchase is considered completed once payment has been successfully processed and confirmed.
              </p>
            </LegalSection>

            {/* 10. ACCESS PERIOD */}
            <LegalSection id="access-period" number={10} title="Access Period">
              <p>
                Access to paid products is provided according to the access period specified for the particular product at the time of purchase.
              </p>
              <p>
                Different products may have different access periods.
              </p>
              <p>
                Access may expire automatically at the end of the applicable period.
              </p>
              <p>
                SVEST does not guarantee lifetime access unless the product is explicitly described as providing lifetime access.
              </p>
            </LegalSection>

            {/* 11. REFUNDS & CANCELLATIONS */}
            <LegalSection id="refunds-and-cancellations" number={11} title="Refunds & Cancellations">
              <p>
                Refund eligibility, cancellation conditions, and applicable time periods will be governed by SVEST's Refund &amp; Cancellation Policy.
              </p>
              
              {/* Prominent CTA Link per requirements */}
              <div className="my-5 p-5 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-bold text-gray-900 dark:text-white text-sm">Dedicated Refund Policy</div>
                  <div className="text-xs text-gray-600 dark:text-gray-300">
                    Review specific cancellation timeframes, eligibility criteria, and digital product rules.
                  </div>
                </div>
                <Link
                  to="/refund-policy"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-xs flex-shrink-0"
                >
                  <span>View Refund &amp; Cancellation Policy</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              <p>
                Do not duplicate potentially conflicting refund terms on this page.
              </p>
              <p>
                The Terms &amp; Conditions page should always defer to the latest published Refund &amp; Cancellation Policy for detailed refund rules.
              </p>
            </LegalSection>

            {/* 12. ACCEPTABLE USE */}
            <LegalSection id="acceptable-use" number={12} title="Acceptable Use">
              <p>
                Users may use SVEST only for lawful educational and personal purposes.
              </p>
              <p className="font-semibold text-gray-900 dark:text-white">
                Users must not:
              </p>
              <ul className="list-disc list-outside pl-5 space-y-1.5 marker:text-red-500 text-gray-700 dark:text-gray-300">
                <li>Copy or redistribute proprietary SVEST content</li>
                <li>Share paid account credentials</li>
                <li>Sell or resell SVEST content</li>
                <li>Upload SVEST content to third-party platforms</li>
                <li>Record paid tests or learning sessions for redistribution</li>
                <li>Attempt to bypass access controls</li>
                <li>Reverse engineer the platform</li>
                <li>Interfere with platform security</li>
                <li>Use automated systems to abuse or overload the service</li>
                <li>Create competing products using substantial portions of SVEST proprietary content</li>
                <li>Misrepresent SVEST content as official NISM, CAT, or IIM material</li>
                <li>Use the platform for unlawful purposes</li>
              </ul>
              <p>
                SVEST reserves the right to take appropriate action against misuse.
              </p>
            </LegalSection>

            {/* 13. INTELLECTUAL PROPERTY */}
            <LegalSection id="intellectual-property" number={13} title="Intellectual Property">
              <p>
                SVEST owns or has the necessary rights to its original platform content, including:
              </p>
              <ul className="list-disc list-outside pl-5 space-y-1.5 marker:text-blue-500">
                <li>Original questions</li>
                <li>Mock tests</li>
                <li>Solutions</li>
                <li>Explanations</li>
                <li>Daily Sprint content</li>
                <li>Study resources created by SVEST</li>
                <li>Graphics</li>
                <li>Designs</li>
                <li>Videos</li>
                <li>Presentations</li>
                <li>Website content</li>
                <li>Software</li>
                <li>User-interface elements</li>
                <li>Databases</li>
                <li>Compilations</li>
                <li>Other original educational resources</li>
              </ul>
              <p>
                Nothing in these Terms transfers ownership of SVEST intellectual property to the user.
              </p>
              <p>
                Users receive a limited, non-exclusive, non-transferable right to access purchased content for personal educational use during the applicable access period.
              </p>
            </LegalSection>

            {/* 14. THIRD-PARTY CONTENT & LINKS */}
            <LegalSection id="third-party-content-and-links" number={14} title="Third-Party Content & Links">
              <p>
                SVEST may reference or link to third-party websites, examination authorities, educational institutions, or other external resources.
              </p>
              <p>
                Third-party content remains the property of its respective owners.
              </p>
              <p>
                SVEST does not control or guarantee the accuracy, availability, security, or content of third-party websites.
              </p>
              <p>
                Users should review the applicable terms and privacy policies of third-party services.
              </p>
            </LegalSection>

            {/* 15. ACCURACY OF INFORMATION */}
            <LegalSection id="accuracy-of-information" number={15} title="Accuracy of Information">
              <p>
                SVEST makes reasonable efforts to provide useful and accurate educational information.
              </p>
              <p>
                However, SVEST does not guarantee that all information will always be:
              </p>
              <ul className="list-disc list-outside pl-5 space-y-1.5 marker:text-blue-500">
                <li>Complete</li>
                <li>Current</li>
                <li>Accurate</li>
                <li>Error-free</li>
                <li>Suitable for every user's circumstances</li>
              </ul>
              <p>
                Examination dates, syllabi, eligibility requirements, fees, rules, and other official information may change.
              </p>
              <p>
                Users should verify important examination-related information through the relevant official authority.
              </p>
            </LegalSection>

            {/* 16. EXAMINATION DISCLAIMER */}
            <LegalSection id="examination-disclaimer" number={16} title="Examination Disclaimer">
              <p>
                SVEST is an independent preparation platform.
              </p>
              <p>
                Mock tests, practice questions, Daily Sprint programs, analysis, and other educational resources are designed to assist preparation and should not be treated as guarantees of actual examination performance.
              </p>
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-sm space-y-2">
                <div className="font-semibold text-gray-900 dark:text-white">SVEST does not guarantee:</div>
                <ul className="list-disc list-outside pl-5 space-y-1 marker:text-amber-500 text-gray-600 dark:text-gray-300">
                  <li>Examination success</li>
                  <li>A specific score</li>
                  <li>A specific percentile</li>
                  <li>A specific rank</li>
                  <li>Admission to any institution</li>
                  <li>NISM certification</li>
                  <li>Employment or career outcomes</li>
                </ul>
              </div>
            </LegalSection>

            {/* 17. SERVICE AVAILABILITY */}
            <LegalSection id="service-availability" number={17} title="Service Availability">
              <p>
                SVEST aims to maintain reliable access to its platform but does not guarantee uninterrupted or error-free service.
              </p>
              <p>Temporary interruptions may occur due to:</p>
              <ul className="list-disc list-outside pl-5 space-y-1.5 marker:text-blue-500">
                <li>Maintenance</li>
                <li>Technical issues</li>
                <li>Server problems</li>
                <li>Internet connectivity</li>
                <li>Software or hardware failures</li>
                <li>Security incidents</li>
                <li>Circumstances beyond SVEST's reasonable control</li>
              </ul>
              <p>
                SVEST may temporarily restrict access where necessary to protect the platform, users, or data.
              </p>
            </LegalSection>

            {/* 18. ACCOUNT SUSPENSION & TERMINATION */}
            <LegalSection id="account-suspension-and-termination" number={18} title="Account Suspension & Termination">
              <p>
                SVEST may suspend or terminate an account if a user:
              </p>
              <ul className="list-disc list-outside pl-5 space-y-1.5 marker:text-red-500 text-gray-700 dark:text-gray-300">
                <li>Violates these Terms</li>
                <li>Shares unauthorized access</li>
                <li>Copies or distributes proprietary content</li>
                <li>Engages in fraudulent activity</li>
                <li>Attempts to compromise platform security</li>
                <li>Misuses the platform</li>
                <li>Engages in unlawful activity</li>
              </ul>
              <p>
                Where appropriate, SVEST may take additional legal or administrative action.
              </p>
              <p>
                Termination may result in loss of access to services and content, subject to applicable refund policies and legal requirements.
              </p>
            </LegalSection>

            {/* 19. LIMITATION OF LIABILITY */}
            <LegalSection id="limitation-of-liability" number={19} title="Limitation of Liability">
              <p>
                To the fullest extent permitted by applicable law, SVEST and its representatives shall not be liable for indirect, incidental, special, consequential, or other losses arising from the use of, or inability to use, the platform or its services.
              </p>
              <p>
                SVEST is not responsible for examination results, scores, ranks, admissions, certifications, employment, or other outcomes resulting from the use of its services.
              </p>
              <p>
                Nothing in these Terms excludes liability that cannot legally be excluded under applicable law.
              </p>
            </LegalSection>

            {/* 20. INDEMNIFICATION */}
            <LegalSection id="indemnification" number={20} title="Indemnification">
              <p>
                To the extent permitted by applicable law, users agree to indemnify and hold harmless SVEST and its representatives from claims, losses, liabilities, damages, costs, or expenses arising from:
              </p>
              <ul className="list-disc list-outside pl-5 space-y-1.5 marker:text-blue-500">
                <li>Violation of these Terms</li>
                <li>Unauthorized use of the platform</li>
                <li>Misuse of SVEST content</li>
                <li>Violation of third-party rights</li>
                <li>Unlawful activity conducted through the user's account</li>
              </ul>
            </LegalSection>

            {/* 21. PRIVACY */}
            <LegalSection id="privacy" number={21} title="Privacy">
              <p>
                Use of SVEST is also subject to the SVEST Privacy Policy.
              </p>

              {/* Prominent CTA Link per requirements */}
              <div className="my-5 p-5 rounded-2xl bg-gradient-to-r from-blue-50 to-sky-50 dark:from-blue-950/40 dark:to-sky-950/30 border border-blue-200 dark:border-blue-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-bold text-gray-900 dark:text-white text-sm">SVEST Privacy Policy</div>
                  <div className="text-xs text-gray-600 dark:text-gray-300">
                    Learn about data collection, storage, security practices, and user privacy rights.
                  </div>
                </div>
                <Link
                  to="/privacy-policy"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-xs flex-shrink-0"
                >
                  <span>View Privacy Policy</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              <p>
                The Privacy Policy explains how SVEST collects, uses, stores, and protects user information.
              </p>
              <p>
                Do not duplicate the complete Privacy Policy on this page.
              </p>
            </LegalSection>

            {/* 22. CHANGES TO TERMS */}
            <LegalSection id="changes-to-terms" number={22} title="Changes to Terms">
              <p>
                SVEST reserves the right to update these Terms &amp; Conditions from time to time.
              </p>
              <p>
                Changes will become effective when the revised terms are published on the SVEST platform.
              </p>
              <p>
                Users are encouraged to review this page periodically.
              </p>
              <p>
                Continued use of SVEST after changes are published constitutes acceptance of the updated Terms, to the extent permitted by applicable law.
              </p>
            </LegalSection>

            {/* 23. GOVERNING LAW */}
            <LegalSection id="governing-law" number={23} title="Governing Law">
              <p>
                These Terms &amp; Conditions shall be governed by and interpreted in accordance with the applicable laws of India.
              </p>
              <p>
                Any disputes arising in connection with these Terms or use of SVEST shall first be attempted to be resolved through good-faith communication.
              </p>
              <p>
                If the dispute cannot be resolved through such communication, it shall be subject to the jurisdiction and dispute-resolution mechanism specified by applicable law and any valid agreement between the parties.
              </p>
            </LegalSection>

            {/* 24. CONTACT US */}
            <LegalSection id="contact-us" number={24} title="Contact Us" isLast>
              <p>
                For questions regarding these Terms &amp; Conditions, users may contact SVEST through the official contact information provided on the platform.
              </p>

              {/* Clear CTA as specified */}
              <div className="my-6 p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-base font-bold text-gray-900 dark:text-white">Have questions about these terms?</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Reach our administrative desk at <span className="font-mono text-blue-600 dark:text-blue-400">samyakrupwate12@gmail.com</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleContactClick}
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-all shadow-xs flex-shrink-0"
                >
                  <Mail size={16} />
                  <span>Contact SVEST</span>
                </button>
              </div>
            </LegalSection>

          </article>
        </div>
      </main>

      {/* Floating Back to Top Button */}
      <BackToTop />

      {/* Required Legal Footer Notice */}
      <LegalFooter />
    </div>
  );
}
