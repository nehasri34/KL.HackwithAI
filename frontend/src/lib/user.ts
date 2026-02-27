const KEY = 'tg.userId'

export function getOrCreateUserId() {
  const existing = localStorage.getItem(KEY)
  if (existing) return existing
  const id = `u_${crypto.randomUUID()}`
  localStorage.setItem(KEY, id)
  return id
}

