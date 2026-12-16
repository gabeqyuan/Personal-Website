import { createContext } from 'react'

export const scenes = {
  editor: 'Code editor',
  boston: 'Boston',
  scoreboard: 'Game day',
  music: 'Vinyl',
}

export const palettes = {
  navy: { light: 'Cream & navy', dark: 'Navy & cream' },
  lavender: { light: 'White & lavender', dark: 'Navy & lavender' },
}

export const defaults = { scene: 'editor', palette: 'navy', mode: 'light' }
export const Appearance = createContext(null)

export function readAppearance() {
  const params = new URLSearchParams(window.location.search)
  const scene = params.get('scene')
  const palette = params.get('palette')
  const mode = params.get('mode')
  return {
    scene: Object.hasOwn(scenes, scene) ? scene : defaults.scene,
    palette: Object.hasOwn(palettes, palette) ? palette : defaults.palette,
    mode: mode === 'dark' || mode === 'light' ? mode : defaults.mode,
  }
}

export function withAppearance(path, appearance) {
  const url = new URL(path, window.location.origin)
  for (const key of Object.keys(defaults)) {
    const value = appearance[key] ?? defaults[key]
    if (value === defaults[key]) url.searchParams.delete(key)
    else url.searchParams.set(key, value)
  }
  return url.pathname + url.search + url.hash
}
