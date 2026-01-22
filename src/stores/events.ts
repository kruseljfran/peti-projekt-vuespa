import { defineStore } from 'pinia'

export interface EventItem {
  id: number
  title: string
  done: boolean
}

export const useEventsStore = defineStore('events', {
  state: () => ({
    events: [] as EventItem[],
    loaded: false
  }),

  actions: {
    async fetchEvents() {
      if (this.loaded) return

      await new Promise(resolve => setTimeout(resolve, 500))

      this.events = [
        { id: 1, title: 'Izrada labosa', done: false },
      ]

      this.loaded = true
    },

    addEvent(event: EventItem) {
      this.events.push(event)
    },

    toggleEvent(id: number) {
      const e = this.events.find(ev => ev.id === id)
      if (e) e.done = !e.done
    }
  }
})
