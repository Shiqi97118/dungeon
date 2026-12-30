import { useRef, useState } from 'react'
import { scene, type Shelf } from './state.ts'
import { acts } from './story.ts'
import { importProgress, maxSaveBytes, readSave, writeSave } from './saves.ts'
import { Icon } from './Decor.tsx'

export function Transfer({shelf,load}:{shelf:Shelf,load:(value:Shelf)=>void}) {
  const input=useRef<HTMLInputElement>(null)
  const [candidate,preview]=useState<Shelf>()
  const [error,report]=useState(false)
  function download() {
    const link=document.createElement('a')
    const url=URL.createObjectURL(new Blob([writeSave(shelf)],{type:'application/json'}))
    link.href=url
    link.download='灰港-本机存档-'+new Date().toISOString().slice(0,10)+'.json'
    link.click()
    setTimeout(()=>URL.revokeObjectURL(url),10000)
  }
  async function open(file?:File) {
    if(!file) return
    let data:Shelf|undefined
    try { if(file.size<=maxSaveBytes) data=readSave(await file.text()) } catch { data=undefined }
    report(!data)
    preview(data)
  }
  const sc=candidate?.run && scene(candidate.run)
  return <div className="prompt">
    <h2>本机存档</h2>
    {candidate && sc ? <>
      <h3>{acts[sc.act]} · {sc.place}</h3>
      <p>读入后将替换当前行程，合并两边的图鉴。相同结局采用文件里的回放，已经选定的续章记录会保留。</p>
      <button className="foil red" onClick={()=>load(importProgress(shelf,candidate))}>确认读入</button>
      <button className="text-link" onClick={()=>preview(undefined)}>取消，保留原进度</button>
    </> : <>
      <p>换电脑、换浏览器或移动游戏前，把整局进度和图鉴存成文件。回到这里就能接着玩。</p>
      {shelf.run && <button className="foil red" onClick={download}><Icon name="download"/>导出当前存档</button>}
      <button className="foil" onClick={()=>input.current?.click()}>读入存档文件</button>
      <input ref={input} hidden type="file" accept=".json,application/json" onChange={e=>{
        void open(e.currentTarget.files?.[0])
        e.currentTarget.value=''
      }}/>
      {error && <p role="alert">没能读到有效的灰港存档。原进度没有改变。</p>}
      <small>文件只保存在你的设备。通关时的「续章记录」仅供后续故事使用，无法恢复本轮。</small>
    </>}
  </div>
}
