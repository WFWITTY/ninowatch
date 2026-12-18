import { useState } from 'react'
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

export default function Quiz({ questions }) {
  const { t } = useLanguage()
  const [answers, setAnswers] = useState({})

  const finished = Object.keys(answers).length === questions.length
  const score = questions.filter((q, i) => answers[i] === q.answer).length

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">{t('learn.testYourself')}</h2>
      <p className="mt-1 text-sm">Pick an answer for each question. You will see instantly if you are right.</p>

      <div className="mt-5 space-y-6">
        {questions.map((q, i) => {
          const chosen = answers[i]
          const answered = chosen !== undefined
          const correct = chosen === q.answer

          return (
            <fieldset key={q.question}>
              <legend className="text-base font-semibold text-ocean">
                {i + 1}. {q.question}
              </legend>

              <div className="mt-3 space-y-2">
                {q.options.map((option, o) => {
                  let style = 'border-slate-200'
                  if (answered && o === q.answer) style = 'border-normal bg-normal/10'
                  else if (answered && o === chosen) style = 'border-warning bg-warning/10'

                  return (
                    <label
                      key={option}
                      className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${style} ${
                        answered ? '' : 'cursor-pointer hover:border-lagoon'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${i}`}
                        checked={chosen === o}
                        disabled={answered}
                        onChange={() => setAnswers({ ...answers, [i]: o })}
                        className="h-4 w-4 accent-lagoon"
                      />
                      {option}
                    </label>
                  )
                })}
              </div>

              {answered && (
                <p role="status" className="mt-3 flex gap-2 text-sm">
                  {correct ? (
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-normal" aria-hidden="true" />
                  ) : (
                    <XCircle size={18} className="mt-0.5 shrink-0 text-warning" aria-hidden="true" />
                  )}
                  <span>
                    <strong>{correct ? 'Correct.' : 'Not quite.'}</strong>{' '}
                    {!correct && `The correct answer is: ${q.options[q.answer]}. `}
                    {q.explanation}
                  </span>
                </p>
              )}
            </fieldset>
          )
        })}
      </div>

      {finished && (
        <div role="status" className="mt-6 rounded-xl bg-sand p-4">
          <p className="font-heading text-lg font-semibold text-ocean">
            You got {score} of {questions.length} correct
          </p>
          <p className="mt-1 text-sm">
            {score === questions.length
              ? 'Great work. You can mark this lesson as complete.'
              : 'Read the key takeaways again and try once more.'}
          </p>
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="mt-3 inline-flex items-center gap-1 rounded-full border border-ocean px-4 py-2 text-sm font-medium text-ocean transition hover:bg-ocean hover:text-white"
          >
            <RotateCcw size={14} aria-hidden="true" />
            Try again
          </button>
        </div>
      )}
    </section>
  )
}