import { useCallback, useEffect, useState } from 'react'
import { LANGUAGE_CHAIN } from './constants/chain'
import { PHRASE_CATEGORIES, getCategoryName, generatePhrase } from './constants/phrases'
import { runTranslationChain } from './utils/translate'
import { fetchScoreboard, submitVote } from './utils/scoreboard'
import { Scoreboard } from './components/Scoreboard'
import { TranslationSteps } from './components/TranslationSteps'
import { VotePanel } from './components/VotePanel'
import './App.css'

const App = () => {
  const [categoryId, setCategoryId] = useState('random')
  const [activePhrase, setActivePhrase] = useState(null)
  const [steps, setSteps] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [activeStep, setActiveStep] = useState(0)
  const [hasVoted, setHasVoted] = useState(false)
  const [voting, setVoting] = useState(false)
  const [voteError, setVoteError] = useState(null)
  const [board, setBoard] = useState([])
  const [totalVotes, setTotalVotes] = useState(0)
  const [boardLoading, setBoardLoading] = useState(true)

  const isComplete = steps.length === LANGUAGE_CHAIN.length && !loading

  const loadScoreboard = useCallback(async () => {
    try {
      const data = await fetchScoreboard()
      setBoard(data.board)
      setTotalVotes(data.totalVotes)
    } catch {
      setBoard([])
      setTotalVotes(0)
    } finally {
      setBoardLoading(false)
    }
  }, [])

  const resetRound = useCallback(() => {
    setSteps([])
    setHasVoted(false)
    setVoteError(null)
    setError(null)
  }, [])

  const rollPhrase = useCallback(
    (nextCategoryId = categoryId) => {
      const phrase = generatePhrase(nextCategoryId)
      setActivePhrase(phrase)
      resetRound()
      return phrase
    },
    [categoryId, resetRound],
  )

  useEffect(() => {
    loadScoreboard()
    const interval = setInterval(loadScoreboard, 15000)
    return () => clearInterval(interval)
  }, [loadScoreboard])

  useEffect(() => {
    setActivePhrase(generatePhrase(categoryId))
    resetRound()
  }, [categoryId, resetRound])

  const handleStart = async () => {
    const phrase = rollPhrase(categoryId)

    setLoading(true)
    setError(null)
    setSteps([])
    setActiveStep(0)
    setHasVoted(false)
    setVoteError(null)

    try {
      await runTranslationChain(phrase.text, LANGUAGE_CHAIN, (step) => {
        setSteps((prev) => (step.index === 0 ? [step] : [...prev, step]))
        setActiveStep(step.index)
      })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleVote = async (step) => {
    setVoting(true)
    setVoteError(null)

    try {
      const data = await submitVote({
        fromLang: step.fromLang,
        toLang: step.toLang,
        phraseId: activePhrase?.id,
        category: activePhrase?.category,
      })
      setBoard(data.board)
      setTotalVotes(data.totalVotes)
      setHasVoted(true)
    } catch (err) {
      setVoteError(err.message)
    } finally {
      setVoting(false)
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Lost in Penetration</h1>
        <p className="subtitle">
          Türkçe bir cümle dünya dillere yolculuk ederken anlam kaybolur.
          Bozulmayı adım adım izle, en kötü dil eşleşmesine oy ver!
        </p>
      </header>

      <div className="layout">
        <main className="main">
          <section className="form">
            <div className="form-row">
              <label className="field">
                <span className="field-label">Kategori</span>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  disabled={loading}
                >
                  {PHRASE_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                className="random-btn"
                onClick={() => rollPhrase(categoryId)}
                disabled={loading}
              >
                Yeni Cümle
              </button>
            </div>

            {activePhrase?.text && (
              <div className="phrase-preview">
                <span className="field-label">
                  {getCategoryName(activePhrase.category)} · {activePhrase.wordCount} kelime
                </span>
                <p>"{activePhrase.text}"</p>
              </div>
            )}

            <button
              type="button"
              className="submit-btn"
              onClick={handleStart}
              disabled={loading || !activePhrase?.text}
            >
              {loading ? 'Çevriliyor...' : 'Çeviri Zincirini Başlat'}
            </button>
          </section>

          {error && <div className="error">{error}</div>}

          {(steps.length > 0 || loading) && (
            <TranslationSteps
              steps={steps}
              fullChain={LANGUAGE_CHAIN}
              loading={loading}
              activeStep={activeStep}
            />
          )}

          {isComplete && (
            <VotePanel
              steps={steps}
              onVote={handleVote}
              voting={voting}
              hasVoted={hasVoted}
              voteError={voteError}
            />
          )}
        </main>

        <Scoreboard board={board} totalVotes={totalVotes} loading={boardLoading} />
      </div>
    </div>
  )
}

export default App
