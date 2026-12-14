import { defineStore } from 'pinia'

export const useBookmarks = defineStore('bookmarks', {
  state: () => ({ ids: [] as string[] }),
  actions: {
    toggle(id: string) {
      const index = this.ids.indexOf(id)
      if (index === -1) this.ids.push(id)
      else this.ids.splice(index, 1)
    },
  },
})
