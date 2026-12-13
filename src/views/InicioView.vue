<template>
  <main class="home">
    <AppHeader />

    <h2>Bienvenida al mundo del diseño</h2>
    <p>Diseñar un escaparate nunca ha sido tan sencillo</p>
    <RouterLink :to="{ name: 'juego' }" class="btnstart"> Empezar </RouterLink>
    <img src="/assets/img/EscaparateHome.png" alt="Escaparate de decorado" class="welcome-image" />
  </main>
</template>

<script setup>
import AppHeader from '../components/AppHeader.vue'
</script>

<style scoped>
.home {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  gap: 20px;
  text-align: center;
  padding: 0;
}

.home h2 {
  font-size: 2.5rem;
  color: var(--color-gold);
  font-weight: 500;
  letter-spacing: 1px;
  margin-top: 10px;
}

.home p {
  font-size: 1.2rem;
  color: var(--color-ivory);
}

.btnstart {
  padding: 10px 25px;
  border: 1px solid var(--color-gold);
  background-color: var(--color-gold);
  color: var(--color-background);
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  display: inline-block;
}

.btnstart:hover {
  background-color: transparent;
  color: var(--color-gold);
}

.welcome-image {
  width: 1000px;
  max-width: 90%;
  height: auto;
  border-radius: 4px;
}
</style>
