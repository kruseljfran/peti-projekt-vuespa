<script setup lang="ts"></script>

<template>
  <div class="app">
    <nav>
      <div class="nav-brand">Peti Projekt</div>
      <div class="nav-links">
        <router-link to="/">Home</router-link>
        <router-link to="/add">Add Event</router-link>
      </div>
    </nav>

    <main>
      <router-view />
    </main>
  </div>
</template>
