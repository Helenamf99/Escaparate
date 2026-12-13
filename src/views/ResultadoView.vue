<template>
  <main class="resultado">
    <section class="resultado-contenido">
      <h1>{{ victoria ? '¡HAS GANADO!' : '¡HAS PERDIDO!' }}</h1>

      <p class="mensaje">
        {{ victoria
          ? '¡Enhorabuena! Has conseguido crear el escaparate que quería la clienta.'
          : 'No has conseguido completar el encargo. La clienta ha perdido la paciencia y se ha marchado.'
        }}
      </p>

      <p class="animo">
        {{ victoria
          ? '¡Has demostrado tener mucho talento para decorar escaparates!'
          : '¡No te rindas! Siempre puedes volver a intentarlo.'
        }}
      </p>

      <div class="acciones">
        <button class="boton-reintentar" @click="volverAIntentarlo">
          Volver a intentarlo
        </button>

        <button class="boton-abandonar" @click="abandonar">
          Abandonar
        </button>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const victoria = computed(() => route.query.resultado === 'victoria')

function volverAIntentarlo() {
  router.push('/cliente')
}

function abandonar() {
  router.push('/')
}
</script>

<style scoped>
.resultado {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30px;
  background-color: var(--color-background);
}

.resultado-contenido {
  width: 100%;
  max-width: 650px;
  padding: 50px 35px;
  text-align: center;
  border: 2px solid var(--color-gold);
  border-radius: 15px;
  background-color: #352b25;
}

.resultado h1 {
  color: var(--color-gold);
  font-size: 3rem;
  margin-bottom: 25px;
}

.mensaje {
  color: var(--color-ivory);
  font-size: 1.2rem;
  line-height: 1.6;
}

.animo {
  color: var(--color-gold);
  margin-top: 20px;
  font-size: 1.1rem;
}

.acciones {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-top: 35px;
}

.acciones button {
  padding: 15px;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
}

.boton-reintentar {
  background-color: var(--color-gold);
  color: var(--color-background);
  border: none;
}

.boton-abandonar {
  background-color: transparent;
  color: var(--color-ivory);
  border: 1px solid var(--color-gold);
}

.acciones button:hover {
  opacity: 0.85;
}
</style>
