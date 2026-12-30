const pairs: Record<string, [string, string]> = {
  prologue: ['tower', 'hands'], voices: ['rosa', 'agatha'], ludo: ['letter', 'rope'],
  guild: ['felix', 'cedric'], witness: ['tim', 'fabian'], relic: ['bell', 'door'],
  hearth: ['mother', 'hearth'], daybreak: ['crowd', 'dawn'], wharf: ['gear', 'boat'],
  cylinder: ['child', 'cylinder'], ink: ['wrist', 'ink'], quiet: ['shadow', 'wheat'],
  road: ['road', 'borin'],
}
const casePairs: Record<string,[string,string]> = {
  keepers:['nella','marta'], contraband:['brassPan','velvet'], apothecary:['drum','spool'],
  engraver:['type','paper'], watch:['ringer','model'], sale:['cinder','laugh'], stream:['foam','valves'],
  dispatch:['dispatch','belfry'], futures:['banquet','outlook'], memory:['memory','knock'], voyage:['stagecoach','bakery'],
}
const landscapes = ['chart','scale','ward','press','court','lot','races','workshop','flat','mount']
const paintings = Object.entries({...pairs,...casePairs}).flatMap(([filename, halves]) =>
  halves.map((name, side) => ({ name, side, path: 'art/theatre/' + filename + '.jpg' })))

// The original release remains a valid save and has its own complete collection.
export const pictures = [...Object.values(pairs).flat(), 'GEN-01', 'GEN-02', 'GH-01', 'GH-02', 'GH-03',
  'GH-04', 'GH-05', 'GH-06', 'GH-07', 'GH-E1', 'GH-E2', 'GH-E3', 'KV-01', 'P-EVELYN', 'P-LUDO', 'WP-00']
export const gallery = [...pictures,...landscapes,...Object.values(casePairs).flat()]
export function painting(name: string) {
  if (landscapes.includes(name)) return { name, side:-1, path:'art/theatre/' + name + '.jpg' }
  return paintings.find(a => a.name === name) ?? {
    name, side: -1, path: name === 'front' ? 'art/theatre/front.jpg' : 'art/story/' + name + '.jpg',
  }
}

declare global { interface Window { __EP01?: Record<string, string> } }

export function asset(path: string) {
  return window.__EP01?.[path] ?? './' + path
}
