export type WorkMode = 'REMOTE' | 'HYBRID' | 'ONSITE'

export type EmploymentType =
  | 'FULL_TIME'
  | 'PART_TIME'
  | 'CONTRACT'
  | 'INTERNSHIP'
  | 'FREELANCE'

export type AtsPlatform =
  | 'WORKDAY'
  | 'GREENHOUSE'
  | 'LEVER'
  | 'ICIMS'
  | 'SUCCESSFACTORS'
  | 'SMARTRECRUITERS'
  | 'ASHBY'
  | 'OTHER'

export type ExperienceLevel =
  | 'INTERN'
  | 'ENTRY_LEVEL'
  | 'ASSOCIATE'
  | 'MID_SENIOR'
  | 'DIRECTOR'
  | 'EXECUTIVE'

export interface SalaryRange {
  min: number | null
  max: number | null
  currency: string
  period: 'YEARLY' | 'MONTHLY' | 'HOURLY'
}

export interface CompanySummary {
  id: string
  name: string
  slug: string
  logoUrl: string | null
  websiteUrl: string | null
  atsPlatform: AtsPlatform
}

export interface JobSummary {
  id: string
  title: string
  slug: string
  company: CompanySummary
  location: string
  workMode: WorkMode
  employmentType: EmploymentType
  experienceLevel: ExperienceLevel
  minExperienceYears: number | null
  maxExperienceYears: number | null
  salary: SalaryRange | null
  technologies: string[]
  postedAt: string
  applyUrl: string
}

export interface JobDetail extends JobSummary {
  description: string
  responsibilities: string[]
  qualifications: string[]
  benefits: string[]
  skills: string[]
  company: CompanySummary & {
    about: string | null
    careersUrl: string | null
  }
}

export interface PaginatedResponse<T> {
  items: T[]
  page: number
  pageSize: number
  totalItems: number
  totalPages: number
  hasNextPage: boolean
}

export interface JobFilters {
  query?: string
  company?: string[]
  location?: string[]
  workMode?: WorkMode[]
  experienceLevel?: ExperienceLevel[]
  technology?: string[]
  atsPlatform?: AtsPlatform[]
  postedWithinDays?: number
  page?: number
  pageSize?: number
  sortBy?: 'RELEVANCE' | 'DATE_DESC' | 'DATE_ASC'
}
