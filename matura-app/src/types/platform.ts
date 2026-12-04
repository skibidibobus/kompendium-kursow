export type CourseId =
  | 'probna'
  | 'kurs'
  | 'ustna'
  | 'fizyka'
  | 'informatyka'
  | 'rubik2'
  | 'rubik3'
  | 'owow'
  | 'oittprog'
  | 'angvocab'
  | 'anggram'
  | 'angarkusz'
  | 'angdjvocab'
  | 'angdjgram'
  | 'angdjarkusz';

export type CoursePillarId = 'matura' | 'olimpiady' | 'speedcubing';

export type SubjectGroupId =
  | 'polski'
  | 'angielski'
  | 'angielskidj'
  | 'fizyka'
  | 'informatyka'
  | 'owow'
  | 'oittii'
  | 'rubik';

export interface CourseCatalogItem {
  id: CourseId;
  label: string;
  shortLabel: string;
  hashPath: string;
  pillar: CoursePillarId;
  subjectId: SubjectGroupId;
  badge: string;
  subtitle: string;
  chaptersCount: number;
  highlightSummary: string;
  isPublicOpen?: boolean;
}

export interface SubjectGroup {
  id: SubjectGroupId;
  pillar: CoursePillarId;
  title: string;
  badge: string;
  description: string;
  highlights: string[];
  courseIds: CourseId[];
  defaultCourseId: CourseId;
  accentTone: 'ochre' | 'cobalt' | 'emerald' | 'slate' | 'rubik';
}

export interface PillarDefinition {
  id: CoursePillarId;
  title: string;
  shortTitle: string;
  description: string;
  subjectIds: SubjectGroupId[];
}

export interface UserAccount {
  id: string;
  username: string;
  displayName: string;
  role: 'admin' | 'student';
  accountType?: 'one_time' | 'long_term';
  allowedCourses?: CourseId[];
  rawAllowedCourses?: CourseId[];
  accessExpiresAt?: string | null;
  isPermanent?: boolean;
  isExpired?: boolean;
  daysRemaining?: number | null;
  firstTopicTrialExpiresAt?: string | null;
  firstTopicTrialActive?: boolean;
  firstTopicTrialDaysRemaining?: number | null;
  trialFirstTopicCourses?: CourseId[];
  createdAt?: string;
}

export interface AuthSession {
  token: string;
  user: UserAccount;
}

export type AccessResolutionMode =
  | 'open'
  | 'full'
  | 'trial-first-topic'
  | 'trial-locked-level'
  | 'guest-first-topic'
  | 'guest-locked-level'
  | 'locked-course';

export interface CourseAccessResolution {
  allowed: boolean;
  mode: AccessResolutionMode;
  isTrialFirstTopic: boolean;
  trialDaysRemaining: number | null;
  isCourseLocked: boolean;
  isGuestLevelLocked: boolean;
  isTrialLevelLocked: boolean;
}
