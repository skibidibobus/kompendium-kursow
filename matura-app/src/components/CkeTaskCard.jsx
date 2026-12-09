import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  Eye,
  FileText,
  HelpCircle,
  KeyRound,
  Lightbulb,
  XCircle,
} from 'lucide-react';
import { MathText } from './MathText';
import { DiagramRenderer } from './DiagramRenderer';
import { CodeBlock } from './CodeBlock';
import { checkNumericAnswer, checkTextAnswer } from '../utils/answerCheck';

export function resolvePublicAssetUrl(assetPath) {
  if (!assetPath || typeof assetPath !== 'string') return '';
  if (/^(https?:|data:|blob:)/i.test(assetPath)) return assetPath;
  const clean = assetPath.replace(/^\.?\//, '');
  const base =
    typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL
      ? import.meta.env.BASE_URL
      : './';
  const effectiveBase = base === '/' ? './' : base;
  const normalizedBase = effectiveBase.endsWith('/') ? effectiveBase : `${effectiveBase}/`;
  return `${normalizedBase}${clean}`;
}

export function CkeTaskCard({
  task,
  index,
  isSolved = false,
  onToggleTask,
  topicTitle = null,
}) {
  const [hintOpen, setHintOpen] = useState(false);
  const [solOpen, setSolOpen] = useState(false);
  const [dataPreviewOpen, setDataPreviewOpen] = useState(false);
  const [numericInputs, setNumericInputs] = useState({});
  const [numericStatus, setNumericStatus] = useState({});
  const [textInputs, setTextInputs] = useState({});
  const [textStatus, setTextStatus] = useState({});
  const [choiceSelection, setChoiceSelection] = useState({});
  const [choiceChecked, setChoiceChecked] = useState({});
  const [tfSelection, setTfSelection] = useState({});
  const [tfChecked, setTfChecked] = useState({});

  const subtasks = Array.isArray(task.subtasks) && task.subtasks.length > 0 ? task.subtasks : null;
  const isOittiiTask =
    String(task?.id || '').startsWith('oitp-') || String(task?.deptId || '').startsWith('oitp-');
  const dataFiles = Array.isArray(task.dataFiles)
    ? task.dataFiles
    : task.dataFile
      ? [task.dataFile]
      : [];

  const checkNumericValue = (key, rawVal, expectedValue, tolerance) => {
    const res = checkNumericAnswer(rawVal, expectedValue, tolerance);
    if (!res.valid) {
      setNumericStatus((prev) => ({ ...prev, [key]: 'invalid' }));
      return false;
    }
    setNumericStatus((prev) => ({ ...prev, [key]: res.ok ? 'ok' : 'wrong' }));
    return res.ok;
  };

  const checkTextValue = (key, rawVal, expectedText, caseSensitive = false) => {
    const res = checkTextAnswer(rawVal, expectedText, caseSensitive);
    if (!res.valid) {
      setTextStatus((prev) => ({ ...prev, [key]: 'invalid' }));
      return false;
    }
    setTextStatus((prev) => ({ ...prev, [key]: res.ok ? 'ok' : 'wrong' }));
    return res.ok;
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

  const handleTopTextCheck = () => {
    const ok = checkTextValue(
      'main',
      textInputs.main,
      task.expectedText,
      task.caseSensitive
    );
    if (ok && !isSolved) {
      onToggleTask?.(task.id);
    }
  };

  const handleSubtaskNumericCheck = (sKey, st) => {
    checkNumericValue(sKey, numericInputs[sKey], st.expectedValue, st.tolerance);
  };

  const handleSubtaskTextCheck = (sKey, st) => {
    checkTextValue(sKey, textInputs[sKey], st.expectedText, st.caseSensitive);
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
            src={resolvePublicAssetUrl(task.figureImage)}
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

      {task.codeSnippet && (
        <CodeBlock
          code={task.codeSnippet.code}
          lang={task.codeSnippet.lang || (isOittiiTask ? 'Kod / konfiguracja' : 'Pseudokod CKE')}
          title={task.codeSnippet.title || ''}
        />
      )}

      {dataFiles.length > 0 && (
        <div className="cke-data-files">
          <div className="cke-data-files-row">
            <span className="cke-data-label">{isOittiiTask ? 'Pliki zadania OIT_TIF:' : 'Pliki z danymi CKE:'}</span>
            {dataFiles.map((df) => (
              <a
                key={df.name}
                href={resolvePublicAssetUrl(df.path)}
                download={df.name}
                className="secondary-btn cke-data-dl-btn"
                style={{ textDecoration: 'none' }}
              >
                <Download size={14} />
                {df.name}
              </a>
            ))}
            {dataFiles.some((df) => df.preview) && (
              <button
                type="button"
                className="secondary-btn cke-data-dl-btn"
                onClick={() => setDataPreviewOpen((v) => !v)}
              >
                <Eye size={14} />
                {dataPreviewOpen ? 'Ukryj próbkę' : 'Podgląd próbki danych'}
              </button>
            )}
          </div>
          {dataPreviewOpen && (
            <div className="cke-data-preview-list">
              {dataFiles
                .filter((df) => df.preview)
                .map((df) => (
                  <div key={df.name} className="cke-data-preview-box">
                    <div className="cke-data-preview-name">{df.name} (początek pliku)</div>
                    <pre className="code-block-pre">{df.preview}</pre>
                  </div>
                ))}
            </div>
          )}
        </div>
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

                {st.codeSnippet && (
                  <CodeBlock
                    code={st.codeSnippet.code}
                    lang={st.codeSnippet.lang || (isOittiiTask ? 'Kod / konfiguracja' : 'Pseudokod CKE')}
                    title={st.codeSnippet.title || ''}
                  />
                )}

                {st.type === 'text' && st.expectedText !== undefined && (
                  <div className="task-answer-row" style={{ marginBottom: 4 }}>
                    <label className="task-answer-label" htmlFor={`ans-txt-${sKey}`}>
                      {st.inputLabel || 'Twoja odpowiedź:'}
                    </label>
                    <div className="task-answer-controls">
                      <input
                        id={`ans-txt-${sKey}`}
                        type="text"
                        className="task-answer-input"
                        placeholder={st.placeholder || 'Wpisz odpowiedź...'}
                        value={textInputs[sKey] || ''}
                        onChange={(e) =>
                          setTextInputs((prev) => ({ ...prev, [sKey]: e.target.value }))
                        }
                      />
                      <button
                        type="button"
                        className="primary-btn"
                        style={{ padding: '7px 14px', fontSize: '0.84rem' }}
                        onClick={() => handleSubtaskTextCheck(sKey, st)}
                      >
                        Sprawdź
                      </button>
                    </div>
                    {textStatus[sKey] === 'ok' && (
                      <div className="task-feedback ok">
                        <CheckCircle2 size={15} /> Poprawna odpowiedź!
                      </div>
                    )}
                    {textStatus[sKey] === 'wrong' && (
                      <div className="task-feedback wrong">
                        <HelpCircle size={15} /> Nie zgadza się z {isOittiiTask ? 'kluczem OIT_TIF' : 'kluczem CKE'} — sprawdź zapis i format wyniku.
                      </div>
                    )}
                    {textStatus[sKey] === 'invalid' && (
                      <div className="task-feedback wrong">
                        Wpisz odpowiedź przed sprawdzeniem.
                      </div>
                    )}
                  </div>
                )}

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
                        <HelpCircle size={15} /> Nie zgadza się z {isOittiiTask ? 'kluczem OIT_TIF' : 'kluczem CKE'} — sprawdź jednostki i obliczenia.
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
                            <XCircle size={15} /> Błędny wybór — sprawdź {isOittiiTask ? 'klucz OIT_TIF' : 'klucz CKE'} poniżej.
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
                              <XCircle size={15} /> Część ocen jest błędna — sprawdź {isOittiiTask ? 'klucz OIT_TIF' : 'klucz CKE'}.
                            </>
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {st.type === 'open' && (
                  <div className="cke-open-note">
                    {isOittiiTask
                      ? 'Zadanie otwarte OIT_TIF — zaprojektuj rozwiązanie / konfigurację na brudno, a następnie porównaj z kluczem oceniania poniżej.'
                      : 'Zadanie otwarte CKE — rozwiąż na kartce (wzór literowy + obliczenia + jednostka), a następnie porównaj z kluczem oceniania poniżej.'}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* Single-part numeric or text task input */
        <>
          {task.expectedValue !== undefined && (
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
                  <HelpCircle size={15} /> Spróbuj ponownie lub zajrzyj do podpowiedzi / {isOittiiTask ? 'klucza OIT_TIF' : 'klucza CKE'}.
                </div>
              )}
              {numericStatus.main === 'invalid' && (
                <div className="task-feedback wrong">
                  Wpisz liczbę (np. 4.5 lub 4,5).
                </div>
              )}
            </div>
          )}

          {task.expectedText !== undefined && (
            <div className="task-answer-row">
              <label className="task-answer-label" htmlFor={`ans-txt-${task.id}`}>
                {task.inputLabel || 'Twoja odpowiedź:'}
              </label>
              <div className="task-answer-controls">
                <input
                  id={`ans-txt-${task.id}`}
                  type="text"
                  className="task-answer-input"
                  placeholder={task.placeholder || 'Wpisz odpowiedź...'}
                  value={textInputs.main || ''}
                  onChange={(e) =>
                    setTextInputs((prev) => ({ ...prev, main: e.target.value }))
                  }
                />
                <button
                  type="button"
                  className="primary-btn"
                  style={{ padding: '7px 14px', fontSize: '0.85rem' }}
                  onClick={handleTopTextCheck}
                >
                  Sprawdź
                </button>
              </div>
              {textStatus.main === 'ok' && (
                <div className="task-feedback ok">
                  <CheckCircle2 size={15} /> Poprawna odpowiedź!
                </div>
              )}
              {textStatus.main === 'wrong' && (
                <div className="task-feedback wrong">
                  <HelpCircle size={15} /> Nie zgadza się z {isOittiiTask ? 'kluczem OIT_TIF' : 'kluczem CKE'} — sprawdź zapis i format wyniku.
                </div>
              )}
              {textStatus.main === 'invalid' && (
                <div className="task-feedback wrong">
                  Wpisz odpowiedź przed sprawdzeniem.
                </div>
              )}
            </div>
          )}
        </>
      )}

      <div className="exam-task-actions">
        {task.hint && (
          <button
            type="button"
            className="secondary-btn"
            onClick={() => setHintOpen((v) => !v)}
          >
            <Lightbulb size={15} />
            {hintOpen
              ? isOittiiTask
                ? 'Ukryj wskazówkę techniczną'
                : 'Ukryj wskazówkę CKE'
              : isOittiiTask
                ? 'Wskazówka techniczna'
                : 'Wskazówka (Karta Wzorów)'}
            {hintOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
        )}

        <button
          type="button"
          className="secondary-btn"
          onClick={() => setSolOpen((v) => !v)}
        >
          {solOpen
            ? isOittiiTask
              ? 'Ukryj rozwiązanie i klucz OIT_TIF'
              : 'Ukryj rozwiązanie i klucz CKE'
            : isOittiiTask
              ? 'Rozwiązanie krok po kroku + klucz OIT_TIF'
              : 'Rozwiązanie krok po kroku + klucz CKE'}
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
          <div className="callout-title">{isOittiiTask ? 'Wskazówka techniczna OIT_TIF' : 'Wskazówka i Karta Wzorów CKE'}</div>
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
                  {st.solutionCode && (
                    <CodeBlock
                      code={st.solutionCode.code}
                      lang={st.solutionCode.lang || 'C++'}
                      title={st.solutionCode.title || 'Rozwiązanie wzorcowe'}
                    />
                  )}
                  {st.ckeKey && st.ckeKey.length > 0 && (
                    <div className="callout emerald" style={{ marginTop: 8, marginBottom: 0 }}>
                      <div className="callout-title">
                        {isOittiiTask ? 'Zasady oceniania (Klucz OIT_TIF)' : 'Zasady oceniania (Klucz CKE)'} — Zad. {st.num}
                      </div>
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
                  <strong>{isOittiiTask ? 'Poprawna odpowiedź (OIT_TIF):' : 'Oficjalna odpowiedź CKE:'}</strong> <MathText text={task.officialAnswer} />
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
              {task.solutionCode && (
                <CodeBlock
                  code={task.solutionCode.code}
                  lang={task.solutionCode.lang || 'C++'}
                  title={task.solutionCode.title || 'Rozwiązanie wzorcowe'}
                />
              )}
              {task.ckeKey && task.ckeKey.length > 0 && (
                <div className="callout emerald" style={{ marginTop: 10 }}>
                  <div className="callout-title">
                    {isOittiiTask ? 'Zasady oceniania (Klucz OIT_TIF)' : 'Zasady oceniania (Klucz CKE)'}
                  </div>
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
