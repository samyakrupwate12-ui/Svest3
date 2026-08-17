export interface YearPercentileData {
  overall: [number, number][];
  VARC: [number, number][];
  DILR: [number, number][];
  QA: [number, number][];
}

// Empirical score-to-percentile mapping based on historical CAT raw scores.
// CAT score format: +3 / -1 / 0.
// Max scores vary slightly depending on the year's structure, but overall Max is 198 (66 questions) or 228 (76 questions).
export const percentileRegistry: Record<number, YearPercentileData> = {
  2024: {
    // Max overall 198 (66 qs)
    overall: [
      [-100, 1], [0, 5], [10, 25], [20, 50], [30, 80], [35, 85], [40, 90], 
      [50, 95], [60, 97], [72, 99], [95, 99.9], [198, 100]
    ],
    // Max VARC 72 (24 qs)
    VARC: [
      [-24, 1], [0, 5], [5, 25], [10, 50], [15, 80], [18, 90], [24, 95], 
      [30, 98], [34, 99], [45, 99.9], [72, 100]
    ],
    // Max DILR 60 (20 qs)
    DILR: [
      [-20, 1], [0, 5], [4, 25], [8, 50], [11, 80], [14, 90], [19, 95], 
      [24, 98], [28, 99], [38, 99.9], [60, 100]
    ],
    // Max QA 66 (22 qs)
    QA: [
      [-22, 1], [0, 5], [3, 25], [6, 50], [9, 80], [11, 90], [14, 95], 
      [18, 98], [23, 99], [32, 99.9], [66, 100]
    ],
  },
  2023: {
    overall: [
      [-100, 1], [0, 5], [12, 25], [22, 50], [33, 80], [38, 85], [43, 90], 
      [53, 95], [64, 97], [76, 99], [100, 99.9], [198, 100]
    ],
    VARC: [
      [-24, 1], [0, 5], [6, 25], [11, 50], [16, 80], [21, 90], [26, 95], 
      [31, 98], [36, 99], [48, 99.9], [72, 100]
    ],
    DILR: [
      [-20, 1], [0, 5], [4, 25], [8, 50], [12, 80], [16, 90], [20, 95], 
      [25, 98], [30, 99], [40, 99.9], [60, 100]
    ],
    QA: [
      [-22, 1], [0, 5], [3, 25], [6, 50], [9, 80], [12, 90], [15, 95], 
      [19, 98], [24, 99], [35, 99.9], [66, 100]
    ],
  },
  2022: {
    overall: [
      [-100, 1], [0, 5], [13, 25], [24, 50], [35, 80], [40, 85], [46, 90], 
      [56, 95], [68, 97], [80, 99], [105, 99.9], [198, 100]
    ],
    VARC: [
      [-24, 1], [0, 5], [6, 25], [12, 50], [17, 80], [22, 90], [27, 95], 
      [33, 98], [38, 99], [50, 99.9], [72, 100]
    ],
    DILR: [
      [-20, 1], [0, 5], [5, 25], [9, 50], [13, 80], [17, 90], [22, 95], 
      [27, 98], [32, 99], [42, 99.9], [60, 100]
    ],
    QA: [
      [-22, 1], [0, 5], [4, 25], [7, 50], [10, 80], [13, 90], [17, 95], 
      [21, 98], [26, 99], [37, 99.9], [66, 100]
    ],
  },
  2021: {
    // Max overall 228 (76 qs)
    overall: [
      [-100, 1], [0, 5], [15, 25], [26, 50], [38, 80], [44, 85], [50, 90], 
      [62, 95], [74, 97], [88, 99], [115, 99.9], [228, 100]
    ],
    VARC: [
      [-26, 1], [0, 5], [7, 25], [13, 50], [19, 80], [24, 90], [30, 95], 
      [36, 98], [42, 99], [55, 99.9], [78, 100]
    ],
    DILR: [
      [-24, 1], [0, 5], [5, 25], [10, 50], [14, 80], [18, 90], [23, 95], 
      [28, 98], [34, 99], [45, 99.9], [72, 100]
    ],
    QA: [
      [-26, 1], [0, 5], [4, 25], [8, 50], [12, 80], [15, 90], [20, 95], 
      [25, 98], [30, 99], [42, 99.9], [78, 100]
    ],
  },
  2020: {
    // Max overall 228 (76 qs)
    overall: [
      [-100, 1], [0, 5], [15, 25], [26, 50], [38, 80], [44, 85], [50, 90], 
      [62, 95], [74, 97], [88, 99], [115, 99.9], [228, 100]
    ],
    VARC: [
      [-26, 1], [0, 5], [7, 25], [13, 50], [19, 80], [24, 90], [30, 95], 
      [36, 98], [42, 99], [55, 99.9], [78, 100]
    ],
    DILR: [
      [-24, 1], [0, 5], [5, 25], [10, 50], [14, 80], [18, 90], [23, 95], 
      [28, 98], [34, 99], [45, 99.9], [72, 100]
    ],
    QA: [
      [-26, 1], [0, 5], [4, 25], [8, 50], [12, 80], [15, 90], [20, 95], 
      [25, 98], [30, 99], [42, 99.9], [78, 100]
    ],
  }
};

/**
 * Linearly interpolates between score breakpoints to find the estimated percentile.
 * Clamps to endpoints if score lies outside.
 */
export function interpolatePercentile(score: number, points: [number, number][]): number {
  if (!points || points.length === 0) return 0;

  // Sort points by score ascending just in case
  const sorted = [...points].sort((a, b) => a[0] - b[0]);

  // Clamp below lowest
  if (score <= sorted[0][0]) {
    return sorted[0][1];
  }

  // Clamp above highest
  if (score >= sorted[sorted.length - 1][0]) {
    return sorted[sorted.length - 1][1];
  }

  // Find the interval
  for (let i = 0; i < sorted.length - 1; i++) {
    const [s1, p1] = sorted[i];
    const [s2, p2] = sorted[i + 1];
    if (score >= s1 && score <= s2) {
      if (s1 === s2) return p1;
      const fraction = (score - s1) / (s2 - s1);
      const val = p1 + fraction * (p2 - p1);
      return Math.round(val * 100) / 100; // round to 2 decimals
    }
  }

  return sorted[sorted.length - 1][1];
}
