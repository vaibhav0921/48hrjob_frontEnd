import type { AtsPlatform } from './job.types'

export interface CompanyDetail {
  id: string
  name: string
  slug: string
  logoUrl: string | null
  about: string | null
  websiteUrl: string | null
  careersUrl: string | null
  atsPlatform: AtsPlatform
  industry: string | null
  headquarters: string | null
  employeeCount: string | null
  openPositionsCount: number
}
