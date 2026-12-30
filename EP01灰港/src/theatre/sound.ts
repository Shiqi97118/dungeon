import { asset } from './art.ts'

let score: HTMLAudioElement | undefined
let ctx: AudioContext | undefined
let muted = true
type Theme = 'undertow' | 'sounding' | 'embers'
let requested: Theme = 'undertow'
let current: Theme = requested
let fade: number | undefined
const volume = .47

export function musicFor(act = 0,id = ''):Theme {
  if (act===4 || ['flat','meal','repair','sew','dine','doorstep','fifth','homeward','trust','silence','flatTest','send'].includes(id.split('/')[0])) return 'embers'
  return act===1 || act===2 ? 'sounding' : 'undertow'
}

function setTrack(player:HTMLAudioElement) {
  current=requested
  player.src=asset('audio/'+current+'.mp3')
  if (!muted && !document.hidden) void player.play().catch(()=>{})
}

// Use one player so chapter changes and mute/unmute never start two loops.
export function setTheme(theme:Theme) {
  requested=theme
  if (!score || muted || document.hidden || fade!==undefined || current===requested) return
  let level=volume
  fade=window.setInterval(()=>{
    if (!score || muted || document.hidden) {
      window.clearInterval(fade)
      fade=undefined
      return
    }
    if (current!==requested) {
      level=Math.max(0,level-.035)
      score.volume=level
      if (level===0) setTrack(score)
      return
    }
    level=Math.min(volume,level+.025)
    score.volume=level
    if(level===volume) {
      window.clearInterval(fade)
      fade=undefined
    }
  },40)
}

// 音频仅由玩家的首次操作启动。失去焦点时停播，返回时尊重静音设置。
export function listen(off: boolean) {
  muted = off
  if (off || document.hidden) {
    score?.pause()
    if (ctx?.state === 'running') void ctx.suspend()
    return
  }
  if (!score) {
    current=requested
    score = new Audio(asset('audio/'+current+'.mp3'))
    score.loop = true
  }
  if (current!==requested) setTrack(score)
  score.volume=volume
  if (score.paused) void score.play().catch(() => {})
  if (!ctx && window.AudioContext) ctx = new AudioContext()
  if (ctx?.state === 'suspended') void ctx.resume()
}

export function bell(frequency = 294, length = 1.6, volume = 0.085) {
  if (muted || !ctx || document.hidden) return
  for (const [ratio, level] of [[1, 1], [2.01, 0.28], [2.74, 0.16], [4.12, 0.09]]) {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const t = ctx.currentTime
    osc.frequency.value = frequency * ratio
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(volume * level, t + 0.008)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length / Math.sqrt(ratio))
    osc.connect(gain).connect(ctx.destination)
    osc.start(t)
    osc.stop(t + length)
  }
}
export const tap = () => bell(720, 0.095, 0.042)
export const note = (i: number) => bell([262, 392, 523][i], 0.92, 0.14)
