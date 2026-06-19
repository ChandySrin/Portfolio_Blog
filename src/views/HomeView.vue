<template>
  <div class="home">
    <section class="hero">
      <div class="hero-text">
        <p class="intro">Hello, I'm</p>

        <h1>Chandy Srin</h1>

        <h2>Frontend Web Developer</h2>

        <p class="description">
          I'm passionate about creating modern, responsive, and user-friendly
          web applications using Vue.js, Laravel, HTML, CSS, and JavaScript.
          I enjoy learning new technologies and building projects that solve
          real-world problems.
        </p>

        <div class="buttons">
          <button class="primary">Hire Me</button>
          <button class="secondary">Download CV</button>
        </div>
      </div>

      <div class="hero-image">
        <img
          src="https://via.placeholder.com/350"
          alt="Profile"
        />
      </div>
    </section>
  </div>
</template>

<script setup>


</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}


.home {
  min-height: 100vh;
  width: 100%;
  background: linear-gradient(135deg, #0b1220, #111c33);
  color: white;

  display: flex;
  align-items: center;
  justify-content: center;
}

.hero {
  width: 100%;
  max-width: 1200px;

  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 0 40px;
  gap: 60px;
}


.hero-text {
  flex: 1;
}

.intro {
  font-size: 1.1rem;
  color: #94a3b8;
  margin-bottom: 10px;
}

h1 {
  font-size: 4rem;
  font-weight: 700;
  margin: 10px 0;
  color: #38bdf8;
  letter-spacing: 1px;
}

h2 {
  font-size: 1.8rem;
  font-weight: 500;
  color: #e2e8f0;
  margin-bottom: 20px;
}

.description {
  font-size: 1rem;
  line-height: 1.9;
  color: #cbd5e1;
  max-width: 550px;
}


.buttons {
  margin-top: 35px;
  display: flex;
  gap: 15px;
}

button {
  padding: 12px 26px;
  border-radius: 30px;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
}


.primary {
  background: linear-gradient(90deg, #38bdf8, #0ea5e9);
  color: white;
  box-shadow: 0 10px 25px rgba(56, 189, 248, 0.3);
}

.primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 30px rgba(56, 189, 248, 0.4);
}


.secondary {
  background: transparent;
  color: #38bdf8;
  border: 2px solid #38bdf8;
}

.secondary:hover {
  background: #38bdf8;
  color: #0b1220;
  transform: translateY(-3px);
}


.hero-image {
  flex: 1;
  display: flex;
  justify-content: center;
}

.hero-image img {
  width: 360px;
  height: 360px;
  object-fit: cover;
  border-radius: 50%;
  border: 5px solid #38bdf8;
  box-shadow: 0 0 50px rgba(56, 189, 248, 0.35);
  transition: transform 0.4s ease;
}

.hero-image img:hover {
  transform: scale(1.05);
}


@media (max-width: 900px) {
  .hero {
    flex-direction: column-reverse;
    text-align: center;
    padding: 120px 20px 40px;
  }

  .description {
    max-width: 100%;
  }

  h1 {
    font-size: 3rem;
  }

  h2 {
    font-size: 1.4rem;
  }

  .hero-image img {
    width: 250px;
    height: 250px;
  }

  .buttons {
    justify-content: center;
  }
}
</style>

