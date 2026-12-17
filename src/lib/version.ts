/**
 * Fentoph Corporate Portal Version Configuration
 * Following the Custom Versioning Rule: x.y.z.a
 * - x (fix): Tuzatishlar soni (+1 fentophid.vercel.app/signup yo'naltirish)
 * - y (feat): Yangi funksiyalar soni (+1 fentoph.wasmer.app deploy konfiguratsiyasi)
 * - z (mm): Chiqqan oy (11 = Noyabr)
 * - a (yy): Chiqqan yil (26 = 2026)
 */

export const APP_VERSION = '6.4.11.26';

export const VERSION_METADATA = {
  version: APP_VERSION,
  fix: 6,
  feat: 4,
  month: 11,
  year: 26,
  releaseName: 'Fentoph Corporate Wasmer Edge Edition',
  releaseDate: '2026-11-26',
  tag: 'v6.4.11.26'
};
