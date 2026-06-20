import { getLanguageName } from '../constants/languages'

export const TranslationSteps = ({ steps, fullChain, loading, activeStep }) => (
  <div className="steps-panel">
    <div className="chain-path">
      {fullChain.map((lang, index) => (
        <span key={`${lang}-${index}`} className="chain-lang">
          {getLanguageName(lang)}
          {index < fullChain.length - 1 && <span className="chain-arrow">→</span>}
        </span>
      ))}
    </div>

    <div className="steps-grid">
      <div className="steps-col-header">
        <span>Çeviri</span>
        <span>Türkçe Ayna</span>
      </div>

      {steps.map((step) => (
        <div
          key={step.index}
          className={`step-row ${loading && step.index === activeStep ? 'step-active' : ''}`}
        >
          <div className="step-meta">
            <span className="step-number">{step.index + 1}</span>
            {step.index === 0 ? (
              <span className="step-route">Orijinal · Türkçe</span>
            ) : (
              <span className="step-route">
                {getLanguageName(step.fromLang)} → {getLanguageName(step.toLang)}
              </span>
            )}
          </div>
          <div className="step-columns">
            <p className="step-foreign">{step.text}</p>
            <p className={`step-turkish ${step.index > 0 ? 'step-drift' : ''}`}>
              {step.turkishText}
            </p>
          </div>
        </div>
      ))}

      {loading && steps.length < fullChain.length && (
        <div className="step-row step-loading">
          <div className="step-meta">
            <span className="step-number">{steps.length + 1}</span>
            <span className="step-route">
              {getLanguageName(fullChain[steps.length - 1])} →{' '}
              {getLanguageName(fullChain[steps.length])}
            </span>
          </div>
          <div className="loader">
            <span />
            <span />
            <span />
          </div>
        </div>
      )}
    </div>
  </div>
)
