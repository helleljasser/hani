<template>
  <div id="app">
    <!-- Updated import path for Vite structure -->
    <Navbar />
    <router-view />
  </div>
</template>

<script>
import { defineComponent } from 'vue';
import Navbar from './components/Navbar.vue';

export default defineComponent({
  name: 'App',
  components: {
    Navbar
  }
})
</script>

<style>
/* Removed Tailwind imports as they're now in style.css */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}
</style>
