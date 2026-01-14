import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Safe ID generator that works even if crypto.randomUUID is not available
export function generateId(): string {
  const g = globalThis as any

  if (g.crypto?.randomUUID) {
    return g.crypto.randomUUID()
  }

  if (g.crypto?.getRandomValues) {
    const bytes = new Uint8Array(16)
    g.crypto.getRandomValues(bytes)

    // UUID v4 variant
    bytes[6] = (bytes[6] & 0x0f) | 0x40
    bytes[8] = (bytes[8] & 0x3f) | 0x80

    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("")
    return (
      hex.slice(0, 8) + "-" +
      hex.slice(8, 12) + "-" +
      hex.slice(12, 16) + "-" +
      hex.slice(16, 20) + "-" +
      hex.slice(20)
    )
  }

  // Fallback: not a real UUID, but good enough as a unique-ish ID
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}