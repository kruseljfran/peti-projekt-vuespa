<script setup lang="ts">
import EventForm from '../components/EventForm.vue'
import { useEventsStore } from '../stores/events'
import { useRouter } from 'vue-router'
import type { EventItem } from '../stores/events'

const store = useEventsStore()
const router = useRouter()

function handleSubmit(event: EventItem) {
  store.addEvent(event)
  router.push('/')
}
</script>

<template>
  <div class="add-event">
    <header class="page-header">
      <h1>Add New Event</h1>
      <p class="subtitle">Create a new event to track</p>
    </header>

    <div class="form-container">
      <EventForm @submit="handleSubmit" />
    </div>
  </div>
</template>
