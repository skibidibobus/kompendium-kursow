import type { CourseAccessResolution, CourseId, UserAccount } from '../types/platform';

export const PUBLIC_OPEN_COURSES: readonly CourseId[] = ['rubik2', 'rubik3'];

export const DEFAULT_PUBLIC_COURSES: readonly CourseId[] = [
  'probna',
  'kurs',
  'ustna',
  'informatyka',
  'rubik2',
  'rubik3',
  'angvocab',
  'anggram',
  'angarkusz',
  'angdjvocab',
  'angdjgram',
  'angdjarkusz',
];

export function getFirstTopicTrialDaysRemaining(user: UserAccount | null | undefined): number | null {
  if (!user || user.role === 'admin') return null;

  if (typeof user.firstTopicTrialDaysRemaining === 'number') {
    return Math.max(0, user.firstTopicTrialDaysRemaining);
  }

  if (user.firstTopicTrialExpiresAt) {
    const expiresMs = Date.parse(user.firstTopicTrialExpiresAt);
    if (Number.isFinite(expiresMs)) {
      const diffMs = expiresMs - Date.now();
      return diffMs > 0 ? Math.ceil(diffMs / (24 * 60 * 60 * 1000)) : 0;
    }
  }

  return null;
}

export function hasActiveFirstTopicTrial(user: UserAccount | null | undefined): boolean {
  if (!user || user.role === 'admin') return false;
  if (user.firstTopicTrialActive === true) return true;
  if (user.firstTopicTrialActive === false) return false;

  if (user.firstTopicTrialExpiresAt) {
    const expiresMs = Date.parse(user.firstTopicTrialExpiresAt);
    if (Number.isFinite(expiresMs)) {
      return expiresMs > Date.now();
    }
  }
  return false;
}

export function getEffectiveAllowedCourses(user: UserAccount | null | undefined, validCourses: readonly CourseId[]): CourseId[] {
  if (user?.role === 'admin') return [...validCourses];
  if (!user) return [...DEFAULT_PUBLIC_COURSES];
  const userCourses = Array.isArray(user.allowedCourses) ? user.allowedCourses : [];
  return Array.from(new Set([...userCourses, ...PUBLIC_OPEN_COURSES]));
}

export function resolveCourseAccess({
  user,
  courseId,
  levelIndex,
  isBrowser,
  reviewMode = false,
}: {
  user: UserAccount | null | undefined;
  courseId: CourseId;
  levelIndex: number;
  isBrowser: boolean;
  reviewMode?: boolean;
}): CourseAccessResolution {
  if (PUBLIC_OPEN_COURSES.includes(courseId)) {
    return {
      allowed: true,
      mode: 'open',
      isTrialFirstTopic: false,
      trialDaysRemaining: null,
      isCourseLocked: false,
      isGuestLevelLocked: false,
      isTrialLevelLocked: false,
    };
  }

  if (user?.role === 'admin') {
    return {
      allowed: true,
      mode: 'full',
      isTrialFirstTopic: false,
      trialDaysRemaining: null,
      isCourseLocked: false,
      isGuestLevelLocked: false,
      isTrialLevelLocked: false,
    };
  }

  // Logged-in student
  if (user) {
    const userCourses = Array.isArray(user.allowedCourses) ? user.allowedCourses : [];
    if (userCourses.includes(courseId)) {
      return {
        allowed: true,
        mode: 'full',
        isTrialFirstTopic: false,
        trialDaysRemaining: null,
        isCourseLocked: false,
        isGuestLevelLocked: false,
        isTrialLevelLocked: false,
      };
    }

    const trialActive = hasActiveFirstTopicTrial(user);
    const daysRemaining = getFirstTopicTrialDaysRemaining(user);

    if (trialActive) {
      const canAccessFirstTopic = levelIndex <= 0 && !reviewMode;
      if (canAccessFirstTopic) {
        return {
          allowed: true,
          mode: 'trial-first-topic',
          isTrialFirstTopic: true,
          trialDaysRemaining: daysRemaining ?? 14,
          isCourseLocked: false,
          isGuestLevelLocked: false,
          isTrialLevelLocked: false,
        };
      }
      return {
        allowed: false,
        mode: 'trial-locked-level',
        isTrialFirstTopic: true,
        trialDaysRemaining: daysRemaining ?? 14,
        isCourseLocked: false,
        isGuestLevelLocked: false,
        isTrialLevelLocked: true,
      };
    }

    return {
      allowed: false,
      mode: 'locked-course',
      isTrialFirstTopic: false,
      trialDaysRemaining: 0,
      isCourseLocked: true,
      isGuestLevelLocked: false,
      isTrialLevelLocked: false,
    };
  }

  // Guest preview
  if (!DEFAULT_PUBLIC_COURSES.includes(courseId)) {
    return {
      allowed: false,
      mode: 'locked-course',
      isTrialFirstTopic: false,
      trialDaysRemaining: null,
      isCourseLocked: true,
      isGuestLevelLocked: false,
      isTrialLevelLocked: false,
    };
  }

  const guestBlockedLevel = isBrowser && (levelIndex > 0 || reviewMode);
  if (guestBlockedLevel) {
    return {
      allowed: false,
      mode: 'guest-locked-level',
      isTrialFirstTopic: false,
      trialDaysRemaining: null,
      isCourseLocked: false,
      isGuestLevelLocked: true,
      isTrialLevelLocked: false,
    };
  }

  return {
    allowed: true,
    mode: 'guest-first-topic',
    isTrialFirstTopic: false,
    trialDaysRemaining: null,
    isCourseLocked: false,
    isGuestLevelLocked: false,
    isTrialLevelLocked: false,
  };
}
