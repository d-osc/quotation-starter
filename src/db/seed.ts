export { defaultSettings } from './seed-data'

export async function seedDatabase(): Promise<void> {
  try {
    const res = await fetch('/api/seeded')
    const { seeded } = await res.json()
    if (seeded) return
  } catch {
    return
  }

  await fetch('/api/seed', { method: 'POST' })
}
