// Launch scope for languages and countries.
//
// The platform knows ~50 languages, but at launch only a curated set is offered publicly:
//   • focus languages: Spanish (neutral Latin-American, es-419) and Brazilian Portuguese —
//     mature, well-tested AI translation and the languages of most of Latin America;
//   • a few established languages with equally mature translation (English, French, German).
// Every other language stays in the system but is hidden and refused by the translation
// endpoints until an admin widens the set (Admin → Specialties & providers → Launch languages)
// or the LAUNCH_LANGUAGES environment variable overrides it ("*" = all languages).
import { getSetting } from './db.js';
import { LANGUAGE_CODES } from './languages.js';

export const FOCUS_LANGUAGES = ['es', 'pt'];
export const ESTABLISHED_LANGUAGES = ['en', 'fr', 'de'];
// Countries listed first at registration (Spanish- and Portuguese-speaking Latin America).
export const LAUNCH_COUNTRIES = [
  { code: 'BR', name: 'Brazil', languages: ['pt'] },
  { code: 'MX', name: 'Mexico', languages: ['es'] },
  { code: 'CO', name: 'Colombia', languages: ['es'] },
  { code: 'AR', name: 'Argentina', languages: ['es'] },
  { code: 'PE', name: 'Peru', languages: ['es', 'qu', 'ay'] },
  { code: 'CL', name: 'Chile', languages: ['es'] },
  { code: 'EC', name: 'Ecuador', languages: ['es', 'qu'] },
  { code: 'BO', name: 'Bolivia', languages: ['es', 'qu', 'ay', 'gn'] },
  { code: 'GT', name: 'Guatemala', languages: ['es'] },
  { code: 'PY', name: 'Paraguay', languages: ['es', 'gn'] },
];
export const DEFAULT_LAUNCH_LANGUAGES = ['en', ...FOCUS_LANGUAGES, 'fr', 'de'];

const parse = (v) => {
  if (v == null) return null;
  const s = String(v).trim();
  if (s === '*') return '*';
  try { const a = JSON.parse(s); if (Array.isArray(a)) return a; } catch { /* comma list */ }
  return s.split(',').map((x) => x.trim()).filter(Boolean);
};

/** '*' (all languages) or the array of public language codes. English is always included. */
export function launchLanguages() {
  const raw = parse(process.env.LAUNCH_LANGUAGES) ?? parse(getSetting('launch_languages', null)) ?? DEFAULT_LAUNCH_LANGUAGES;
  if (raw === '*') return '*';
  return [...new Set(['en', ...raw.filter((c) => LANGUAGE_CODES.has(c))])];
}
export const launchLanguagesLocked = () => process.env.LAUNCH_LANGUAGES !== undefined;
export function isLaunchLanguage(code) {
  const l = launchLanguages();
  return l === '*' || l.includes(code);
}
