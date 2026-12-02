import { useMemo, useState } from 'react';
import { Target } from 'lucide-react';
import { CkeTaskCard } from './CkeTaskCard';

export function ExamTaskView({
  level,
  completedTasks = {},
  onToggleTask,
  hasNextLevel = false,
  onNextLevel,
}) {
  const tasks = level?.examTasks || [];
  const notes = level?.notes || [];
  const [filterTopic, setFilterTopic] = useState('all');
  const [filterYear, setFilterYear] = useState('all');
  const [filterDiff, setFilterDiff] = useState('all');

  const topicTitleMap = useMemo(() => {
    const map = {};
    notes.forEach((n, i) => {
      map[n.id] = `${i + 1}. ${n.title}`;
    });
    return map;
  }, [notes]);

  const availableYears = useMemo(() => {
    const yrs = new Set();
    tasks.forEach((t) => {
      if (t.year) yrs.add(t.year);
    });
    return Array.from(yrs).sort((a, b) => b - a);
  }, [tasks]);

  const isOittiiLevel = String(level?.id || '').startsWith('oitp-');

  if (tasks.length === 0) {
    return (
      <div className="empty-state-card">
        <Target size={28} style={{ color: 'var(--accent)' }} />
        <h3>{isOittiiLevel ? 'Brak zadań praktycznych OIT_TIF dla tego działu' : 'Brak zadań CKE dla tego działu'}</h3>
        <p>{isOittiiLevel ? 'Zadania praktyczne dla tego działu pojawią się wkrótce.' : 'Zadania maturalne dla tego działu pojawią się wkrótce.'}</p>
      </div>
    );
  }

  const filteredTasks = tasks.filter((t) => {
    if (filterTopic !== 'all' && t.topicId !== filterTopic) return false;
    if (filterYear !== 'all' && String(t.year) !== String(filterYear)) return false;
    if (filterDiff !== 'all' && t.difficulty !== filterDiff) return false;
    return true;
  });

  const solvedCount = tasks.filter((t) => completedTasks[t.id]).length;
  const totalPoints = tasks.reduce((sum, t) => sum + (t.maxPoints || 0), 0);
  const solvedPoints = tasks
    .filter((t) => completedTasks[t.id])
    .reduce((sum, t) => sum + (t.maxPoints || 0), 0);

  return (
    <div className="exam-tasks-stack">
      <div className="exam-tasks-toolbar cke-toolbar-multi">
        <div className="exam-tasks-summary">
          <strong>{isOittiiLevel ? 'Rozwiązane zadania praktyczne OIT_TIF:' : 'Rozwiązane zadania CKE (arkusze.pl):'}</strong> {solvedCount}/{tasks.length} •{' '}
          <span>
            {solvedPoints}/{totalPoints} pkt
          </span>
        </div>

        {notes.length > 1 && (
          <div className="cke-filter-row">
            <span className="cke-filter-label">Temat:</span>
            <div className="topic-pills-bar" style={{ marginBottom: 0 }}>
              <button
                type="button"
                className={`topic-pill ${filterTopic === 'all' ? 'active' : ''}`}
                onClick={() => setFilterTopic('all')}
              >
                Wszystkie tematy ({tasks.length})
              </button>
              {notes.map((n, idx) => {
                const cnt = tasks.filter((t) => t.topicId === n.id).length;
                if (cnt === 0) return null;
                return (
                  <button
                    key={n.id}
                    type="button"
                    className={`topic-pill ${filterTopic === n.id ? 'active' : ''}`}
                    onClick={() => setFilterTopic(n.id)}
                  >
                    {idx + 1}. {n.title} ({cnt})
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="cke-filter-row" style={{ justifyContent: 'space-between' }}>
          {availableYears.length > 1 && (
            <div className="topic-pills-bar" style={{ marginBottom: 0 }}>
              <span className="cke-filter-label">Rocznik:</span>
              <button
                type="button"
                className={`topic-pill ${filterYear === 'all' ? 'active' : ''}`}
                onClick={() => setFilterYear('all')}
              >
                Wszystkie
              </button>
              {availableYears.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  className={`topic-pill ${String(filterYear) === String(yr) ? 'active' : ''}`}
                  onClick={() => setFilterYear(yr)}
                >
                  {yr}
                </button>
              ))}
            </div>
          )}

          <div className="topic-pills-bar" style={{ marginBottom: 0 }}>
            {[
              ['all', 'Wszystkie'],
              ['podstawa', 'Podstawa'],
              ['standard', 'Standard'],
              ['wyzwanie', 'Wyzwanie'],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`topic-pill ${filterDiff === key ? 'active' : ''}`}
                onClick={() => setFilterDiff(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="empty-state-card">
          <p>Brak zadań spełniających wybrane filtry. Zresetuj filtr tematu, rocznika lub poziomu.</p>
        </div>
      ) : (
        filteredTasks.map((task, idx) => (
          <CkeTaskCard
            key={task.id}
            task={task}
            index={idx}
            isSolved={!!completedTasks[task.id]}
            onToggleTask={onToggleTask}
            topicTitle={task.topicId ? topicTitleMap[task.topicId] : null}
          />
        ))
      )}

      {hasNextLevel && onNextLevel && (
        <div className="stage-footer">
          <span />
          <button type="button" className="primary-btn" onClick={onNextLevel}>
            Przejdź do następnego działu →
          </button>
        </div>
      )}
    </div>
  );
}
