export type ServiceId =
  | 'mopping'
  | 'bathroom'
  | 'utensils'
  | 'laundry'
  | 'deep-clean';

export type Service = {
  id: ServiceId;
  name: string;
  tagline: string;
  durationMins: number;
  priceFrom: number;
  tint: string;
  icon: string;
};

export const SERVICES: Service[] = [
  {
    id: 'mopping',
    name: 'Sweep & Mop',
    tagline: 'Floors that feel freshly lived-in',
    durationMins: 60,
    priceFrom: 249,
    tint: '#D8EDE4',
    icon: '◇',
  },
  {
    id: 'bathroom',
    name: 'Bathroom Clean',
    tagline: 'Tiles, taps, and sparkle',
    durationMins: 45,
    priceFrom: 299,
    tint: '#DCE8F5',
    icon: '○',
  },
  {
    id: 'utensils',
    name: 'Kitchen Help',
    tagline: 'Utensils washed, counters cleared',
    durationMins: 40,
    priceFrom: 199,
    tint: '#F5E6D3',
    icon: '△',
  },
  {
    id: 'laundry',
    name: 'Laundry & Iron',
    tagline: 'Wash, fold, press — done',
    durationMins: 90,
    priceFrom: 349,
    tint: '#EDE4F2',
    icon: '□',
  },
  {
    id: 'deep-clean',
    name: 'Deep Clean',
    tagline: 'Whole-home reset',
    durationMins: 180,
    priceFrom: 799,
    tint: '#F2E8D8',
    icon: '✦',
  },
];

export function getService(id: string): Service | undefined {
  return SERVICES.find((s) => s.id === id);
}
