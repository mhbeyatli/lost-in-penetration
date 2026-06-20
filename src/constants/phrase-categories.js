export const PHRASE_CATEGORIES = [
  { id: 'random', name: 'Rastgele (Hepsi)' },
  { id: 'deyim', name: 'Deyim & Atasözü' },
  { id: 'absurt', name: 'Absürt' },
  { id: 'ofis', name: 'Ofis Jargonu' },
  { id: 'gunluk', name: 'Günlük Hayat' },
  { id: 'iliski', name: 'İlişki Dramı' },
]

export const CATEGORY_IDS = PHRASE_CATEGORIES.filter((c) => c.id !== 'random').map((c) => c.id)

export const getCategoryName = (categoryId) =>
  PHRASE_CATEGORIES.find((cat) => cat.id === categoryId)?.name ?? categoryId
