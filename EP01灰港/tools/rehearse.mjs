import { build } from 'vite'
import { playRoute, plans } from '../tests/routes.mjs'
import { emptyShelf, record, restore, scene } from '../src/theatre/state.ts'

// Only the local preview uses bookmarks, derived from a legal run of the actual game.
// Stop collecting at the first visit. The demo must not give away later discoveries.
export async function rehearse(outDir) {
  const pages = {arrival:6,nellaBack:0,martaBack:1,printer:0,flat:0,meal:4,repair:0,homeward:3}
  const clips = {}
  let shelf = emptyShelf()
  playRoute(plans.returning, { inspect(run,sc) {
    const id=run.path.at(-1)
    for(let page=0;page<sc.pages.length;page++) {
      shelf=record(shelf,{...run,page})
      if(pages[id]===page && !clips[id]) clips[id]=restore(JSON.stringify(shelf))
    }
  }})
  for (const [id,page] of Object.entries(pages)) {
    const r=clips[id]?.run
    if (r?.path.at(-1)!==id || r.page!==page || !scene(r).pages[page]) throw Error('Missing playable scene '+id)
  }
  await build({
    mode:'rehearsal',
    define:{__SAMPLES__:JSON.stringify(clips)},
    plugins:[{
      name:'offline-screening',
      transformIndexHtml:{order:'pre',handler(html) {
        return html.replace('src/main.tsx','src/Rehearsal.tsx').replace('潮井之下</title>','演出试玩</title>')
      }},
    }],
    build:{outDir,emptyOutDir:false,copyPublicDir:false,
      rollupOptions:{output:{entryFileNames:'assets/screen.js',assetFileNames:'assets/[name][extname]'}}},
  })
}
