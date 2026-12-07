// Tools data loader
// Entry format: `name; badge; url: …; icon: …` under a section title
import type { EntrySection } from '../.vitepress/entry-parser'
import { createContentLoader } from 'vitepress'
import { parseEntries, parseTitle } from '../.vitepress/entry-parser'

declare const data: EntrySection[]
export { data }

export default createContentLoader('tools/tools.data.md', {
  includeSrc: true,
  transform(data) {
    return parseEntries(data[0]?.src || '', {
      partParsers: {
        0: parseTitle,
        1: part => ({ badge: part }),
      },
    })
  },
})
