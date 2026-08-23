import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathRendererProps {
  text?: string;
  className?: string;
}

/**
 * Converts Unicode math characters in a plain-text string into LaTeX notation
 * so they can be properly rendered by KaTeX. This allows data files to keep
 * their human-readable Unicode notation while still being rendered beautifully.
 */
function unicodeToLatex(text: string): string {
  // Superscripts: wrap standalone number/char + superscript in $...$
  // Order matters: higher exponents first to avoid partial matches
  let s = text;

  // Fraction patterns (e.g. "36/11" preceded by nothing or space, followed by nothing or space)
  // Only convert fractions that are "pure" fractions like a/b (digits only)
  s = s.replace(/\b(\d+)\/(\d+)\b/g, (_, a, b) => `$\\frac{${a}}{${b}}$`);

  // Superscript Unicode characters → LaTeX exponent
  s = s.replace(/(\S+)\u00B9/g, '$1^{1}');   // ¹
  s = s.replace(/(\S+)\u00B2/g, '$1^{2}');   // ²
  s = s.replace(/(\S+)\u00B3/g, '$1^{3}');   // ³
  s = s.replace(/(\S+)\u2074/g, '$1^{4}');   // ⁴
  s = s.replace(/(\S+)\u2075/g, '$1^{5}');   // ⁵
  s = s.replace(/(\S+)\u2076/g, '$1^{6}');   // ⁶
  s = s.replace(/(\S+)\u2077/g, '$1^{7}');   // ⁷
  s = s.replace(/(\S+)\u2078/g, '$1^{8}');   // ⁸
  s = s.replace(/(\S+)\u2079/g, '$1^{9}');   // ⁹
  s = s.replace(/(\S+)\u207F/g, '$1^{n}');   // ⁿ

  // Subscript Unicode characters
  s = s.replace(/(\S+)\u2080/g, '$1_{0}');   // ₀
  s = s.replace(/(\S+)\u2081/g, '$1_{1}');   // ₁
  s = s.replace(/(\S+)\u2082/g, '$1_{2}');   // ₂
  s = s.replace(/(\S+)\u2083/g, '$1_{3}');   // ₃
  s = s.replace(/(\S+)\u2084/g, '$1_{4}');   // ₄

  // Square root  √x → $\sqrt{x}$
  s = s.replace(/\u221A(\d+)/g, (_, n) => `$\\sqrt{${n}}$`);
  s = s.replace(/\u221A([a-zA-Z])/g, (_, c) => `$\\sqrt{${c}}$`);
  s = s.replace(/\u221A\(([^)]+)\)/g, (_, inner) => `$\\sqrt{${inner}}$`);

  // Operators
  s = s.replace(/\u00D7/g, '$\\times$');   // ×
  s = s.replace(/\u00F7/g, '$\\div$');     // ÷
  s = s.replace(/\u2265/g, '$\\ge$');      // ≥
  s = s.replace(/\u2264/g, '$\\le$');      // ≤
  s = s.replace(/\u2260/g, '$\\neq$');     // ≠
  s = s.replace(/\u00B1/g, '$\\pm$');      // ±
  s = s.replace(/\u21D2/g, '$\\implies$'); // ⇒
  s = s.replace(/\u2192/g, '$\\to$');      // →
  s = s.replace(/\u221E/g, '$\\infty$');   // ∞
  s = s.replace(/\u2248/g, '$\\approx$');  // ≈

  // Greek letters
  s = s.replace(/\u03B1/g, '$\\alpha$');   // α
  s = s.replace(/\u03B2/g, '$\\beta$');    // β
  s = s.replace(/\u03B3/g, '$\\gamma$');   // γ
  s = s.replace(/\u03B8/g, '$\\theta$');   // θ
  s = s.replace(/\u03C0/g, '$\\pi$');      // π
  s = s.replace(/\u0394/g, '$\\Delta$');   // Δ
  s = s.replace(/\u03A3/g, '$\\Sigma$');   // Σ

  return s;
}

export default function MathRenderer({ text, className = '' }: MathRendererProps) {
  if (!text) return null;

  // Pre-process Unicode math notation into LaTeX
  const processed = unicodeToLatex(text);

  // Split by LaTeX delimiters: $$...$$ (block) or $...$ (inline)
  const parts = processed.split(/(\$\$[\s\S]*?\$\$|\$[^$]*?\$)/g);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('$$') && part.endsWith('$$')) {
          const formula = part.slice(2, -2).trim();
          try {
            const html = katex.renderToString(formula, { displayMode: true, throwOnError: false });
            return (
              <div
                key={idx}
                dangerouslySetInnerHTML={{ __html: html }}
                className="my-3 overflow-x-auto text-center"
              />
            );
          } catch {
            return <code key={idx} className="bg-gray-100 dark:bg-gray-800 px-1 rounded">{part}</code>;
          }
        } else if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          const formula = part.slice(1, -1).trim();
          try {
            const html = katex.renderToString(formula, { displayMode: false, throwOnError: false });
            return (
              <span
                key={idx}
                dangerouslySetInnerHTML={{ __html: html }}
                className="inline-block px-0.5 align-middle"
              />
            );
          } catch {
            return <code key={idx} className="bg-gray-100 dark:bg-gray-800 px-1 rounded">{part}</code>;
          }
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
}
