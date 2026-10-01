/**
 * Utility to parse markdown tables into string[][] (headers + rows)
 */
export function parseMarkdownTable(md: string): string[][] | null {
  if (!md || !md.includes('|')) return null;

  const lines = md
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.startsWith('|') && l.endsWith('|'));

  if (lines.length < 2) return null;

  // Filter out separator lines like |---|---|
  const dataLines = lines.filter((l) => !/^\|[\s\-:|]+\|$/.test(l));
  if (dataLines.length === 0) return null;

  const parsed = dataLines.map((line) => {
    // Strip leading and trailing pipe and split by pipe
    const inner = line.slice(1, -1);
    return inner.split('|').map((cell) => cell.trim());
  });

  return parsed.length > 0 ? parsed : null;
}
