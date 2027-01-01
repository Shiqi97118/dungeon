import { asset, painting } from './art.ts'

const paths = {
  menu: 'M3 8h18M3 16h13',
  more: 'M5 12a.8.8 0 1 1-1.6 0 .8.8 0 1 1 1.6 0m7.8 0a.8.8 0 1 1-1.6 0 .8.8 0 1 1 1.6 0m7.8 0a.8.8 0 1 1-1.6 0 .8.8 0 1 1 1.6 0',
  art: 'M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 17l5-5 3 3 5-6 5 6M9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  record: 'M7 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3ZM8 3v18M11.5 8h5m-5 4h3',
  route: 'M3 5.5 9 3l6 2.5L21 3v15.5L15 21l-6-2.5L3 21ZM9 3v15.5m6-13V21',
  right: 'm9 5 7 7-7 7',
  back: 'm15 5-7 7 7 7',
  plus: 'M12 5v14M5 12h14',
  list: 'M3 5h.5M3 12h.5M3 19h.5M8 5h13M8 12h13M8 19h13',
  save: 'M4 6a2 2 0 0 1 2-2h4l2.5 3H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Zm0 4h17',
  display: 'M2 19 6 9l4 10m-6.5-3.5h5M11 19l5.5-15L22 19m-9-5h7',
  info: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M11 11h1v5h1M12 7.8V8',
  home: 'M3 11 12 3l9 8m-16-2v11h5v-6h4v6h5V9',
  clue: 'M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8ZM10 21h4',
  sound: 'M3 9v6h4l5 5V4L7 9zM16 8q4 4 0 8M19 5q6 7 0 14',
  silent: 'M3 9v6h4l5 5V4L7 9zM16 9l6 6m0-6-6 6',
  next: 'M4 12h16l-6-6m6 6-6 6',
  prev: 'M22 12H3l6-5m-6 5 6 5',
  chevron: 'M4 9l8 5 8-5',
  pause: 'M9 5v14m6-14v14',
  play: 'M7 4l12 8-12 8z',
  start: 'M6 7H2V3m.5 4A10 10 0 1 1 2 16M12 7v5l3 2',
  close: 'M6 6l12 12M6 18 18 6',
  open: 'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
  exit: 'M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6',
  album: 'M12 6q-4-3-10-2v14q5-1 10 2 5-3 10-2V4q-5-1-10 2v14M5 8l4 1m-4 3 4 1',
  lock: 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
  check: 'M3 12l6 6L21 5',
  download: 'M12 2v13l-5-5m5 5 5-5M3 15v6h18v-6',
  share: 'M12 15V2m-5 5 5-5 5 5M7 10H4v11h16V10h-3',
  letter: 'M2 5h20v14H2zM2 5l10 8L22 5M2 19l7-8m13 8-7-8',
  skip: 'M5 5l10 7-10 7zM19 5v14',
  zoom: 'M16 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0m-1 5 6 6M10 7v6m-3-3h6',
}
export type SymbolName = keyof typeof paths
export function Icon({ name }: { name: SymbolName }) {
  return <svg className="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

// The two characters are drawn specifically for the cover. Keep ordinary type live everywhere else.
export function Masthead() {
  return <h1 className="masthead" aria-label="灰港">
    <svg viewBox="0 0 231 106" fill="currentColor" aria-hidden="true">
      <path d="M6 21Q41 20 86 17L94 11 103 18Q104 19 101 19L7 24Z"/>
      <path d="M35 2L47 5 43 8Q34 67 1 90L0 89Q28 61 35 2Z"/>
      <path d="M38 43Q45 58 37 66C31 72 27 65 31 61Q37 56 37 43Z"/>
      <path d="M85 33 94 40 89 41 70 57 69 56Q79 44 85 33Z"/>
      <path d="M57 29 68 32 65 35Q62 89 13 102L12 101Q56 81 57 29Z"/>
      <path d="M62 41Q70 79 109 93V94Q100 95 97 100Q68 83 61 46Z"/>
      <g transform="translate(120 0)">
        <path d="M8 7C21 10 30 18 23 22Q20 24 18 19Q15 13 7 8ZM0 33C15 35 21 42 15 46Q12 48 10 44Q7 38 0 34ZM3 72Q10 73 13 68L30 23 31 24 19 69Q17 75 20 89C22 101 10 103 12 93Q16 73 3 74Z"/>
        <path d="M35 22 85 19 91 14 99 20Q100 21 97 21L36 25ZM47 4 57 7 54 10 54 42 47 43ZM76 2 86 5 83 8 82 41 75 42ZM28 43 93 40 99 34 108 41Q108 42 106 42L29 46Z"/>
        <path d="M49 44 57 47 54 49Q43 65 23 77L22 76Q40 61 49 44ZM75 42Q87 57 111 61L111 62Q105 64 103 69Q82 59 72 43Z"/>
        <path d="M48 60 75 58 79 55 86 60 83 63 82 78 76 80 76 61 47 63ZM47 75 79 73 79 76 47 78Z"/>
        <path d="M43 61 51 61 50 88Q50 94 58 94L85 93Q94 93 95 89L99 76H100L101 89Q102 93 105 94Q105 100 87 100L57 101Q43 101 43 91Z"/>
      </g>
    </svg>
  </h1>
}

export function Art({ id, className = '' }: { id: string, className?: string }) {
  const { path, side } = painting(id)
  return <div className={'art ' + className + ' view-' + id} data-art={id} aria-hidden="true">
    <img src={asset(path)} className={side < 0 ? 'single' : side === 1 ? 'diptych second' : 'diptych'} alt="" draggable={false} />
  </div>
}
