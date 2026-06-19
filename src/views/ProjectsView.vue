
<template>
  <div class="projects-container">
    <div class="projects-wrapper">
      <h1>My Projects</h1>
      <p class="subtitle">Some things I’ve built while learning development</p>

      <div class="project-grid">
        <RouterLink
          v-for="project in projects"
          :key="project.id"
          :to="`/projects/${project.id}`"
          class="project-card"
        >
          <div class="project-title">{{ project.title }}</div>
          <div class="project-desc">{{ project.desc }}</div>
          <span class="tag">{{ project.tech }}</span>
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>

const projects = [
  { id: 1, title: "Portfolio Website" },
  { id: 2, title: "Todo App" },
  { id: 3, title: "Laravel API" },
];

</script>
<style scoped>
.projects-container {
  min-height: 100vh;
  padding: 60px 20px;
  background: linear-gradient(135deg, #0b1220, #111c33);
  color: white;
  display: flex;
  justify-content: center;
}

.projects-wrapper {
  max-width: 1000px;
  width: 100%;
}

h1 {
  font-size: 34px;
  margin-bottom: 10px;
}

.subtitle {
  opacity: 0.7;
  margin-bottom: 30px;
}


.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
}


.project-card {
  background: rgba(255, 255, 255, 0.06);
  padding: 20px;
  border-radius: 14px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: 0.3s ease;
  cursor: pointer;
}

.project-card:hover {
  transform: translateY(-6px);
  background: rgba(255, 255, 255, 0.1);
  border-color: #4f46e5;
}

.project-title {
  font-size: 18px;
  margin-bottom: 8px;
}

.project-desc {
  font-size: 13px;
  opacity: 0.8;
  margin-bottom: 12px;
}

.tag {
  display: inline-block;
  font-size: 12px;
  padding: 4px 10px;
  background: #4f46e5;
  border-radius: 999px;
}
</style>