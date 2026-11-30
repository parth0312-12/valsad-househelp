export const SERVICE_ZONES = [
  { id: 'valsad-city', name: 'Valsad City', pinCodes: ['396001', '396002'] },
  { id: 'tithal', name: 'Tithal', pinCodes: ['396001'] },
  { id: 'abhapor', name: 'Abhapor', pinCodes: ['396001'] },
] as const;

export const DEFAULT_CITY = 'Valsad';

export function isServiceablePin(pin: string): boolean {
  const value = pin.trim();
  return SERVICE_ZONES.some((z) =>
    (z.pinCodes as readonly string[]).includes(value),
  );
}
