import type { PyqPaper } from './cat2024Slot1';

const paperLoaders: Record<string, () => Promise<PyqPaper>> = {
  'cat-2024-slot-1': () => import('./cat2024Slot1').then((module) => module.cat2024Slot1),
  'cat-2024-slot-2': () => import('./cat2024Slot2').then((module) => module.cat2024Slot2),
  'cat-2023-slot-1': () => import('./cat2023Slot1').then((module) => module.cat2023Slot1),
  'cat-2023-slot-2': () => import('./cat2023Slot2').then((module) => module.cat2023Slot2),
  'cat-2023-slot-3': () => import('./cat2023Slot3').then((module) => module.cat2023Slot3),
  'cat-2022-slot-1': () => import('./cat2022Slot1').then((module) => module.cat2022Slot1),
  'cat-2022-slot-2': () => import('./cat2022Slot2').then((module) => module.cat2022Slot2),
  'cat-2022-slot-3': () => import('./cat2022Slot3').then((module) => module.cat2022Slot3),
  'cat-2021-slot-1': () => import('./cat2021Slot1').then((module) => module.cat2021Slot1),
  'cat-2021-slot-2': () => import('./cat2021Slot2').then((module) => module.cat2021Slot2),
  'cat-2021-slot-3': () => import('./cat2021Slot3').then((module) => module.cat2021Slot3),
  'cat-2020-slot-1': () => import('./cat2020Slot1').then((module) => module.cat2020Slot1),
  'cat-2020-slot-2': () => import('./cat2020Slot2').then((module) => module.cat2020Slot2),
  'cat-2020-slot-3': () => import('./cat2020Slot3').then((module) => module.cat2020Slot3),
};

// Each paper is a separate chunk. Failed downloads can be retried.
const pending = new Map<string, Promise<PyqPaper>>();
export async function getPyqPaperById(id: string): Promise<PyqPaper | undefined> {
  const loader = paperLoaders[id];
  if (!loader) return undefined;
  let request = pending.get(id);
  if (!request) {
    request = loader().catch((error) => {
      pending.delete(id);
      throw error;
    });
    pending.set(id, request);
  }
  return request;
}
