export const API_BASE_URL =
  import.meta.env.VITE_API_URL?.toString()?.replace(/\/$/, '') || 'http://localhost:8000'

export type ApiOk<T> = { ok: true; data: T }
export type ApiErr = { ok: false; error: { message: string; code?: string } }
export type ApiResult<T> = ApiOk<T> | ApiErr

async function safeJson(res: Response) {
  const text = await res.text()
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {
    return { raw: text }
  }
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<ApiResult<T>> {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(init?.headers || {}),
      },
    })
    const body = await safeJson(res)
    if (!res.ok) {
      return {
        ok: false,
        error: {
          message: body?.detail || body?.message || `Request failed (${res.status})`,
        },
      }
    }
    return { ok: true, data: body as T }
  } catch (e) {
    return { ok: false, error: { message: e instanceof Error ? e.message : 'Network error' } }
  }
}

export type ChatMessage = {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  createdAt: string
  language?: string
}

export type ChatResponse = {
  conversationId: string
  detectedLanguage: string
  reply: string
  replyLanguage: string
  suggestions?: string[]
}

export async function sendChatMessage(args: {
  conversationId?: string
  message: string
  userId: string
  location?: { lat: number; lng: number }
}): Promise<ApiResult<ChatResponse>> {
  return apiFetch<ChatResponse>('/api/chat', {
    method: 'POST',
    body: JSON.stringify(args),
  })
}

