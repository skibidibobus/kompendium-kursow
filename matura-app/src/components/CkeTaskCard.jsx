import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  HelpCircle,
  KeyRound,
  Lightbulb,
  XCircle,
} from 'lucide-react';
import { MathText } from './MathText';
import { DiagramRenderer } from './DiagramRenderer';

export function CkeTaskCard({
  task,
  index,
  isSolved = false,
  onToggleTask,
  topicTitle = null,
}) {
  const [hintOpen, setHintOpen] = useState(false);
  const [solOpen, setSolOpen] = useState(false);
  const [numericInputs, setNumericInputs] = useState({});
  const [numericStatus, setNumericStatus] = useState({});
  const [choiceSelection, setChoiceSelection] = useState({});
  const [choiceChecked, setChoiceChecked] = useState({});
  const [tfSelection, setTfSelection] = useState({});
  const [tfChecked, setTfChecked] = useState({});

  const subtasks = Array.isArray(task.subtasks) && task.subtasks.length > 0 ? task.subtasks : null;

  const checkNumericValue = (key, rawVal, expectedValue, tolerance) => {
    const cleaned = (rawVal || '').trim().replace(',', '.').replace(/\s+/g, '');
    const num = Number.parseFloat(cleaned);
    if (!Number.isFinite(num) || expectedValue === undefined) {
      setNumericStatus((prev) => ({ ...prev, [key]: 'invalid' }));
      return false;
    }
    const tol = tolerance ?? Math.max(0.05 * Math.abs(expectedValue || 1), 1e-9);
    const ok = Math.abs(num - expectedValue) <= tol;
    setNumericStatus((prev) => ({ ...prev, [key]: ok ? 'ok' : 'wrong' }));
    return ok;
  };

  const handleTopNumericCheck = () => {
    const ok = checkNumericValue(
      'main',
      numericInputs.main,
      task.expectedValue,
      task.tolerance
    );
    if (ok && !isSolved) {
      onToggleTask?.(task.id);
    }
  };

  const handleSubtaskNumericCheck = (sKey, st) => {
    checkNumericValue(sKey, numericInputs[sKey], st.expectedValue, st.tolerance);
  };

  const handleChoiceSelect = (sKey, optIdx) => {
    setChoiceSelection((prev) => ({ ...prev, [sKey]: optIdx }));
    setChoiceChecked((prev) => ({ ...prev, [sKey]: true }));
  };

  const handleTfToggle = (sKey, rowIdx, val) => {
    setTfSelection((prev) => ({
      ...prev,
      [sKey]: { ...(prev[sKey] || {}), [rowIdx]: val },
    }));
    setTfChecked((prev) => ({ ...prev, [sKey]: false }));
  };

  const handleTfCheck = (sKey) => {
    setTfChecked((prev) => ({ ...prev, [sKey]: true }));
  };

  return (
    <article className={`exam-task-card ${isSolved ? 'solved' : ''}`}>
      <div className="exam-task-head">
        <div className="exam-task-meta">
          <span className="note-badge">{task.source}</span>
          <span className="task-pts-badge">{task.maxPoints} pkt</span>
          <span className={`task-diff-badge diff-${task.difficulty || 'standard'}`}>
            {task.difficulty || 'standard'}
          </span>
          {topicTitle && (
            <span className="task-topic-badge" title={topicTitle}>
              {topicTitle}
            </span>
          )}
        </div>
        <button
          type="button"
          className={`check-note-btn ${isSolved ? 'checked' : ''}`}
          onClick={() => onToggleTask?.(task.id)}
        >
          <Check size={14} />
          {isSolved ? 'Zaliczone' : 'Oznacz jako rozwiązane'}
        </button>
      </div>

      <h3 className="exam-task-title">
        {index !== undefined ? `Zadanie ${index + 1}. ` : ''}
        <MathText text={task.title} />
      </h3>

      {task.prompt && (
        <div className="exam-task-body">
          <MathText text={task.prompt} />
        </div>
      )}

      {task.figureImage && (
        <figure className="cke-figure-frame">
          <img
            src={task.figureImage}
            alt={task.figureCaption || `Rysunek do zadania: ${task.title}`}
            className="cke-figure-img"
            loading="lazy"
          />
          {task.figureCaption && (
            <figcaption className="cke-figure-caption">
              <MathText text={task.figureCaption} />
            </figcaption>
          )}
        </figure>
      )}

      {task.svgId && (
        <DiagramRenderer
          svgId={task.svgId}
          title={task.diagramTitle}
          caption={task.diagramCaption}
        />
      )}

      {/* Multi-part official CKE subtasks */}
      {subtasks ? (
        <div className="cke-subtasks-list">
          {subtasks.map((st, sIdx) => {
            const sKey = `${task.id}-st-${sIdx}`;
            const numState = numericStatus[sKey];
            const chosenIdx = choiceSelection[sKey];
            const isChoiceChecked = !!choiceChecked[sKey];
            const tfRowAnswers = tfSelection[sKey] || {};
            const isTfChecked = !!tfChecked[sKey];
            const allTfCorrect =
              isTfChecked &&
              Array.isArray(st.statements) &&
              st.statements.every((row, rIdx) => tfRowAnswers[rIdx] === row.answer);

            return (
              <div key={sKey} className="cke-subtask-box">
                <div className="cke-subtask-head">
                  <strong>Zadanie {st.num}</strong>
                  <span className="task-pts-badge">0–{st.maxPoints} pkt</span>
                </div>

                <div className="cke-subtask-prompt">
                  <MathText text={st.prompt} />
                </div>

                {st.type === 'numeric' && st.expectedValue !== undefined && (
                  <div className="task-answer-row" style={{ marginBottom: 4 }}>
                    <label className="task-answer-label" htmlFor={`ans-${sKey}`}>
                      Twoja odpowiedź liczbowa {st.unit ? `(${st.unit})` : ''}:
                    </label>
                    <div className="task-answer-controls">
                      <input
                        id={`ans-${sKey}`}
                        type="text"
                        className="task-answer-input"
                        placeholder="np. 12.5"
                        value={numericInputs[sKey] || ''}
                        onChange={(e) =>
                          setNumericInputs((prev) => ({ ...prev, [sKey]: e.target.value }))
                        }
                      />
                      <button
                        type="button"
                        className="primary-btn"
                        style={{ padding: '7px 14px', fontSize: '0.84rem' }}
                        onClick={() => handleSubtaskNumericCheck(sKey, st)}
                      >
                        Sprawdź
                      </button>
                    </div>
                    {numState === 'ok' && (
                      <div className="task-feedback ok">
                        <CheckCircle2 size={15} /> Poprawna wartość!
                      </div>
                    )}
                    {numState === 'wrong' && (
                      <div className="task-feedback wrong">
                        <HelpCircle size={15} /> Nie zgadza się z kluczem CKE — sprawdź jednostki i obliczenia.
                      </div>
                    )}
                    {numState === 'invalid' && (
                      <div className="task-feedback wrong">
                        Wpisz liczbę (np. 4.5 lub 4,5).
                      </div>
                    )}
                  </div>
                )}

                {st.type === 'choice' && Array.isArray(st.options) && (
                  <div className="cke-choice-grid">
                    {st.options.map((opt, oIdx) => {
                      const isSel = chosenIdx === oIdx;
                      const isRight = oIdx === st.correctIndex;
                      let stateClass = '';
                      if (isChoiceChecked) {
                        if (isRight) stateClass = 'correct';
                        else if (isSel && !isRight) stateClass = 'wrong';
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          className={`cke-choice-btn ${isSel ? 'selected' : ''} ${stateClass}`}
                          onClick={() => handleChoiceSelect(sKey, oIdx)}
                        >
                          <MathText text={opt} />
                        </button>
                      );
                    })}
                    {isChoiceChecked && (
                      <div
                        className={`task-feedback ${
                          chosenIdx === st.correctIndex ? 'ok' : 'wrong'
                        }`}
                      >
                        {chosenIdx === st.correctIndex ? (
                          <>
                            <CheckCircle2 size={15} /> Poprawna odpowiedź!
                          </>
                        ) : (
                          <>
                            <XCircle size={15} /> Błędny wybór — sprawdź klucz CKE poniżej.
                          </>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {st.type === 'tf' && Array.isArray(st.statements) && (
                  <div className="cke-tf-block">
                    <div className="cke-tf-table">
                      {st.statements.map((row, rIdx) => {
                        const sel = tfRowAnswers[rIdx];
                        const rowOk = isTfChecked && sel === row.answer;
                        const rowBad = isTfChecked && sel !== row.answer;
                        return (
                          <div
                            key={rIdx}
                            className={`cke-tf-row ${rowOk ? 'ok' : ''} ${rowBad ? 'bad' : ''}`}
                          >
                            <div className="cke-tf-text">
                              <span className="cke-tf-num">{rIdx + 1}.</span>{' '}
                              <MathText text={row.text} />
                            </div>
                            <div className="cke-tf-btns">
                              {['P', 'F'].map((letter) => (
                                <button
                                  key={letter}
                                  type="button"
                                  className={`cke-tf-pill ${sel === letter ? 'active' : ''}`}
                                  onClick={() => handleTfToggle(sKey, rIdx, letter)}
                                >
                                  {letter}
                                </button>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8, flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="primary-btn"
                        style={{ padding: '6px 13px', fontSize: '0.82rem' }}
                        onClick={() => handleTfCheck(sKey)}
                      >
                        Sprawdź P/F
                      </button>
                      {isTfChecked && (
                        <span className={`task-feedback ${allTfCorrect ? 'ok' : 'wrong'}`} style={{ marginTop: 0 }}>
                          {allTfCorrect ? (
                            <>
                              <CheckCircle2 size={15} /> Wszystkie zdania poprawnie ocenione!
                            </>
                          ) : (
                            <>
                              <XCircle size={15} /> Część ocen jest błędna — sprawdź klucz CKE.
                            </>
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {st.type === 'open' && (
                  <div className="cke-open-note">
                    Zadanie otwarte CKE — rozwiąż na kartce (wzór literowy + obliczenia + jednostka), a następnie porównaj z kluczem oceniania poniżej.
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* Single-part numeric task input */
        task.expectedValue !== undefined && (
          <div className="task-answer-row">
            <label className="task-answer-label" htmlFor={`ans-${task.id}`}>
              Twoja odpowiedź liczbowa {task.unit ? `(${task.unit})` : ''}:
            </label>
            <div className="task-answer-controls">
              <input
                id={`ans-${task.id}`}
                type="text"
                className="task-answer-input"
                placeholder="np. 12.5"
                value={numericInputs.main || ''}
                onChange={(e) =>
                  setNumericInputs((prev) => ({ ...prev, main: e.target.value }))
                }
              />
              <button
                type="button"
                className="primary-btn"
                style={{ padding: '7px 14px', fontSize: '0.85rem' }}
                onClick={handleTopNumericCheck}
              >
                Sprawdź
              </button>
            </div>
            {numericStatus.main === 'ok' && (
              <div className="task-feedback ok">
                <CheckCircle2 size={15} /> Poprawna wartość!
              </div>
            )}
            {numericStatus.main === 'wrong' && (
              <div className="task-feedback wrong">
                <HelpCircle size={15} /> Spróbuj ponownie lub zajrzyj do podpowiedzi / klucza CKE.
              </div>
            )}
            {numericStatus.main === 'invalid' && (
              <div className="task-feedback wrong">
                Wpisz liczbę (np. 4.5 lub 4,5).
              </div>
            )}
          </div>
        )
      )}

      <div className="exam-task-actions">
        {task.hint && (
          <button
            type="button"
            className="secondary-btn"
            onClick={() => setHintOpen((v) => !v)}
          >
            <Lightbulb size={15} />
            {hintOpen ? 'Ukryj wskazówkę CKE' : 'Wskazówka (Karta Wzorów)'}
            {hintOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
        )}

        <button
          type="button"
          className="secondary-btn"
          onClick={() => setSolOpen((v) => !v)}
        >
          {solOpen ? 'Ukryj rozwiązanie i klucz CKE' : 'Rozwiązanie krok po kroku + klucz CKE'}
          {solOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>

        {task.examPdfUrl && (
          <a
            href={task.examPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-btn cke-pdf-link"
            style={{ textDecoration: 'none' }}
          >
            <FileText size={14} />
            Arkusz PDF
          </a>
        )}

        {task.keyPdfUrl && (
          <a
            href={task.keyPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-btn cke-pdf-link"
            style={{ textDecoration: 'none' }}
          >
            <KeyRound size={14} />
            Klucz PDF
          </a>
        )}

        {task.arkuszeUrl && !task.examPdfUrl && (
          <a
            href={task.arkuszeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-btn"
            style={{ textDecoration: 'none' }}
          >
            <ExternalLink size={14} />
            arkusze.pl
          </a>
        )}
      </div>

      {hintOpen && task.hint && (
        <div className="callout amber" style={{ marginTop: 12 }}>
          <div className="callout-title">Wskazówka i Karta Wzorów CKE</div>
          <p style={{ margin: 0 }}>
            <MathText text={task.hint} />
          </p>
        </div>
      )}

      {solOpen && (
        <div className="task-solution-box">
          {subtasks ? (
            <div className="cke-subtask-solutions">
              {subtasks.map((st, sIdx) => (
                <div key={sIdx} className="cke-subtask-sol-item">
                  <div className="cke-subtask-sol-head">
                    <strong>Zadanie {st.num}</strong>
                    {st.officialAnswer && (
                      <span className="cke-official-ans-pill">
                        Odpowiedź: <MathText text={st.officialAnswer} />
                      </span>
                    )}
                  </div>
                  {st.solutionSteps && st.solutionSteps.length > 0 && (
                    <ol className="cke-sol-steps-list">
                      {st.solutionSteps.map((step, i) => (
                        <li key={i}>
                          <MathText text={step} />
                        </li>
                      ))}
                    </ol>
                  )}
                  {st.ckeKey && st.ckeKey.length > 0 && (
                    <div className="callout emerald" style={{ marginTop: 8, marginBottom: 0 }}>
                      <div className="callout-title">Zasady oceniania (Klucz CKE) — Zad. {st.num}</div>
                      <ul>
                        {st.ckeKey.map((rule, rIdx) => (
                          <li key={rIdx}>
                            <MathText text={rule} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <>
              {task.officialAnswer && (
                <div style={{ marginBottom: 8 }}>
                  <strong>Oficjalna odpowiedź CKE:</strong> <MathText text={task.officialAnswer} />
                </div>
              )}
              {task.solutionSteps && task.solutionSteps.length > 0 && (
                <div className="task-solution-steps">
                  <strong>Rozwiązanie krok po kroku:</strong>
                  <ol>
                    {task.solutionSteps.map((step, sIdx) => (
                      <li key={sIdx}>
                        <MathText text={step} />
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              {task.ckeKey && task.ckeKey.length > 0 && (
                <div className="callout emerald" style={{ marginTop: 10 }}>
                  <div className="callout-title">Zasady oceniania (Klucz CKE)</div>
                  <ul>
                    {task.ckeKey.map((rule, rIdx) => (
                      <li key={rIdx}>
                        <MathText text={rule} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </article>
  );
}
