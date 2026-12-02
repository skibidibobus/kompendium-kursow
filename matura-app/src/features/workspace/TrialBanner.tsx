import { Clock, LockOpen } from 'lucide-react';

interface TrialBannerProps {
  daysRemaining: number | null;
  courseLabel: string;
  onOpenAccount?: () => void;
}

export function TrialBanner({ daysRemaining, courseLabel, onOpenAccount }: TrialBannerProps) {
  const days = typeof daysRemaining === 'number' ? daysRemaining : 14;
  return (
    <div className="trial-banner" role="status">
      <div className="trial-banner-copy">
        <Clock size={17} />
        <div>
          <strong>Dostęp próbny (14 dni): 1. temat kursu {courseLabel}</strong>
          <span style={{ color: 'var(--text-muted)', marginLeft: 8 }}>
            Pozostało {days} {days === 1 ? 'dzień' : 'dni'} • Kolejne działy odblokuje administrator.
          </span>
        </div>
      </div>
      {onOpenAccount && (
        <button type="button" className="secondary-btn" onClick={onOpenAccount}>
          <LockOpen size={14} />
          Szczegóły konta
        </button>
      )}
    </div>
  );
}
