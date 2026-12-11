import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Shuffle,
  Star,
  Volume2,
  XCircle,
} from 'lucide-react';
import { MathText } from './MathText';

function speakEnglish(text) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) return;
  try {
    window.speechSynthesis.cancel();
    const utt = new window.SpeechSynthesisUtterance(String(text));
    utt.lang = 'en-GB';
    utt.rate = 0.95;
    const voices = window.speechSynthesis.getVoices?.() || [];
    const preferred =
      voices.find((v) => /^en[-_]GB/i.test(v.lang)) ||
      voices.find((v) => /^en[-_]US/i.test(v.lang)) ||
      voices.find((v) => /^en\b/i.test(v.lang));
    if (preferred) utt.voice = preferred;
    window.speechSynthesis.speak(utt);
  } catch {
    // Ignore speech synthesis errors in restricted environments
  }
}

function findFirstUnansweredIndex(list, statusMap) {
  if (!Array.isArray(list) || list.length === 0) return 0;
  const idx = list.findIndex((c) => !statusMap?.[c.id]);
  return idx >= 0 ? idx : 0;
}

const SWIPE_ANIM_MS = 260;
const ENTER_ANIM_MS = 230;
const DRAG_THRESHOLD_PX = 85;

export function FlashcardsView({
  cards,
  cardStatus,
  onSetCardStatus,
  onResetCards,
  onGoToQuiz,
  isReviewPool = false,
  favoriteCards = {},
  onToggleFavoriteCard,
}) {
  // UWAGA: kolejność pierwszych dwóch hooków (filterReviewOnly, shuffledOrder) jest zachowana dla testów.
  const [filterReviewOnly, setFilterReviewOnly] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState(null);
  const [index, setIndex] = useState(() => findFirstUnansweredIndex(cards, cardStatus));
  const [flipped, setFlipped] = useState(false);
  const [filterFavoritesOnly, setFilterFavoritesOnly] = useState(false);
  const [swipeOutcome, setSwipeOutcome] = useState(null); // 'known' | 'review' | null
  const [enteringCard, setEnteringCard] = useState(false);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const dragStateRef = useRef({ active: false, pointerId: null, startX: 0, startY: 0, moved: false });
  const suppressClickRef = useRef(false);
  const rateTimerRef = useRef(null);
  const enterTimerRef = useRef(null);

  const categoryCounts = new Map();
  for (const c of cards || []) {
    if (c?.category) {
      categoryCounts.set(c.category, (categoryCounts.get(c.category) || 0) + 1);
    }
  }
  const categoryEntries = [...categoryCounts.entries()];
  const showCategoryBar =
    (cards?.length || 0) >= 20 && categoryEntries.length >= 2 && categoryEntries.length <= 8;

  const baseCards = cards.filter((c) => {
    if (filterReviewOnly && !isReviewPool && cardStatus[c.id] !== 'review') return false;
    if (filterFavoritesOnly && !favoriteCards?.[c.id]) return false;
    if (selectedCategory !== 'all' && c.category !== selectedCategory) return false;
    return true;
  });

  const visibleCards = shuffledOrder
    ? shuffledOrder.map((id) => baseCards.find((c) => c.id === id)).filter(Boolean)
    : baseCards;

  const safeIndex = visibleCards.length === 0 ? 0 : Math.min(index, visibleCards.length - 1);
  const currentCard = visibleCards[safeIndex];

  useEffect(() => {
    clearTimeout(rateTimerRef.current);
    clearTimeout(enterTimerRef.current);
    setFilterReviewOnly(false);
    setFilterFavoritesOnly(false);
    setSelectedCategory('all');
    setShuffledOrder(null);
    setSwipeOutcome(null);
    setEnteringCard(false);
    setDragOffsetX(0);
    setIndex(findFirstUnansweredIndex(cards, cardStatus));
    setFlipped(false);
  }, [cards]);

  useEffect(() => {
    return () => {
      clearTimeout(rateTimerRef.current);
      clearTimeout(enterTimerRef.current);
    };
  }, []);

  const triggerCardEnter = () => {
    clearTimeout(enterTimerRef.current);
    setEnteringCard(true);
    enterTimerRef.current = setTimeout(() => {
      setEnteringCard(false);
    }, ENTER_ANIM_MS);
  };

  const handlePrev = () => {
    if (swipeOutcome) return;
    if (safeIndex > 0) {
      setIndex(safeIndex - 1);
      setFlipped(false);
      triggerCardEnter();
    }
  };

  const handleNext = () => {
    if (swipeOutcome) return;
    if (safeIndex < visibleCards.length - 1) {
      setIndex(safeIndex + 1);
      setFlipped(false);
      triggerCardEnter();
    }
  };

  const handleRate = (status) => {
    if (!currentCard || swipeOutcome) return;
    const ratedCardId = currentCard.id;
    const deferStatusForReviewFilter =
      filterReviewOnly && !isReviewPool && status === 'known';

    setDragOffsetX(0);
    setSwipeOutcome(status);

    if (!deferStatusForReviewFilter) {
      onSetCardStatus(ratedCardId, status);
    }

    clearTimeout(rateTimerRef.current);
    rateTimerRef.current = setTimeout(() => {
      setSwipeOutcome(null);
      setFlipped(false);
      if (deferStatusForReviewFilter) {
        onSetCardStatus(ratedCardId, status);
      } else if (safeIndex < visibleCards.length - 1) {
        setIndex((i) => Math.min(i + 1, visibleCards.length - 1));
      }
      triggerCardEnter();
    }, SWIPE_ANIM_MS);
  };

  const handleToggleFavorite = (e) => {
    if (e) e.stopPropagation();
    if (!currentCard || !onToggleFavoriteCard) return;
    onToggleFavoriteCard(currentCard.id);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.code === 'Space') {
        e.preventDefault();
        if (!swipeOutcome) setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === '1' && currentCard) {
        handleRate('review');
      } else if (e.key === '2' && currentCard) {
        handleRate('known');
      } else if ((e.key === 'g' || e.key === 'G') && currentCard && onToggleFavoriteCard) {
        handleToggleFavorite();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleShuffle = () => {
    clearTimeout(rateTimerRef.current);
    setSwipeOutcome(null);
    setDragOffsetX(0);
    const ids = [...baseCards].map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
    setIndex(0);
    setFlipped(false);
    triggerCardEnter();
  };

  const handleRestart = () => {
    clearTimeout(rateTimerRef.current);
    setSwipeOutcome(null);
    setDragOffsetX(0);
    const ids = (cards || []).map((c) => c.id);
    if (onResetCards && ids.length > 0) {
      onResetCards(ids);
    }
    setFilterReviewOnly(false);
    setFilterFavoritesOnly(false);
    setSelectedCategory('all');
    setShuffledOrder(null);
    setIndex(0);
    setFlipped(false);
    triggerCardEnter();
  };

  const handlePointerDown = (e) => {
    if (swipeOutcome) return;
    if (e.button !== undefined && e.button !== 0) return;
    if (e.target?.closest?.('button')) return;
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId ?? 'touch',
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    };
  };

  const handlePointerMove = (e) => {
    const st = dragStateRef.current;
    if (!st.active || swipeOutcome) return;
    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;
    if (!st.moved) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        st.active = false;
        setDragOffsetX(0);
        return;
      }
      st.moved = true;
    }
    setDragOffsetX(Math.max(-180, Math.min(180, dx)));
  };

  const finishPointerDrag = () => {
    const st = dragStateRef.current;
    if (!st.active) return;
    st.active = false;
    if (st.moved) {
      suppressClickRef.current = true;
      setTimeout(() => {
        suppressClickRef.current = false;
      }, 60);
    }
    if (dragOffsetX >= DRAG_THRESHOLD_PX) {
      handleRate('known');
    } else if (dragOffsetX <= -DRAG_THRESHOLD_PX) {
      handleRate('review');
    } else {
      setDragOffsetX(0);
    }
  };

  const handleCardClick = () => {
    if (suppressClickRef.current || swipeOutcome) return;
    setFlipped((f) => !f);
  };

  const reviewCountInDeck = cards.filter((c) => cardStatus[c.id] === 'review').length;
  const knownCountInDeck = cards.filter((c) => cardStatus[c.id] === 'known').length;
  const favoritesCountInDeck = cards.filter((c) => !!favoriteCards?.[c.id]).length;

  const renderCategoryBar = () =>
    showCategoryBar ? (
      <div className="fc-category-bar" role="group" aria-label="Filtr kategorii fiszek">
        <button
          type="button"
          className={`fc-cat-pill ${selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => {
            setSelectedCategory('all');
            setShuffledOrder(null);
            setIndex(0);
            setFlipped(false);
          }}
        >
          Wszystkie ({cards.length})
        </button>
        {categoryEntries.map(([cat, count]) => (
          <button
            key={cat}
            type="button"
            className={`fc-cat-pill ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => {
              setSelectedCategory(cat);
              setShuffledOrder(null);
              setIndex(0);
              setFlipped(false);
            }}
          >
            {cat} ({count})
          </button>
        ))}
      </div>
    ) : null;

  if (visibleCards.length === 0) {
    const isEmptyFavorites = filterFavoritesOnly && !filterReviewOnly;
    return (
      <div className="note-section" style={{ textAlign: 'center', padding: '42px 24px' }}>
        {isEmptyFavorites ? (
          <Star size={36} style={{ color: 'var(--accent)', marginBottom: 10 }} />
        ) : (
          <CheckCircle2 size={36} style={{ color: 'var(--success)', marginBottom: 10 }} />
        )}
        <h3 style={{ margin: '0 0 8px' }}>
          {isEmptyFavorites ? 'Brak ulubionych fiszek!' : 'Brak fiszek do powtórki!'}
        </h3>
        <p style={{ color: 'var(--text-muted)', margin: '0 0 18px' }}>
          {isEmptyFavorites
            ? 'Kliknij gwiazdkę ★ na dowolnej fiszce, aby dodać ją do ulubionych i szybko wrócić do niej tutaj lub w powtórce całościowej.'
            : isReviewPool
              ? 'Nie masz teraz żadnych trudnych fiszek oznaczonych jako „Do powtórki”.'
              : filterReviewOnly && filterFavoritesOnly
                ? 'Nie ma teraz fiszek będących jednocześnie ulubionymi i oznaczonymi „Do powtórki”.'
                : 'Wszystkie trudne fiszki w tym bloku zostały już opanowane.'}
        </p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          {filterFavoritesOnly && (
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setFilterFavoritesOnly(false)}
            >
              Wyłącz filtr ulubionych
            </button>
          )}
          {!isReviewPool && filterReviewOnly && (
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setFilterReviewOnly(false)}
            >
              Pokaż wszystkie fiszki
            </button>
          )}
          {selectedCategory !== 'all' && (
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setSelectedCategory('all')}
            >
              Wszystkie kategorie
            </button>
          )}
        </div>
      </div>
    );
  }

  const currentStatus = cardStatus[currentCard.id];
  const isFavorite = !!favoriteCards?.[currentCard.id];
  const dragIntent =
    swipeOutcome ||
    (dragOffsetX > 18 ? 'known' : dragOffsetX < -18 ? 'review' : null);
  const dragProgress = swipeOutcome
    ? 1
    : Math.min(1, Math.abs(dragOffsetX) / DRAG_THRESHOLD_PX);

  const shellClasses = [
    'fc-card-shell',
    swipeOutcome === 'known' ? 'swiping-known' : '',
    swipeOutcome === 'review' ? 'swiping-review' : '',
    enteringCard ? 'entering' : '',
    dragIntent && !swipeOutcome ? `dragging-${dragIntent}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const dragStyle =
    !swipeOutcome && dragOffsetX !== 0
      ? {
          transform: `translateX(${dragOffsetX}px) rotate(${(dragOffsetX * 0.04).toFixed(2)}deg)`,
          transition: 'none',
        }
      : undefined;

  const renderTopRightActions = () => (
    <div className="fc-face-top-right">
      {currentCard.speak && (
        <button
          type="button"
          className="fc-speak-btn"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            speakEnglish(currentCard.speak);
          }}
          title="Odsłuchaj wymowę (en-GB)"
          aria-label="Odsłuchaj wymowę po angielsku"
        >
          <Volume2 size={14} />
          <span>Wymowa</span>
        </button>
      )}
      {onToggleFavoriteCard && (
        <button
          type="button"
          className={`fc-fav-btn ${isFavorite ? 'is-favorite' : ''}`}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={handleToggleFavorite}
          title={isFavorite ? 'Usuń z ulubionych [G]' : 'Dodaj do ulubionych [G]'}
          aria-label={isFavorite ? 'Usuń fiszkę z ulubionych' : 'Dodaj fiszkę do ulubionych'}
          aria-pressed={isFavorite}
        >
          <Star size={14} fill={isFavorite ? 'currentColor' : 'none'} />
          <span>{isFavorite ? 'Ulubiona' : 'Do ulubionych'}</span>
        </button>
      )}
      {currentCard.category && (
        <span className="fc-category-badge">{currentCard.category}</span>
      )}
    </div>
  );

  return (
    <div className="flashcards-wrap">
      <div className="fc-toolbar">
        <div className="fc-counter">
          Fiszka {safeIndex + 1} / {visibleCards.length}
          <span className="fc-counter-known"> • Umiem: {knownCountInDeck}/{cards.length}</span>
        </div>
        <div className="fc-filter-group">
          {!isReviewPool && (
            <button
              type="button"
              className={`pill-btn ${filterReviewOnly ? 'active' : ''}`}
              onClick={() => {
                setFilterReviewOnly((v) => !v);
                setShuffledOrder(null);
                setIndex(0);
                setFlipped(false);
              }}
            >
              <RotateCcw size={14} />
              Tylko do powtórki ({reviewCountInDeck})
            </button>
          )}
          {onToggleFavoriteCard && (
            <button
              type="button"
              className={`pill-btn fc-fav-filter ${filterFavoritesOnly ? 'active' : ''}`}
              onClick={() => {
                setFilterFavoritesOnly((v) => !v);
                setShuffledOrder(null);
                setIndex(0);
                setFlipped(false);
              }}
            >
              <Star size={14} fill={filterFavoritesOnly ? 'currentColor' : 'none'} />
              Ulubione ({favoritesCountInDeck})
            </button>
          )}
          <button
            type="button"
            className="pill-btn"
            onClick={handleRestart}
            title="Wyczyść odpowiedzi w tym zestawie i zacznij od pierwszej fiszki"
          >
            <RotateCcw size={14} />
            Zrób jeszcze raz
          </button>
          <button type="button" className="pill-btn" onClick={handleShuffle}>
            <Shuffle size={14} />
            Wymieszaj
          </button>
        </div>
      </div>

      {renderCategoryBar()}

      <div
        className="fc-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointerDrag}
        onPointerCancel={finishPointerDrag}
      >
        <div className={shellClasses} style={dragStyle}>
          {dragIntent && (
            <div
              className={`fc-swipe-stamp ${dragIntent}`}
              style={{ opacity: Math.max(0.25, dragProgress) }}
              aria-hidden="true"
            >
              {dragIntent === 'known' ? (
                <>
                  <CheckCircle2 size={18} />
                  <span>UMIEM</span>
                </>
              ) : (
                <>
                  <XCircle size={18} />
                  <span>DO POWTÓRKI</span>
                </>
              )}
            </div>
          )}

          <div
            className={`fc-card ${flipped ? 'flipped' : ''}`}
            onClick={handleCardClick}
            role="button"
            tabIndex={0}
            aria-label="Obróć fiszkę"
          >
            <div className="fc-face front">
              <div className="fc-face-top">
                <span className="fc-face-label">Pytanie / Pojęcie</span>
                {renderTopRightActions()}
              </div>
              <div className="fc-text"><MathText text={currentCard.front} /></div>
              <div className="fc-face-bottom">
                {currentCard.hint && (
                  <div className="fc-card-hint">💡 Wskazówka: <MathText text={currentCard.hint} /></div>
                )}
                <span className="fc-hint">
                  Kliknij lub Spacja = obrót • Przeciągnij w prawo (Umiem) lub w lewo (Do powtórki)
                </span>
              </div>
            </div>
            <div className="fc-face back">
              <div className="fc-face-top">
                <span className="fc-face-label">Odpowiedź</span>
                {renderTopRightActions()}
              </div>
              <div className="fc-text"><MathText text={currentCard.back} /></div>
              <span className="fc-hint">
                Oceń: [1] Do powtórki • [2] Umiem • [G] Ulubiona
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="fc-controls">
        <button
          type="button"
          className="nav-arrow-btn"
          onClick={handlePrev}
          disabled={safeIndex === 0}
          aria-label="Poprzednia fiszka"
        >
          <ArrowLeft size={18} />
        </button>

        <button
          type="button"
          className={`rate-btn review ${currentStatus === 'review' ? 'selected' : ''}`}
          onClick={() => handleRate('review')}
        >
          <XCircle size={17} />
          Do powtórki
        </button>

        <button
          type="button"
          className={`rate-btn known ${currentStatus === 'known' ? 'selected' : ''}`}
          onClick={() => handleRate('known')}
        >
          <CheckCircle2 size={17} />
          Umiem
        </button>

        <button
          type="button"
          className="nav-arrow-btn"
          onClick={handleNext}
          disabled={safeIndex === visibleCards.length - 1}
          aria-label="Następna fiszka"
        >
          <ArrowRight size={18} />
        </button>
      </div>

      {!isReviewPool && onGoToQuiz && (
        <div className="footer-actions" style={{ width: '100%', maxWidth: 680 }}>
          <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            Czujesz, że pamiętasz fiszki? Sprawdź się w mini-quizie!
          </span>
          <button type="button" className="primary-btn" onClick={onGoToQuiz}>
            Przejdź do quizu
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
