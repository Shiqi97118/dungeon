import { useLayoutEffect, useRef, useState } from 'react'
import metadata from '../../package.json'
import { Art, Icon } from './Decor.tsx'

// Only a separately built local candidate can opt into a mail recipient.
const address = import.meta.env.MODE === 'candidate' ? import.meta.env.EP_FEEDBACK_EMAIL : ''
const platform = location.protocol === 'file:' ? '离线网页' : 'Web'
const version = metadata.version?.trim()
const subject = '[伊瑟兰·灰港][' + platform + '][' + (version ? 'v' + version : '版本未标记') + '] 用户反馈'
// The only public destination is the existing chapter introduction. Never share a save or the local URL.
const invitation = {
  title: '伊瑟兰 · EP01 灰港',
  text: '渡船靠岸时，你手里有两张船票，身边的座位却是空的。来灰港查一桩失踪案。',
  url: 'https://github.com/Shiqi97118/dungeon#readme',
}

type Result = { value:string, hint:string, manual?:boolean }
function useCopy() {
  const [result, show] = useState<Result>()
  const note=useRef<HTMLDivElement>(null)
  useLayoutEffect(()=>{
    if(result?.manual) note.current?.querySelector('textarea')?.focus({preventScroll:true})
    note.current?.scrollIntoView({block:'nearest'})
  },[result])
  async function copy(value:string, label:string) {
    try {
      await navigator.clipboard.writeText(value)
      show({value,hint:label+'已复制'})
    } catch {
      show({value,manual:true,hint:'浏览器没有允许复制。请选取下方文字，手动复制。'})
    }
  }
  const status=result && <div className="copy-result" ref={note} role="status">
    <small>{result.hint}</small>
    {result.manual && <textarea aria-label="手动复制" rows={3} readOnly value={result.value}
      onFocus={e=>e.currentTarget.select()} />}
  </div>
  return {copy,status,clear:()=>show(undefined)}
}

export function Feedback() {
  const [body, write] = useState('')
  const {copy,status,clear}=useCopy()
  const draft = address ? 'mailto:'+address+'?subject='+encodeURIComponent(subject)+
    (body ? '&body='+encodeURIComponent(body.replace(/\r?\n/g,'\r\n')) : '') : undefined
  return <section className="publication feedback">
    {address ? <div className="copy-line"><span>{address}</span>
      <button onClick={()=>copy(address,'邮箱')}>复制邮箱</button></div> :
      <p>试玩版暂未开放邮件反馈。你可以在这里写下想法，复制后自己保存。</p>}
    <div className="copy-line"><span>{subject}</span>
      <button onClick={()=>copy(subject,'标题')}>复制标题</button></div>
    <label>想告诉我们什么？
      <textarea autoComplete="off" spellCheck={false} aria-label="反馈内容" rows={3}
        placeholder="可以写下遇到问题的地方，或是哪句对白没看懂。"
        value={body} onChange={e=>{clear();write(e.currentTarget.value)}} />
    </label>
    <small>{address ? '邮件由你确认发送。离开本页前，请先复制想保留的文字。' : '关闭这个窗口后，文字会清空。'}</small>
    {draft && <a className="primary" href={draft}><Icon name="letter"/>打开邮件草稿</a>}
    <button className={address?'text-link':'primary'} disabled={!body.trim()} onClick={()=>copy(subject+'\n\n'+body,'标题和反馈')}>复制反馈内容</button>
    {status}
  </section>
}

export function Share() {
  const {copy,status,clear}=useCopy()
  const [message, tell]=useState('')
  const [pending, wait]=useState(false)
  const supported=typeof navigator.share==='function'
  async function share() {
    clear()
    tell('')
    wait(true)
    try {
      if(navigator.canShare && !navigator.canShare(invitation)) {
        tell('这个浏览器无法分享网页，可以复制链接。')
        return
      }
      await navigator.share(invitation)
    } catch (error) {
      tell(error instanceof Error && error.name==='AbortError' ? '已取消分享。' : '未能调起分享。请重试或复制链接。')
    } finally { wait(false) }
  }
  return <section className="publication share">
    <div className="share-cover"><Art id="front"/></div>
    <h3>{invitation.title}</h3>
    <p>{invitation.text}</p>
    <small>发给朋友的是已公开的游戏介绍和离线下载页。不会分享你的进度。</small>
    <span className="share-link">{invitation.url}</span>
    {supported && <button className="primary" onClick={share} disabled={pending}><Icon name="share"/>系统分享</button>}
    <button className={supported?'text-link':'primary'} onClick={()=>{tell('');void copy(invitation.url,'链接')}}>复制链接</button>
    {message && <small role="status" ref={node=>{node?.scrollIntoView({block:'nearest'})}}>{message}</small>}
    {status}
  </section>
}
