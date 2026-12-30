import { restore, type Shelf } from './state.ts'

// A book of progress is distinct from the ending-only letter sent to later episodes.
const kind='iselan.ep01.local-save.1'
export const maxSaveBytes=256*1024
export function writeSave(shelf:Shelf) {
  return JSON.stringify({kind,shelf})
}
export function readSave(contents:string) {
  if(contents.length>maxSaveBytes) return
  try {
    const file=JSON.parse(contents)
    if(file?.kind!==kind || !file.shelf?.run) return
    const parsed=restore(JSON.stringify(file.shelf))
    if(parsed.run) return parsed
  } catch { return }
}
export function importProgress(current:Shelf, imported:Shelf):Shelf {
  const merge=<T>(a:T[],b:T[])=>[...new Set([...a,...b])]
  return {
    run:imported.run, muted:current.muted,
    plates:merge(current.plates,imported.plates),
    collection:merge(current.collection,imported.collection),
    solved:merge(current.solved,imported.solved),
    reels:{...current.reels,...imported.reels},
    carry:current.carry ?? imported.carry,
  }
}
