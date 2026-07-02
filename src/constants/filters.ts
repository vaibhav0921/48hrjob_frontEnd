import type { AtsPlatform, ExperienceLevel, WorkMode } from '@/types'

export const WORK_MODE_OPTIONS: { value: WorkMode; label: string }[] = [
  { value: 'REMOTE', label: 'Remote' },
  { value: 'HYBRID', label: 'Hybrid' },
  { value: 'ONSITE', label: 'Work From Office' },
]

export const EXPERIENCE_LEVEL_OPTIONS: { value: ExperienceLevel; label: string }[] = [
  { value: 'INTERN', label: 'Internship' },
  { value: 'ENTRY_LEVEL', label: 'Entry Level' },
  { value: 'ASSOCIATE', label: 'Associate' },
  { value: 'MID_SENIOR', label: 'Mid-Senior' },
  { value: 'DIRECTOR', label: 'Director' },
  { value: 'EXECUTIVE', label: 'Executive' },
]

export const ATS_PLATFORM_OPTIONS: { value: AtsPlatform; label: string }[] = [
  { value: 'WORKDAY', label: 'Workday' },
  { value: 'GREENHOUSE', label: 'Greenhouse' },
  { value: 'LEVER', label: 'Lever' },
  { value: 'ICIMS', label: 'iCIMS' },
  { value: 'SUCCESSFACTORS', label: 'SuccessFactors' },
  { value: 'SMARTRECRUITERS', label: 'SmartRecruiters' },
  { value: 'ASHBY', label: 'Ashby' },
  { value: 'OTHER', label: 'Other' },
]

export const POSTED_WITHIN_OPTIONS: { value: number; label: string }[] = [
  { value: 1, label: 'Past 24 hours' },
  { value: 3, label: 'Past 3 days' },
  { value: 7, label: 'Past week' },
  { value: 30, label: 'Past month' },
]

export const TRENDING_TECHNOLOGIES = [
  'Java',
  'Spring Boot',
  'React',
  'TypeScript',
  'Python',
  'Kafka',
  'PostgreSQL',
  'Kubernetes',
  'AWS',
  'Go',
  'Node.js',
  'Docker',
] as const
