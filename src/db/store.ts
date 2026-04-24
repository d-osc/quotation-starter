const API = '/api'

export async function loadCollection<T>(name: string): Promise<T[]> {
  try {
    const res = await fetch(`${API}/${name}`)
    if (!res.ok) return []
    return await res.json()
  } catch {
    return []
  }
}

export async function saveCollection<T>(name: string, data: T[]): Promise<void> {
  await fetch(`${API}/${name}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
}

export async function loadObject<T>(name: string): Promise<T | null> {
  try {
    const res = await fetch(`${API}/${name}`)
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  }
}

export async function saveObject<T>(name: string, data: T): Promise<void> {
  await fetch(`${API}/${name}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
}
