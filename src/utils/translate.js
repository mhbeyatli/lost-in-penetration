const API_URL = 'https://api.mymemory.translated.net/get'

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export const translateText = async (text, fromLang, toLang) => {
  const params = new URLSearchParams({
    q: text,
    langpair: `${fromLang}|${toLang}`,
  })

  const response = await fetch(`${API_URL}?${params}`)

  if (!response.ok) {
    throw new Error(`Çeviri isteği başarısız: ${response.status}`)
  }

  const data = await response.json()

  if (data.responseStatus !== 200) {
    throw new Error(data.responseDetails || 'Çeviri yapılamadı')
  }

  return data.responseData.translatedText
}

const toTurkish = async (text, lang) => {
  if (lang === 'tr') return text
  return translateText(text, lang, 'tr')
}

export const runTranslationChain = async (text, languageChain, onStep) => {
  const steps = []
  let currentText = text

  const initialStep = {
    index: 0,
    fromLang: languageChain[0],
    toLang: languageChain[0],
    text,
    turkishText: text,
  }

  steps.push(initialStep)
  onStep?.(initialStep)

  for (let i = 0; i < languageChain.length - 1; i++) {
    const fromLang = languageChain[i]
    const toLang = languageChain[i + 1]

    await delay(400)

    const translated = await translateText(currentText, fromLang, toLang)
    await delay(200)
    const turkishText = await toTurkish(translated, toLang)

    const step = {
      index: i + 1,
      fromLang,
      toLang,
      text: translated,
      turkishText,
    }

    steps.push(step)
    currentText = translated
    onStep?.(step)
  }

  return steps
}
