<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useEventsStore } from '../stores/events'

const route = useRoute()
const store = useEventsStore()

const eventId = Number(route.params.id)

const event = computed(() =>
  store.events.find(e => e.id === eventId)
)
</script>

<template>
  <div class="event-details">
    <router-link to="/" class="back-link">Back to Events</router-link>
    
    <div class="detail-card" v-if="event">
      <div class="status-badge" :class="event.done ? 'done' : 'active'">
        {{ event.done ? 'Completed' : 'Active' }}
      </div>
      <h1>{{ event.title }}</h1>
      <p class="event-id">Event ID: {{ event.id }}</p>
    </div>
    <div class="not-found" v-else>
      <div class="not-found-icon">Search</div>
      <h2>Event not found</h2>
      <p>The event you're looking for doesn't exist.</p>
      <router-link to="/" class="back-link">Go back home</router-link>
    </div>
  </div>
</template>
