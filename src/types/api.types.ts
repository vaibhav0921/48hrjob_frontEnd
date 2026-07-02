export interface ApiErrorResponse {
  status: number
  message: string
  errors?: Record<string, string>
  timestamp: string
  path: string
}

export class ApiError extends Error {
  status: number
  errors?: Record<string, string>

  constructor(response: ApiErrorResponse) {
    super(response.message)
    this.name = 'ApiError'
    this.status = response.status
    this.errors = response.errors
  }
}
