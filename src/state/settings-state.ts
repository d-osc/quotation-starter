import { createState } from 'elit/state'
import type { CompanySettings } from '../types'
import { loadSettings, saveSettings } from '../db/settings-store'
import { defaultSettings } from '../db/seed'

export const settings = createState<CompanySettings>({ ...defaultSettings })

export async function initSettings(): Promise<void> {
  const loaded = await loadSettings()
  if (loaded) settings.value = loaded
}

export function updateSettings(data: Partial<CompanySettings>): void {
  settings.value = { ...settings.value, ...data }
  saveSettings(settings.value).catch(console.error)
}
