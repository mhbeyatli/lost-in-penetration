import { getLanguageName } from '../constants/languages'

export const Scoreboard = ({ board, totalVotes, loading }) => (
  <aside className="scoreboard">
    <div className="scoreboard-header">
      <h2>🌍 Dünya Skor Tablosu</h2>
      <p>En çok bozan dil eşleşmeleri</p>
    </div>

    {loading ? (
      <p className="scoreboard-empty">Yükleniyor...</p>
    ) : board.length === 0 ? (
      <p className="scoreboard-empty">Henüz oy yok. İlk sen ol!</p>
    ) : (
      <ol className="scoreboard-list">
        {board.map((entry, index) => (
          <li key={entry.pairKey} className={`scoreboard-item rank-${index + 1}`}>
            <span className="rank">#{index + 1}</span>
            <div className="pair-info">
              <span className="pair">
                {getLanguageName(entry.fromLang)} → {getLanguageName(entry.toLang)}
              </span>
              <span className="pair-bar-wrap">
                <span
                  className="pair-bar"
                  style={{ width: `${(entry.count / board[0].count) * 100}%` }}
                />
              </span>
            </div>
            <span className="vote-count">{entry.count}</span>
          </li>
        ))}
      </ol>
    )}

    {totalVotes > 0 && (
      <p className="scoreboard-total">{totalVotes.toLocaleString('tr-TR')} toplam oy</p>
    )}
  </aside>
)
