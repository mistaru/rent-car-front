// cars — модели, подходящие для дороги, от лучшей к запасной
export const ROUTES = [
  { id: 'issyk', days: 3, cars: ['forester', 'rav', 'tiguan'], scene: { sky: '#cfe8f7', sun: '#fff3c4', far: '#7fa3c9', mid: '#5f8f7a', near: '#d9b56a' } },
  { id: 'song', days: 3, cars: ['4runner', 'land cruiser', 'gx', 'x5'], scene: { sky: '#fbd9b0', sun: '#fff6dd', far: '#8d86b5', mid: '#6d9a63', near: '#8fb35c' } },
  { id: 'ala', days: 1, cars: ['rav', 'outback', 'qashqai'], scene: { sky: '#d8eefb', sun: '#ffffff', far: '#6f8fb8', mid: '#2f6a57', near: '#4f8a5f' } },
  { id: 'pamir', days: 10, cars: ['gx', 'land cruiser', '4runner', 'gle'], scene: { sky: '#ffd3b8', sun: '#ffe9a8', far: '#a2718a', mid: '#b9694a', near: '#cf8f5a' } },
] as const;

export type Route = typeof ROUTES[number];
