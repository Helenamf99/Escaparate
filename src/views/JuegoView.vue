
<template>
  <main class="game">
    <AppHeader />

    <section class="introduction">
      <h2>¡Prepara tu creatividad, que empieza la aventura!</h2>

      <p>
        ¡Hola, futura escaparatista! Aquí no venimos solo a colocar
        cosas bonitas... ¡venimos a crear escaparates que dejen a
        todos con la boca abierta!
      </p>

      <p>
        En cada reto conocerás a un cliente con una idea diferente.
        Escucha bien lo que necesita, elige los objetos que mejor
        encajen y dale forma a un escaparate espectacular.
      </p>

      <p>
        ¿Preparada para demostrar tu talento?
        ¡Tu primer cliente está a punto de llegar!
      </p>

      <button class="btnstart" @click="continuar">
        ¡Vamos allá!
      </button>
    </section>
  </main>
</template>

<script setup>
import { useRouter } from 'vue-router'
import AppHeader from '../components/AppHeader.vue'

const router = useRouter()

function continuar() {
  router.push({ name: 'puzzle' })
}
</script>

<style scoped>
.game {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 25px;
  padding: 0 25px 50px;
}

.introduction {
  width: 100%;
  max-width: 750px;
  margin-top: 65px;
  padding: 50px 55px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 25px;
  background-color: var(--color-ivory);
  border: 2px solid var(--color-gold);
  border-radius: 5px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
}

.introduction h2 {
  font-size: 2.2rem;
  color: var(--color-bronze);
  font-weight: 500;
  letter-spacing: 1px;
}

.introduction p {
  font-size: 1.15rem;
  line-height: 1.8;
  color: var(--color-background);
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
}

.btnstart:hover {
  background-color: transparent;
  color: var(--color-gold);
}
</style>
