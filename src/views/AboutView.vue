<template>
  <div class="about-container">
    <div class="about-card">
      <h1>About Me</h1>

      <p>
        Hi I'm a web developer who is passionate about building modern,
        responsive, and user-friendly web applications.
      </p>

      <p>
        I enjoy working with <strong>Vue 3</strong>, <strong>Laravel</strong>,
        and frontend design. My goal is to become a full-stack developer and
        create impactful projects.
      </p>

      <div class="skills">
        <h2>Skills</h2>
        <ul>
          <li>HTML / CSS</li>
          <li>JavaScript</li>
          <li>Vue 3</li>
          <li>Laravel</li>
          <li>MySQL</li>
        </ul>
      </div>

      <div class="contact">
        <h2>Contact</h2>
        <p>Email: yourname@gmail.com</p>
      </div>
    </div>
  </div>
</template>

<script setup>

</script>

<style scoped>
.about-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #0b1220, #111c33);
  color: white;
  padding: 20px;
}

.about-card {
  max-width: 700px;
  background: rgba(255, 255, 255, 0.05);
  padding: 40px;
  border-radius: 16px;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

h1 {
  font-size: 32px;
  margin-bottom: 20px;
}

p {
  line-height: 1.6;
  margin-bottom: 15px;
}

.skills, .contact {
  margin-top: 20px;
}

ul {
  margin-top: 10px;
  padding-left: 20px;
}

li {
  margin-bottom: 6px;
}
</style>