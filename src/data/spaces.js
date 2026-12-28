export const spaces = [
  { id: 'desk-01', libraryId: 'central', name: 'Window desk 04', type: 'Desk', section: 'North wing · Level 2', capacity: 1, detail: 'Quiet zone', art: 'desk', available: true },
  { id: 'oak-room', libraryId: 'central', name: 'Oak Room', type: 'Group room', section: 'Collaboration · Level 1', capacity: 4, detail: 'Whiteboard · Display', art: 'oak', demoReservedInterval: { start: 13 * 60 + 40, end: 14 * 60 + 40 }, available: true },
  { id: 'desk-02', libraryId: 'central', name: 'Reading desk 12', type: 'Desk', section: 'East gallery · Level 3', capacity: 1, detail: 'Quiet zone', art: 'desk', available: true },
  { id: 'studio-room', libraryId: 'central', name: 'Studio Room', type: 'Group room', section: 'Collaboration · Level 1', capacity: 6, detail: 'Whiteboard · Display', art: 'studio', available: true },
  { id: 'north-desk-01', libraryId: 'north-campus', name: 'Maple desk 06', type: 'Desk', section: 'Maple gallery · Level 1', capacity: 1, detail: 'Window seat', art: 'desk', demoReservedInterval: { start: 13 * 60 + 40, end: 14 * 60 + 40 }, available: true },
  { id: 'north-desk-02', libraryId: 'north-campus', name: 'Pine desk 09', type: 'Desk', section: 'Quiet reading · Level 2', capacity: 1, detail: 'Quiet zone', art: 'desk', available: true },
  { id: 'north-room-01', libraryId: 'north-campus', name: 'Cedar Room', type: 'Group room', section: 'Learning commons · Level 1', capacity: 4, detail: 'Whiteboard', art: 'oak', available: true },
  { id: 'north-room-02', libraryId: 'north-campus', name: 'Commons Project Room', type: 'Group room', section: 'Learning commons · Level 2', capacity: 6, detail: 'Display · Whiteboard', art: 'studio', available: true },
  { id: 'city-desk-01', libraryId: 'city-campus', name: 'Atrium desk 03', type: 'Desk', section: 'Atrium · Level 2', capacity: 1, detail: 'Natural light', art: 'desk', available: true },
  { id: 'city-desk-02', libraryId: 'city-campus', name: 'Skyline desk 11', type: 'Desk', section: 'West reading room · Level 4', capacity: 1, detail: 'Quiet zone', art: 'desk', available: true },
  { id: 'city-room-01', libraryId: 'city-campus', name: 'Market Room', type: 'Group room', section: 'Collaboration floor · Level 1', capacity: 4, detail: 'Whiteboard · Display', art: 'oak', demoReservedInterval: { start: 13 * 60 + 40, end: 14 * 60 + 40 }, available: true },
  { id: 'city-room-02', libraryId: 'city-campus', name: 'Bridge Studio', type: 'Group room', section: 'Collaboration floor · Level 2', capacity: 6, detail: 'Display · Whiteboard', art: 'studio', available: true },
];

export const demoSlots = [
  { start: 14 * 60, end: 15 * 60 }, { start: 15 * 60, end: 16 * 60 },
  { start: 16 * 60, end: 17 * 60 }, { start: 17 * 60, end: 18 * 60 },
];

export const formatTime = (minutes) => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
