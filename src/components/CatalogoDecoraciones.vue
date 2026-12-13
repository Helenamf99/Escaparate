<template>
  <section class="catalogo">
    <h2>Decoraciones</h2>
    <p class="descripcion">Elige los elementos para tu escaparate</p>

    <div class="lista-decoraciones">
      <div v-for="decoracion in decoracionesPagina" :key="decoracion.id" class="decoracion"
        :draggable="!props.bloqueado" @dragstart="iniciarArrastre($event, decoracion)">
        <img :src="`/assets/img/decoraciones/${decoracion.imagen}.png`" :alt="decoracion.nombre" />
        <span class="nombre">{{ decoracion.nombre }}</span>
      </div>
    </div>

    <div class="paginacion">
      <button @click="paginaActual--" :disabled="paginaActual === 1">
        Anterior
      </button>

      <span>{{ paginaActual }} / {{ totalPaginas }}</span>

      <button @click="paginaActual++" :disabled="paginaActual === totalPaginas">
        Siguiente
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  bloqueado: {
    type: Boolean,
    default: false
  }
})

const decoraciones = [
  { id: 1, nombre: 'Árbol de Navidad', imagen: 'arbol-navidad' },
  { id: 2, nombre: 'Bolsos', imagen: 'bolsos' },
  { id: 3, nombre: 'Botas', imagen: 'botas' },
  { id: 4, nombre: 'Cangrejo', imagen: 'cangrejo' },
  { id: 5, nombre: 'Extra Luz', imagen: 'extra-luz' },
  { id: 6, nombre: 'Maniquí vacío', imagen: 'maniqui-vacio' },
  { id: 7, nombre: 'Maniquí vestido', imagen: 'maniqui-vestido' },
  { id: 8, nombre: 'Piña colada', imagen: 'piñacolada' },
  { id: 9, nombre: 'Summer', imagen: 'summer' },
  { id: 10, nombre: 'Tabla de surf', imagen: 'tabla-surf' },
  { id: 11, nombre: 'Lazo rojo', imagen: 'lazo-rojo' },
  { id: 12, nombre: 'Luces', imagen: 'luces' },
  { id: 13, nombre: 'Luces de Navidad', imagen: 'luces-navidad' },
  { id: 14, nombre: 'Zapatos', imagen: 'zapatos' }
]

const paginaActual = ref(1)
const elementosPorPagina = 6

const totalPaginas = computed(() =>
  Math.ceil(decoraciones.length / elementosPorPagina)
)

const decoracionesPagina = computed(() => {
  const inicio = (paginaActual.value - 1) * elementosPorPagina

  return decoraciones.slice(
    inicio,
    inicio + elementosPorPagina
  )
})

function iniciarArrastre(event, decoracion) {
  if (props.bloqueado) {
    event.preventDefault()
    return
  }

  event.dataTransfer.setData(
    'application/json',
    JSON.stringify(decoracion)
  )
}
</script>

<style scoped>
.catalogo {
  padding: 15px;
  background-color: var(--color-ivory);
  border: 1px solid var(--color-gold);
  border-radius: 5px;
  color: var(--color-background);
}

.catalogo h2 {
  color: var(--color-bronze);
  font-size: 1.3rem;
  margin-bottom: 8px;
}

.descripcion {
  font-size: 0.85rem;
  margin-bottom: 15px;
}

.lista-decoraciones {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.decoracion {
  min-height: 105px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  padding: 8px;
  background-color: #F8F3E9;
  border: 1px solid var(--color-gold);
  border-radius: 4px;
  cursor: grab;
}

.decoracion img {
  width: 65px;
  height: 65px;
  object-fit: contain;
}

.nombre {
  font-size: 0.8rem;
  text-align: center;
}

.paginacion {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-top: 15px;
  font-size: 0.85rem;
}

.paginacion button {
  padding: 7px 10px;
  background-color: var(--color-bronze);
  color: var(--color-ivory);
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.paginacion button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.decoracion:active {
  cursor: grabbing;
}
</style>
