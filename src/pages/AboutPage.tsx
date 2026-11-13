import BrandLogo from '../components/BrandLogo';
import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white px-6 py-10 transition-colors">
      <title>About SVEST | CAT & NISM Preparation Platform</title>
      <meta name="description" content="Learn about SVEST, an exam preparation platform built to make CAT and NISM preparation more structured and accessible." />
      <link rel="canonical" href="https://www.svest.in/about" />

      <div className="max-w-5xl mx-auto">

        <div className="mb-6"><BrandLogo /></div>

        <div className="mb-10">
          <Link to="/" className="text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
            ← Back to Home
          </Link>
        </div>

        <section className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About SVEST</h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-3xl mx-auto">
            SVEST is a modern exam preparation platform designed to help students and professionals prepare for certification exams through realistic mock tests and performance-based learning.
          </p>
        </section>

        <section className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 mb-10 border border-gray-200 dark:border-gray-800">
          <h2 className="text-2xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            SVEST was created with a simple idea: many certification aspirants have access to study material but lack a realistic platform to test their knowledge under exam conditions.
            To solve this, we built a modern test simulation player. We help students prepare for competitive exams with our curated <Link to="/cat" className="text-blue-600 dark:text-blue-400 hover:underline">CAT Daily Sprint</Link> and official <Link to="/cat/pyqs" className="text-blue-600 dark:text-blue-400 hover:underline">CAT Previous Year Questions (PYQs)</Link>. We also support professionals seeking career advancement through practice exams for various <Link to="/nism-certifications" className="text-blue-600 dark:text-blue-400 hover:underline">NISM Certifications</Link>.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-6 text-center">Meet Our Team</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
              <h3 className="text-xl font-bold">Samyak Rupwate</h3>
              <p className="text-blue-600 dark:text-blue-400 mb-2">Founder & Product Lead</p>
              <a href="mailto:samyak@svest.in" className="text-xs text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium inline-block mb-3">
                samyak@svest.in
              </a>
              <p className="text-gray-600 dark:text-gray-300">
                Samyak founded SVEST with a vision to transform certification exam preparation through technology-driven learning solutions.
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
              <h3 className="text-xl font-bold">Vedika Rupwate</h3>
              <p className="text-blue-600 dark:text-blue-400 mb-2">Co-Founder, Marketing & Operations</p>
              <a href="mailto:vedika@svest.in" className="text-xs text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium inline-block mb-3">
                vedika@svest.in
              </a>
              <p className="text-gray-600 dark:text-gray-300">
                Vedika manages marketing strategy, user engagement, partnerships, and operational activities to grow SVEST.
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
              <h3 className="text-xl font-bold">Pooja Sharma</h3>
              <p className="text-blue-600 dark:text-blue-400 mb-2">Co-Founder, Content & Research</p>
              <a href="mailto:pooja@svest.in" className="text-xs text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium inline-block mb-3">
                pooja@svest.in
              </a>
              <p className="text-gray-600 dark:text-gray-300">
                Pooja focuses on content development, research, mock test quality, and exam-relevant study material.
              </p>
            </div>
          </div>
        </section>

        <section className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
            <h2 className="text-2xl font-bold mb-3">Our Mission</h2>
            <p className="text-gray-600 dark:text-gray-300">
              To make professional certification preparation simple, affordable, and accessible through high-quality mock tests and real exam-like practice.
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
            <h2 className="text-2xl font-bold mb-3">Our Vision</h2>
            <p className="text-gray-600 dark:text-gray-300">
              To become India's trusted exam preparation platform for finance, insurance, and professional certification aspirants.
            </p>
          </div>
        </section>

        <section className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-800">
          <h2 className="text-2xl font-bold mb-4">Why Choose SVEST?</h2>
          <div className="grid md:grid-cols-2 gap-3 text-gray-600 dark:text-gray-300">
            <p>✅ Real exam-like experience</p>
            <p>✅ Comprehensive mock tests</p>
            <p>✅ Performance tracking</p>
            <p>✅ User-friendly interface</p>
            <p>✅ CAT, finance & insurance focused</p>
            <p>✅ Accessible anytime, anywhere</p>
          </div>
        </section>

      </div>
    </div>
  );
}
