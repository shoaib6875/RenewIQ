import { demoApiRequest } from '../utils/defaultData'

const API_BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '')
const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === 'true' && !import.meta.env.VITE_API_URL
export const TOKEN_KEY = 'renewiq_token'

function dispatchUnauthorized() {
  localStorage.removeItem(TOKEN_KEY)
  window.dispatchEvent(new CustomEvent('renewiq:unauthorized'))
}

async function request(path, options = {}) {
  const headers = new Headers(options.headers || {})
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) headers.set('Authorization', `Bearer ${token}`)
  if (options.body && !(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  let response
  try {
    response = DEMO_MODE
      ? demoApiRequest(path, options)
      : await fetch(`${API_BASE}${path.startsWith('/') ? path : `/${path}`}`, {
          ...options,
          headers,
        })
  } catch {
    throw new Error('Could not connect to RenewIQ. Check that the backend is running and try again.')
  }

  if (response.status === 401) dispatchUnauthorized()
  if (!response.ok) {
    const contentType = response.headers.get('content-type') || ''
    let message = `Request failed (${response.status})`
    if (contentType.includes('application/json')) {
      const payload = await response.json().catch(() => ({}))
      message = payload.message || payload.error || message
    } else {
      const payload = await response.text().catch(() => '')
      if (payload) message = payload
    }
    throw new Error(message)
  }

  if (response.status === 204) return null
  if (options.responseType === 'blob') return response
  const contentType = response.headers.get('content-type') || ''
  if (contentType.includes('application/json') || contentType.includes('+json')) {
    try {
      return await response.json()
    } catch {
      throw new Error('The backend returned invalid JSON. Check the API response and backend logs.')
    }
  }
  if (contentType.includes('text/html')) {
    throw new Error('The API returned an HTML page instead of JSON. Check the Vite /api proxy and VITE_API_URL.')
  }
  throw new Error(`The API returned an unexpected response (${contentType || 'unknown content type'}).`)
}

export const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: 'POST', body: JSON.stringify(body ?? {}) }),
  put: (path, body) => request(path, { method: 'PUT', body: JSON.stringify(body ?? {}) }),
  patch: (path, body) => request(path, { method: 'PATCH', body: JSON.stringify(body ?? {}) }),
  delete: (path) => request(path, { method: 'DELETE' }),
  download: async (path) => {
    const response = await request(path, { responseType: 'blob' })
    return response.blob()
  },
}

export function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
