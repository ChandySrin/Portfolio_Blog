
<script setup>
import Navigation from './components/Navigation.vue';



  
</script>

<template>

    <Navigation>

    </Navigation>

<main class="app-container">
    <RouterView/>
</main>
</template>

<style  scoped>
  .app-container {
  padding-top: 70px; /* space equal or bigger than navbar height */
  margin: 0;
  }
</style>