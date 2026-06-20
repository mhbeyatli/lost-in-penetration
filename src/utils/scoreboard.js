const API_BASE = '/api'

const readJson = async (response) => {
  const contentType = response.headers.get('content-type') ?? ''

  if (!contentType.includes('application/json')) {
    throw new Error(
      'API sunucusuna ulaşılamadı. Lütfen "npm run dev" ile uygulamayı başlatın.',
    )
  }

  return response.json()
}

export const fetchScoreboard = async () => {
  const response = await fetch(`${API_BASE}/scoreboard`)
  if (!response.ok) throw new Error('Skor tablosu yüklenemedi')
  return readJson(response)
}

export const submitVote = async ({ fromLang, toLang, phraseId, category }) => {
  const response = await fetch(`${API_BASE}/votes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fromLang, toLang, phraseId, category }),
  })

  const data = await readJson(response)

  if (!response.ok) {
    throw new Error(data.error || 'Oy gönderilemedi')
  }

  return data
}
