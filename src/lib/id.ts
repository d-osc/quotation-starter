let counter = 0

export function generateId(prefix: string = ''): string {
  const timestamp = Date.now().toString(36)
  const random = Math.random().toString(36).slice(2, 8)
  counter = (counter + 1) % 1000
  const seq = counter.toString(36).padStart(2, '0')
  return prefix ? `${prefix}_${timestamp}${seq}${random}` : `${timestamp}${seq}${random}`
}
