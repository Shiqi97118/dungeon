import { asset, painting } from './art.ts'

const paths = {
  menu: 'M3 6h18M3 12h18M3 18h18',
  art: 'M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  record: 'M5 2h10l4 4v16H5zM14 2v6h5M9 12h6m-6 5h4',
  sound: 'M3 9v6h4l5 5V4L7 9zM16 8q4 4 0 8M19 5q6 7 0 14',
  silent: 'M3 9v6h4l5 5V4L7 9zM16 9l6 6m0-6-6 6',
  route: 'M6 7v10m0-2 12-6V7M8.5 5A2.5 2.5 0 1 1 3.5 5 2.5 2.5 0 1 1 8.5 5M8.5 19a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M20.5 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
  next: 'M2 12h19l-6-5m6 5-6 5',
  prev: 'M22 12H3l6-5m-6 5 6 5',
  chevron: 'M4 9l8 5 8-5',
  pause: 'M9 5v14m6-14v14',
  play: 'M7 4l12 8-12 8z',
  start: 'M6 7H2V3m.5 4A10 10 0 1 1 2 16M12 7v5l3 2',
  close: 'M5 5l14 14M5 19 19 5',
  open: 'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
  exit: 'M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6',
  album: 'M12 6q-4-3-10-2v14q5-1 10 2 5-3 10-2V4q-5-1-10 2v14M5 8l4 1m-4 3 4 1',
  lock: 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
  check: 'M3 12l6 6L21 5',
  download: 'M12 2v13l-5-5m5 5 5-5M3 15v6h18v-6',
  letter: 'M2 5h20v14H2zM2 5l10 8L22 5M2 19l7-8m13 8-7-8',
  skip: 'M5 5l10 7-10 7zM19 5v14',
  zoom: 'M16 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0m-1 5 6 6M10 7v6m-3-3h6',
}
export type SymbolName = keyof typeof paths
export function Icon({ name }: { name: SymbolName }) {
  return <svg className="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

export function Crest() {
  return <svg className="crest" aria-hidden="true" viewBox="0 0 256 100" fill="none" stroke="currentColor">
    <path d="M5 56h84l22 22m40-22h100M145 78l22-22M45 61h33l8 6 8-6M211 61h-33l-8 6-8-6" opacity=".65" />
    <path d="m13 56 5-3 5 3-5 3zm220 0 5-3 5 3-5 3zM128 3l3 9-3 6-3-6zM87 56l41-41 41 41-41 38z" />
    <circle cx="128" cy="54" r="32" />
    <circle cx="128" cy="54" r="28" strokeDasharray="1 4.85" />
    <path d="M128 30v5m-3 2a3 3 0 1 1 6 0m-21 27c10-5-1-27 18-27s8 22 18 27zm5-6h26m-14-17c-7 3-6 9-7 14m-9 12h34m-21 1a4 4 0 0 0 8 0" strokeWidth="1.9" />
    <path fill="currentColor" d="m79 56 7-4 6 4-6 4zm85 0 6-4 7 4-7 4zM128 83l4 6-4 9-4-9z"/>
  </svg>
}

export function Art({ id, className = '' }: { id: string, className?: string }) {
  const { path, side } = painting(id)
  return <div className={'art ' + className + ' view-' + id} data-art={id} aria-hidden="true">
    <img src={asset(path)} className={side < 0 ? 'single' : side === 1 ? 'diptych second' : 'diptych'} alt="" draggable={false} />
  </div>
}

export function Rain() {
  return <div className="rain" aria-hidden="true">
    {Array.from({ length: 50 }, (_, i) => <i key={i} style={{
      left: ((i * 317) % 131 - 3) + '%',
      animationDuration: (0.83 + i % 8 * 0.11) + 's',
      animationDelay: (-i * 0.37) + 's', opacity: (i % 4 + 1) * 0.047,
    }} />)}
  </div>
}
