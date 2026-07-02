export const ROUTES = {
  HOME: '/',
  JOBS: '/jobs',
  JOB_DETAIL: '/jobs/:slug',
  COMPANIES: '/companies',
  COMPANY_DETAIL: '/companies/:slug',
  SEARCH: '/search',
  SAVED_JOBS: '/saved',
  NOT_FOUND: '*',
} as const

export const buildJobDetailPath = (slug: string): string =>
  ROUTES.JOB_DETAIL.replace(':slug', slug)

export const buildCompanyDetailPath = (slug: string): string =>
  ROUTES.COMPANY_DETAIL.replace(':slug', slug)
