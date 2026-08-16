import { cat2024Slot1 } from './cat2024Slot1';
import { cat2023Slot1 } from './cat2023Slot1';
import { cat2022Slot1 } from './cat2022Slot1';
import { cat2021Slot2 } from './cat2021Slot2';
import { cat2020Slot1 } from './cat2020Slot1';
import type { PyqPaper } from './cat2024Slot1';

export const allPyqPapers: PyqPaper[] = [
  cat2024Slot1,
  cat2023Slot1,
  cat2022Slot1,
  cat2021Slot2,
  cat2020Slot1,
];

export const getPyqPaperById = (id: string): PyqPaper | undefined => {
  return allPyqPapers.find((paper) => paper.id === id);
};
