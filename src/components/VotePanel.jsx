import { getLanguageName } from '../constants/languages'

export const VotePanel = ({ steps, onVote, voting, hasVoted, voteError }) => {
  const votableSteps = steps.filter((step) => step.index > 0)

  if (votableSteps.length === 0) return null

  return (
    <section className="vote-panel">
      <h2>Anlam nerede en çok bozuldu?</h2>
      <p className="vote-hint">
        Sence hangi dil geçişinde şarkı sözü en çok deforme oldu? Oyunu dünya skor
        tablosuna katkıda bulun!
      </p>

      {hasVoted ? (
        <div className="vote-success">Oyun kaydedildi! Teşekkürler 🎉</div>
      ) : (
        <div className="vote-options">
          {votableSteps.map((step) => (
            <button
              key={step.index}
              type="button"
              className="vote-btn"
              disabled={voting}
              onClick={() => onVote(step)}
            >
              <span className="vote-pair">
                {getLanguageName(step.fromLang)} → {getLanguageName(step.toLang)}
              </span>
              <span className="vote-preview">"{step.turkishText}"</span>
            </button>
          ))}
        </div>
      )}

      {voteError && <p className="error">{voteError}</p>}
    </section>
  )
}
