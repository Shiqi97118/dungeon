import type { Choice, Page, Scene } from './story.ts'

export const tell = (art: string, text: string): Page => [art, '旁白', text]
export const say = (art: string, who: string, text: string): Page => [art, who, '「' + text + '」']
export function chapter(act: number) {
  return (place: string, pages: Page[], next: string | Choice[], item?: string): Scene =>
    ({ act, place, pages, next, item })
}
export const route = (to: string, label: string): Choice => [to,label]
