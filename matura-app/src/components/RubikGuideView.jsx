import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Flame,
  Gamepad2,
  Sparkles,
  Timer,
  Zap,
} from 'lucide-react';
import { RubikText } from './RubikText';
import { DiagramRenderer } from './DiagramRenderer';
import { RubikCaseLab } from './RubikCaseLab';
import { RubikSandbox } from './RubikSandbox';

export function RubikGuideView({
  level,
  courseId,
  checkedNotes = {},
  onToggleNote,
  onGoToDrills,
  onGoToTimer,
  activeNoteId = null,
  onSelectNoteId,
  completedTasks = {},
  onToggleTask,
}) {
  const cubeSize = courseId === 'rubik2' ? 2 : 3;
  const notes = level?.notes || [];
  const isFirstLevel = level?.displayNum === 1;

  const [showSandbox, setShowSandbox] = useState(isFirstLevel);
  const [expandedCards, setExpandedCards] = useState({});

  const selectedIndex = activeNoteId ? notes.findIndex((n) => n.id === activeNoteId) : -1;
  const visibleNotes = selectedIndex >= 0 ? [notes[selectedIndex]] : notes;

  const toggleCard = (key) => {
    setExpandedCards((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="rubik-guide-stack">
      <div className="rubik-guide-toolbar">
        <button
          type="button"
          className={`rubik-sandbox-toggle ${showSandbox ? 'active' : ''}`}
          onClick={() => setShowSandbox((v) => !v)}
        >
          <Gamepad2 size={16} />
          <span>{showSandbox ? 'Ukryj symulator kostki 3D' : `Pobaw się kostką ${cubeSize}×${cubeSize} na żywo`}</span>
        </button>

        <div className="rubik-guide-quick-btns">
          {onGoToDrills && (
            <button type="button" className="rubik-copy-btn" onClick={onGoToDrills}>
              <Zap size={13} />
              Scramble i algorytmy ({(level?.drills || []).length})
            </button>
          )}
          {onGoToTimer && (
            <button type="button" className="rubik-copy-btn" onClick={onGoToTimer}>
              <Timer size={13} />
              Stoper WCA
            </button>
          )}
        </div>
      </div>

      {showSandbox && <RubikSandbox key={`sb-${cubeSize}`} size={cubeSize} />}

      {notes.length > 1 && onSelectNoteId && (
        <div className="rubik-mission-pills" role="navigation" aria-label="Misje w poziomie">
          <button
            type="button"
            className={`rubik-mission-pill ${selectedIndex < 0 ? 'active' : ''}`}
            onClick={() => onSelectNoteId(null)}
          >
            Wszystkie misje ({notes.length})
          </button>
          {notes.map((n, idx) => {
            const done = !!checkedNotes[n.id];
            const isSel = selectedIndex === idx;
            return (
              <button
                key={n.id}
                type="button"
                className={`rubik-mission-pill ${isSel ? 'active' : ''} ${done ? 'done' : ''}`}
                onClick={() => onSelectNoteId(n.id)}
              >
                {done ? <Check size={12} /> : <span className="mission-num">{idx + 1}</span>}
                <span>{n.title}</span>
              </button>
            );
          })}
        </div>
      )}

      {visibleNotes.map((section, sIdx) => {
        const isChecked = !!checkedNotes[section.id];
        const blocks = section.blocks || [];

        return (
          <section key={section.id} className={`rubik-quest-card ${isChecked ? 'done' : ''}`}>
            <div className="rubik-quest-card-head">
              <div>
                <div className="rubik-case-badges">
                  <span className="rubik-step-chip">
                    <Flame size={12} />
                    MISJA {selectedIndex >= 0 ? selectedIndex + 1 : sIdx + 1}
                  </span>
                  <span className="note-badge rubik-badge">{section.badge}</span>
                </div>
                <h2 className="rubik-quest-title">{section.title}</h2>
              </div>

              <button
                type="button"
                className={`check-note-btn rubik-done-btn ${isChecked ? 'checked' : ''}`}
                onClick={() => onToggleNote(section.id)}
              >
                <Check size={14} />
                {isChecked ? 'Zaliczone (+15 XP)' : 'Zalicz misję (+15 XP)'}
              </button>
            </div>

            {section.intro && (
              <div className="rubik-quest-intro">
                <RubikText text={section.intro} />
              </div>
            )}

            {blocks.map((block, bIdx) => {
              if (block.type === 'rubik-case') {
                return (
                  <RubikCaseLab
                    key={block.id || bIdx}
                    item={block}
                    isCompleted={!!completedTasks[block.id]}
                    onToggleComplete={onToggleTask ? () => onToggleTask(block.id) : null}
                  />
                );
              }
              if (block.type === 'diagram') {
                return (
                  <DiagramRenderer
                    key={bIdx}
                    svgId={block.svgId}
                    title={block.title}
                    caption={block.caption}
                    alt={block.alt}
                  />
                );
              }
              if (block.type === 'prose') {
                return (
                  <div key={bIdx} className="rubik-prose-box">
                    {block.heading && (
                      <h3 className="rubik-prose-heading">
                        <RubikText text={block.heading} />
                      </h3>
                    )}
                    <div className="rubik-prose-steps">
                      {(block.paragraphs || []).map((p, pIdx) => (
                        <p key={pIdx} className="rubik-prose-p">
                          <RubikText text={p} />
                        </p>
                      ))}
                    </div>
                  </div>
                );
              }
              if (block.type === 'callout') {
                const variantClass =
                  block.variant === 'emerald'
                    ? 'emerald'
                    : block.variant === 'blue'
                      ? 'blue'
                      : 'amber';
                return (
                  <div key={bIdx} className={`callout ${variantClass} rubik-callout`}>
                    <div className="callout-title">
                      <RubikText text={block.title} />
                    </div>
                    <ul>
                      {(block.items || []).map((item, i) => (
                        <li key={i}>
                          <RubikText text={item} />
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              }
              if (block.type === 'grid') {
                return (
                  <div key={bIdx} className="term-grid">
                    {block.items.map((item, iIdx) => {
                      const cardKey = `${section.id}-${bIdx}-${iIdx}`;
                      const isExpanded = !!expandedCards[cardKey];
                      const hasDetails = !!item.details;

                      return (
                        <div
                          key={iIdx}
                          className={`term-card rubik-mini-card ${hasDetails ? 'clickable' : ''} ${isExpanded ? 'expanded' : ''}`}
                          onClick={hasDetails ? () => toggleCard(cardKey) : undefined}
                          role={hasDetails ? 'button' : undefined}
                          tabIndex={hasDetails ? 0 : undefined}
                          onKeyDown={
                            hasDetails
                              ? (e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    toggleCard(cardKey);
                                  }
                                }
                              : undefined
                          }
                        >
                          <div className="term-card-top">
                            <div className="term-title">
                              <RubikText text={item.term} />
                            </div>
                            {hasDetails && (
                              <span className="expand-pill">
                                {isExpanded ? (
                                  <>
                                    Zwiń <ChevronUp size={13} />
                                  </>
                                ) : (
                                  <>
                                    Rozwiń <ChevronDown size={13} />
                                  </>
                                )}
                              </span>
                            )}
                          </div>
                          <p className="term-desc">
                            <RubikText text={item.desc} />
                          </p>

                          {hasDetails && isExpanded && (
                            <div className="term-details" onClick={(e) => e.stopPropagation()}>
                              {item.details.summary && (
                                <p className="detail-summary">
                                  <RubikText text={item.details.summary} />
                                </p>
                              )}
                              {item.details.bullets?.length > 0 && (
                                <ul className="detail-list">
                                  {item.details.bullets.map((b, bi) => (
                                    <li key={bi}>
                                      <RubikText text={b} />
                                    </li>
                                  ))}
                                </ul>
                              )}
                              {item.details.proTip && (
                                <div className="detail-essay">
                                  <Sparkles size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                                  <div>
                                    <strong>Pro Tip:</strong> <RubikText text={item.details.proTip} />
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              }
              return null;
            })}
          </section>
        );
      })}

      <div className="footer-actions">
        {selectedIndex >= 0 && onSelectNoteId ? (
          <>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className="secondary-btn" onClick={() => onSelectNoteId(null)}>
                <ArrowLeft size={15} />
                Wszystkie misje
              </button>
              {selectedIndex > 0 && (
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => onSelectNoteId(notes[selectedIndex - 1].id)}
                >
                  <ArrowLeft size={15} />
                  Poprzednia
                </button>
              )}
            </div>
            {selectedIndex < notes.length - 1 ? (
              <button
                type="button"
                className="primary-btn rubik-cta-btn"
                onClick={() => onSelectNoteId(notes[selectedIndex + 1].id)}
              >
                Następna misja
                <ArrowRight size={16} />
              </button>
            ) : (
              <button type="button" className="primary-btn rubik-cta-btn" onClick={onGoToDrills}>
                Przejdź do Scrambli &amp; Algów
                <ArrowRight size={16} />
              </button>
            )}
          </>
        ) : (
          <>
            <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
              Przetestowałeś przykłady na 3D? Wskakuj do bazy scrambli albo odpal Stoper WCA!
            </span>
            <button type="button" className="primary-btn rubik-cta-btn" onClick={onGoToDrills}>
              <Zap size={16} />
              Scramble &amp; Algorytmy
              <ArrowRight size={16} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
