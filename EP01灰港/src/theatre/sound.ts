import { asset } from './art.ts'

let score: HTMLAudioElement | undefined
let ctx: AudioContext | undefined
let muted = true

// 音频仅由玩家的首次操作启动。失去焦点时停播，返回时尊重静音设置。
export function listen(off: boolean) {
  muted = off
  if (off || document.hidden) {
    score?.pause()
    if (ctx?.state === 'running') void ctx.suspend()
    return
  }
  if (!score) {
    score = new Audio(asset('audio/undertow.mp3'))
    score.loop = true
    score.volume = 0.47
  }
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
