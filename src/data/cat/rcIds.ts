// The 26 RC passage IDs, kept separate from rcPassages.json so the monthly
// scheduler (mockSprint.ts) can shuffle-assign them without pulling in the
// full ~240KB of passage text — that stays lazy-loaded, only fetched when a
// sprint actually needs it (see services/catService.ts#getRcSet).
export const RC_IDS = [
  'rc001', 'rc002', 'rc003', 'rc004', 'rc005', 'rc006', 'rc007', 'rc008', 'rc009', 'rc010',
  'rc011', 'rc012', 'rc013', 'rc014', 'rc015', 'rc016', 'rc017', 'rc018', 'rc019', 'rc020',
  'rc021', 'rc022', 'rc023', 'rc024', 'rc025', 'rc026',
];
