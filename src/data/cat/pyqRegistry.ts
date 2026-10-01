import { cat2024Slot1 } from './cat2024Slot1';
import { cat2024Slot2 } from './cat2024Slot2';
import { cat2023Slot1 } from './cat2023Slot1';
import { cat2023Slot2 } from './cat2023Slot2';
import { cat2023Slot3 } from './cat2023Slot3';
import { cat2022Slot1 } from './cat2022Slot1';
import { cat2022Slot2 } from './cat2022Slot2';
import { cat2022Slot3 } from './cat2022Slot3';
import { cat2021Slot1 } from './cat2021Slot1';
import { cat2021Slot2 } from './cat2021Slot2';
import { cat2021Slot3 } from './cat2021Slot3';
import { cat2020Slot1 } from './cat2020Slot1';
import { cat2020Slot2 } from './cat2020Slot2';
import { cat2020Slot3 } from './cat2020Slot3';
import type { PyqPaper } from './cat2024Slot1';

export const allPyqPapers: PyqPaper[] = [
  cat2024Slot1,
  cat2024Slot2,
  cat2023Slot1,
  cat2023Slot2,
  cat2023Slot3,
  cat2022Slot1,
  cat2022Slot2,
  cat2022Slot3,
  cat2021Slot1,
  cat2021Slot2,
  cat2021Slot3,
  cat2020Slot1,
  cat2020Slot2,
  cat2020Slot3,
];

export const getPyqPaperById = (id: string): PyqPaper | undefined => {
  return allPyqPapers.find((paper) => paper.id === id);
};
