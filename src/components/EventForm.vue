<script setup lang="ts">
import { ref } from 'vue'
import type { EventItem } from '../stores/events'

const title = ref<string>('')

const emit = defineEmits<{
  (e: 'submit', event: EventItem): void
}>()

function submitForm() {
  if (!title.value.trim()) return
  emit('submit', {
    id: Date.now(),
    title: title.value,
    done: false
  })
  title.value = ''
}
</script>

<template>
  <form @submit.prevent="submitForm" class="event-form">
    <div class="form-group">
      <label for="title">Event Title</label>
      <input 
        id="title"
        v-model="title" 
        placeholder="Enter event name..." 
        type="text"
      />
    </div>
    <button type="submit" :disabled="!title.trim()">
      Add Event
    </button>
  </form>
</template>
