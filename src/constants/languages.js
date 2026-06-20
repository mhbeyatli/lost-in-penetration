export const LANGUAGES = [
  { code: 'tr', name: 'Türkçe' },
  { code: 'en', name: 'İngilizce' },
  { code: 'fr', name: 'Fransızca' },
  { code: 'de', name: 'Almanca' },
  { code: 'es', name: 'İspanyolca' },
  { code: 'it', name: 'İtalyanca' },
  { code: 'ja', name: 'Japonca' },
  { code: 'ko', name: 'Korece' },
  { code: 'zh', name: 'Çince' },
  { code: 'ar', name: 'Arapça' },
  { code: 'ru', name: 'Rusça' },
  { code: 'pt', name: 'Portekizce' },
  { code: 'nl', name: 'Felemenkçe' },
  { code: 'pl', name: 'Lehçe' },
  { code: 'sv', name: 'İsveççe' },
]

export const getLanguageName = (code) =>
  LANGUAGES.find((lang) => lang.code === code)?.name ?? code
