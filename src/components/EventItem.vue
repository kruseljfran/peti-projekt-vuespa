<script setup lang="ts">
import type { EventItem } from '../stores/events'

defineProps<{
  event: EventItem
}>()

const emit = defineEmits<{
  (e: 'toggle', id: number): void
}>()
</script>

<template>
  <li :class="{ done: event.done }">
    <div class="event-content">
      <div class="event-indicator"></div>
      <span class="event-title">{{ event.title }}</span>
    </div>
    <button 
      @click="emit('toggle', event.id)"
      :class="event.done ? 'btn-undo' : 'btn-done'"
    >
      {{ event.done ? 'Undo' : 'Done' }}
    </button>
  </li>
</template>
