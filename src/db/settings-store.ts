import { loadObject, saveObject } from './store'
import type { CompanySettings } from '../types'

export async function loadSettings(): Promise<CompanySettings | null> {
  return loadObject<CompanySettings>('settings')
}

export async function saveSettings(settings: CompanySettings): Promise<void> {
  await saveObject('settings', settings)
}
