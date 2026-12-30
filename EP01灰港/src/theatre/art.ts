const pairs: Record<string, [string, string]> = {
  prologue: ['tower', 'hands'], voices: ['rosa', 'agatha'], ludo: ['letter', 'rope'],
  guild: ['felix', 'cedric'], witness: ['tim', 'fabian'], relic: ['bell', 'door'],
  hearth: ['mother', 'hearth'], daybreak: ['crowd', 'dawn'], wharf: ['gear', 'boat'],
  cylinder: ['child', 'cylinder'], ink: ['wrist', 'ink'], quiet: ['shadow', 'wheat'],
  road: ['road', 'borin'],
}
const paintings = Object.entries(pairs).flatMap(([filename, halves]) =>
  halves.map((name, side) => ({ name, side, path: 'art/theatre/' + filename + '.jpg' })))

export const pictures = [...paintings.map(a => a.name), 'GEN-01', 'GEN-02', 'GH-01', 'GH-02', 'GH-03',
  'GH-04', 'GH-05', 'GH-06', 'GH-07', 'GH-E1', 'GH-E2', 'GH-E3', 'KV-01', 'P-EVELYN', 'P-LUDO', 'WP-00']
export function painting(name: string) {
  return paintings.find(a => a.name === name) ?? {
    name, side: -1, path: name === 'front' ? 'art/theatre/front.jpg' : 'art/story/' + name + '.jpg',
  }
}

declare global { interface Window { __EP01?: Record<string, string> } }

export function asset(path: string) {
  return window.__EP01?.[path] ?? './' + path
}
