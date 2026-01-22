<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useEventsStore } from '../stores/events'
import EventItem from '../components/EventItem.vue'

const store = useEventsStore()

const activeEvents = computed(() =>
  store.events.filter(event => !event.done)
)

onMounted(() => {
  store.fetchEvents()
})
</script>

<template>
  <div class="home">
    <header class="page-header">
      <h1>Your Events</h1>
      <p class="subtitle">Manage and track your upcoming events</p>
    </header>

    <div class="events-container">
      <div v-if="activeEvents.length === 0" class="empty-state">
        <div class="empty-icon">No active events yet</div>
        <router-link to="/add" class="add-link">Create your first event</router-link>
      </div>
      
      <ul v-else class="events-list">
        <EventItem
          v-for="event in activeEvents"
          :key="event.id"
          :event="event"
          @toggle="store.toggleEvent"
        />
      </ul>
    </div>
  </div>
</template>

<style scoped>
.home {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
