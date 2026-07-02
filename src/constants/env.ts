const requireEnv = (key: string, fallback?: string): string => {
  const value = import.meta.env[key] ?? fallback
  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${key}`)
  }
  return value
}

export const env = {
  apiBaseUrl: requireEnv('VITE_API_BASE_URL', 'http://localhost:8080/api/v1'),
  appName: requireEnv('VITE_APP_NAME', '48HrJob'),
  appUrl: requireEnv('VITE_APP_URL', 'https://48hrjob.com'),
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
} as const
