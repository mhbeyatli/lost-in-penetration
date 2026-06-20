import express from 'express'
import cors from 'cors'
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_FILE = path.join(__dirname, 'data', 'votes.json')

const readVotes = async () => {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf-8')
    return JSON.parse(raw)
  } catch {
    return { votes: [] }
  }
}

const writeVotes = async (data) => {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true })
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2))
}

const buildScoreboard = (votes) => {
  const pairs = {}

  for (const vote of votes) {
    const key = `${vote.fromLang}|${vote.toLang}`
    if (!pairs[key]) {
      pairs[key] = {
        fromLang: vote.fromLang,
        toLang: vote.toLang,
        pairKey: key,
        count: 0,
      }
    }
    pairs[key].count++
  }

  const board = Object.values(pairs).sort((a, b) => b.count - a.count)
  return { board, totalVotes: votes.length }
}

export const createApp = ({ serveStatic = false } = {}) => {
  const app = express()
  app.use(cors())
  app.use(express.json())

  app.get('/api/scoreboard', async (_req, res) => {
    const data = await readVotes()
    res.json(buildScoreboard(data.votes))
  })

  app.post('/api/votes', async (req, res) => {
    const { fromLang, toLang, phraseId, category } = req.body

    if (!fromLang || !toLang) {
      return res.status(400).json({ error: 'Dil çifti gerekli' })
    }

    const data = await readVotes()
    data.votes.push({
      fromLang,
      toLang,
      pairKey: `${fromLang}|${toLang}`,
      phraseId: phraseId ?? null,
      category: category ?? null,
      createdAt: new Date().toISOString(),
    })

    await writeVotes(data)
    res.json(buildScoreboard(data.votes))
  })

  if (serveStatic) {
    const distPath = path.join(__dirname, '..', 'dist')
    app.use(express.static(distPath))
    app.get(/^(?!\/api).*/, (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'))
    })
  }

  return app
}
