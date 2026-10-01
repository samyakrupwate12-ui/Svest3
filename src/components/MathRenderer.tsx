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
function convertNonLatexMath(text: string): string {
  let s = text;

  // Degrees: 40° -> $40^\circ$
  s = s.replace(/(\d+(?:\.\d+)?)\s*°/g, '$$1^\\circ$');

  // Fractions: standalone digit/digit, e.g. 3/7 or 338/473 -> $\frac{338}{473}$
  // Avoid matching dates like 23/05/2005
  s = s.replace(/(^|[\s(=+\-*])(\d+)\/(\d+)([\s)=+\-*.,]|$)/g, '$1$\\frac{$2}{$3}$$4');

  // Mixed fractions: 5 5/9% -> $5\frac{5}{9}\%$
  s = s.replace(/(\d+)\s+(\d+)\/(\d+)%/g, '$$1\\frac{$2}{$3}\\%$');
  s = s.replace(/(\d+)\s+(\d+)\/(\d+)/g, '$$1\\frac{$2}{$3}$');

  // Superscript Unicode characters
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

  // Square root: √4096, √x, √(inner)
  s = s.replace(/\u221A\(([^)]+)\)/g, '$\\sqrt{$1}$');
  s = s.replace(/\u221A([a-zA-Z0-9.]+)/g, '$\\sqrt{$1}$');

  // Math operators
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

  // Geometry symbols
  s = s.replace(/[\u2220]\s*([A-Za-z0-9]+)/g, '$\\angle $1$'); // ∠A
  s = s.replace(/[\u2220]/g, '$\\angle$');                      // ∠
  s = s.replace(/[\u25B3\u0394]\s*([A-Za-z0-9]+)/g, '$\\Delta $1$'); // ∆PQR
  s = s.replace(/[\u25B3\u0394]/g, '$\\Delta$');

  // Greek letters
  s = s.replace(/\u03B1/g, '$\\alpha$');   // α
  s = s.replace(/\u03B2/g, '$\\beta$');    // β
  s = s.replace(/\u03B3/g, '$\\gamma$');   // γ
  s = s.replace(/\u03B8/g, '$\\theta$');   // θ
  s = s.replace(/\u03C0/g, '$\\pi$');      // π
  s = s.replace(/\u03A3/g, '$\\Sigma$');   // Σ

  return s;
}

export default function MathRenderer({ text, className = '' }: MathRendererProps) {
  if (!text) return null;

  // 1. Split by existing LaTeX math delimiters: $$...$$ (block) or $...$ (inline)
  const initialTokens = text.split(/(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/g);

  // 2. Only process the non-LaTeX tokens for Unicode conversions so existing LaTeX is never corrupted
  const processedSegments: string[] = [];
  for (const token of initialTokens) {
    if (token.startsWith('$') && token.endsWith('$')) {
      processedSegments.push(token);
    } else {
      processedSegments.push(convertNonLatexMath(token));
    }
  }

  // 3. Re-split any newly converted LaTeX tokens and render with KaTeX
  const finalFullText = processedSegments.join('');
  const parts = finalFullText.split(/(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/g);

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
