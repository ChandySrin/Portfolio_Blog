<template>
  <div class="detail-container">
    <div class="detail-card">

      <RouterLink to="/project" class="back">
        ← Back to Projects
      </RouterLink>

      <h1>{{ project.title }}</h1>
      <p class="meta">Project ID: {{ id }}</p>

      <div class="section">
        <h3>Description</h3>
        <p>{{ project.description }}</p>
      </div>

      <div class="section">
        <h3>Tech Stack</h3>
        <span class="badge">{{ project.tech }}</span>
      </div>

    </div>
  </div>
</template>

<script setup>
import { useRoute } from "vue-router";

const route = useRoute();
const id = route.params.id;

const projects = [
  { id: "1", title: "Portfolio Website", description: "Built with Vue 3" },
  { id: "2", title: "Todo App", description: "Local storage app" },
  { id: "3", title: "Laravel API", description: "CRUD backend system" },
];

const project = projects.find((p) => p.id === id);
</script>

<style scoped>
.detail-container {
  min-height: 100vh;
  padding: 80px 20px;
  background: linear-gradient(135deg, #0b1220, #111c33);
  color: white;
  display: flex;
  justify-content: center;
}

.detail-card {
  max-width: 800px;
  width: 100%;
  background: rgba(255, 255, 255, 0.06);
  padding: 40px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(10px);
}

.back {
  display: inline-block;
  margin-bottom: 20px;
  color: #4f46e5;
  text-decoration: none;
  font-weight: bold;
}

h1 {
  font-size: 28px;
  margin-bottom: 10px;
}

.meta {
  opacity: 0.7;
  margin-bottom: 20px;
}

.section {
  margin-top: 20px;
}

.section h3 {
  margin-bottom: 8px;
  color: #4f46e5;
}

.section p {
  line-height: 1.6;
  opacity: 0.85;
}

.badge {
  display: inline-block;
  margin-top: 15px;
  padding: 6px 12px;
  background: #4f46e5;
  border-radius: 999px;
  font-size: 12px;
}
</style>