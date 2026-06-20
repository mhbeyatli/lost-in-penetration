import { CATEGORY_IDS } from '../constants/phrase-categories.js'

const MIN_WORDS = 10
const MAX_WORDS = 20

const BANKS = {
  deyim: {
    a: ['ayağını yorganına göre', 'damlaya damlaya', 'acele işe', 'sakla samanı', 'her kuş kendi'],
    b: ['uzat', 'göl olur', 'şeytan karışır', 'gelir zamanı', 'yuvasını sever'],
    c: ['yoksa geceleri üşürsün', 'ama yerler ıslanır', 'patron da karışır', 'depoyu kontrol et', 'ben yatağımı severim'],
    d: ['taşıma su ile değirmen dönmez', 'ne ekersen onu biçersin', 'boş çuval ayakta durmaz', 'iki elin sesi var'],
    e: ['kahve ile toplantı döner', 'bazen sirke biçersin', 'çanta sabaha düşer', 'bildirim sesi yorar'],
  },
  absurt: {
    a: ['kedim', 'buzdolabımdaki yoğurt', 'asansör', 'telefonum', 'market poşeti', 'bitkim', 'kumandam'],
    b: ['bana CV önerdi', 'benden planlı', 'göz göze geldi', 'beni yalnız bıraktı', 'gürültüyle saklanıyor', 'daha düzenli'],
    c: ['referans vermiyor', 'ikimiz rol yaptık', 'şarj testinde kaldı', 'fiş barındırıyor', 'isim bile yok', 'emlakçılık yapıyor'],
    d: ['pazartesi kahvesiz filozof olmak', 'çorap çamaşırda kaybolur', 'ayna bugün nazikti', 'salı sadece yorgun'],
    e: ['tehlikelidir', 'ihanettir', 'yüz ifadem düzelmiş', 'felsefe yapıyorum'],
  },
  ofis: {
    a: ['bu sprintte', 'toplantıda', 'rapor sonrası', 'deadline öncesi', 'sunumda', 'ekip toplantısında'],
    b: ['sinerji optimize edildi', 'özet rapor istendi', 'asenkron çalışıyoruz', 'fikir disruptive değil', 'iş akışı dijitalleşti'],
    c: ['kimse anlamadı', 'bir saat uzadı', 'takvim güldü', 'slayt ikiye katlandı', 'geri dönüş gelmedi'],
    d: ['kısaltmak için yine toplantı yaptık', 'kahve yanında konuşuldu', 'pizza ile ekip ruhu geldi', 'kağıt yığını büyüdü'],
    e: ['ama tokuz', 'sonuç belirsiz', 'sorun çözülmedi', 'herkes aynı anda yazdı'],
  },
  gunluk: {
    a: ['sabah erken kalktım', 'diyete başladım', 'trafikteydim', 'ev temizliğinde', 'dizi izlerken', 'alışverişte'],
    b: ['kahve yetmedi', 'salata mutluydu', 'kimse yetişemedi', 'yeni oda buldum', 'gece oldu', 'liste uzadı'],
    c: ['yatağa geri döndüm', 'ben değilim', 'alarm en sadık ilişkim', 'makine bitti dedi', 'uyku planı devreye girdi'],
    d: ['spor üyeliğim evde az', 'üç kez ertele bastım', 'kasada hikâye oldu', 'henüz uyumadım'],
    e: ['ben yorgunum', 'ritmi farklı', 'saat fark etmedi', 'bugün üretken olurum'],
  },
  iliski: {
    a: ['mesajıma', 'ilişkimiz', 'dün akşam', 'plan yaptık', 'konuşurken', 'barışma mesajında'],
    b: ['üç nokta geldi', 'wifi gibi', 'özledim dedi', 'yorgunuz diye iptal', 'story başka', 'özür bekledim'],
    c: ['üç gün analiz ettim', 'şifre istiyor', 'çevrimiçi görmedim', 'detay belirsiz', 'telefona bakıyordu', 'geri dönmedi'],
    d: ['seninle konuşmak güzel', 'romantik akşam iptal', 'kalbimi verdim', 'gelecek planı konuştuk'],
    e: ['önce kiminle konuştuğunu söyle', 'iade politikası yok', 'ama plan farklıydı', 'dinliyorum dedi'],
  },
}

const pick = (items) => items[Math.floor(Math.random() * items.length)]

const countWords = (text) => text.trim().split(/\s+/).filter(Boolean).length

const capitalize = (text) => text.charAt(0).toLocaleUpperCase('tr') + text.slice(1)

const resolveCategory = (categoryId) =>
  categoryId === 'random' ? pick(CATEGORY_IDS) : categoryId

const buildChunk = (bank) => {
  const pattern = pick([0, 1, 2, 3, 4])
  switch (pattern) {
    case 0:
      return `${pick(bank.a)} ${pick(bank.b)}`
    case 1:
      return `${pick(bank.a)} ${pick(bank.b)}, ${pick(bank.c)}`
    case 2:
      return `${pick(bank.d)}, ${pick(bank.e)}`
    case 3:
      return `${pick(bank.b)} ${pick(bank.c)}`
    default:
      return `${pick(bank.a)} ${pick(bank.e)}`
  }
}

const joinParts = (parts, sentenceCount) => {
  if (parts.length === 0) return ''
  if (sentenceCount <= 1 || parts.length === 1) {
    return capitalize(parts.join(', '))
  }

  return parts.map((part, index) => (index === 0 ? capitalize(part) : part)).join('. ')
}

export const generatePhrase = (categoryId = 'random') => {
  const category = resolveCategory(categoryId)
  const bank = BANKS[category]
  const sentenceCount = 1 + Math.floor(Math.random() * 3)

  for (let attempt = 0; attempt < 40; attempt++) {
    const parts = []
    let words = 0

    while (words < MIN_WORDS && parts.length < 5) {
      parts.push(buildChunk(bank))
      words = countWords(parts.join(', '))
    }

    while (words > MAX_WORDS && parts.length > 1) {
      parts.pop()
      words = countWords(parts.join(', '))
    }

    if (words < MIN_WORDS || words > MAX_WORDS) continue

    const text = joinParts(parts, sentenceCount)
    const wordCount = countWords(text)

    if (wordCount >= MIN_WORDS && wordCount <= MAX_WORDS) {
      return {
        id: `gen-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        category,
        text,
        wordCount,
      }
    }
  }

  const fallback = capitalize(`${pick(bank.a)} ${pick(bank.b)}, ${pick(bank.c)}`)

  return {
    id: `gen-${Date.now()}`,
    category,
    text: fallback,
    wordCount: countWords(fallback),
  }
}

export const getRandomPhrase = (categoryId = 'random') => generatePhrase(categoryId)
