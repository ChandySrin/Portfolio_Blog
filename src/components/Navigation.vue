<template>
  <nav class="nav-container">
    <RouterLink to="/" class="nav-link" active-class="active">Home</RouterLink>
    <RouterLink to="/about" class="nav-link" active-class="active">About</RouterLink>
    <RouterLink to="/project" class="nav-link" active-class="active">Project</RouterLink>
  </nav>
</template>

<script setup>

</script>




<style scoped>
.nav-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;

  display: flex;
  justify-content: center;
  gap: 30px;

  padding: 15px 20px;

  background: rgba(11, 18, 32, 0.6);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);

  border-bottom: 1px solid rgba(255, 255, 255, 0.08);

  z-index: 1000;
}

/* LINKS */
.nav-link {
  color: white;
  text-decoration: none;
  font-size: 15px;
  font-weight: 500;

  padding: 8px 14px;
  border-radius: 10px;

  opacity: 0.7;
  transition: all 0.25s ease;
  position: relative;
}

/* HOVER EFFECT */
.nav-link:hover {
  opacity: 1;
  background: rgba(255, 255, 255, 0.08);
  transform: translateY(-1px);
}

/* ACTIVE LINK */
.active {
  opacity: 1;
  color: #4f46e5;
  background: rgba(79, 70, 229, 0.15);
  box-shadow: 0 0 0 1px rgba(79, 70, 229, 0.4);
}

/* ACTIVE UNDERLINE EFFECT */
.active::after {
  content: "";
  position: absolute;
  left: 10%;
  bottom: 4px;
  width: 80%;
  height: 2px;
  background: #4f46e5;
  border-radius: 10px;
}
</style>