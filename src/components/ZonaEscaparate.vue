<template>
  <section class="escaparate" @dragover.prevent @drop.prevent="soltarDecoracion">
    <div v-if="decoracionesColocadas.length === 0" class="escaparate-interior">
      <p>Tu escaparate está vacío</p>
      <span>Arrastra aquí los elementos para decorar</span>
    </div>

    <img v-for="decoracion in decoracionesColocadas" :key="decoracion.idColocada"
      :src="`/assets/img/decoraciones/${decoracion.imagen}.png`" :alt="decoracion.nombre" :class="[
        'decoracion-colocada',
        decoracion.imagen === 'arbol-navidad' ? 'arbol-grande' : ''
      ]" :style="{
        left: decoracion.left + '%',
        top: decoracion.top + '%'
      }" :draggable="!props.bloqueado" @dragstart="iniciarMovimiento($event, decoracion)"
      @dragend="finalizarMovimiento($event, decoracion)" />
    <div class="acciones-escaparate">
      <button class="boton-limpiar" @click="limpiarEscaparate"
        :disabled="decoracionesColocadas.length === 0 || props.bloqueado"> Limpiar
      </button>

      <button class="boton-entregar" @click="entregarPedido"
        :disabled="decoracionesColocadas.length === 0 || props.bloqueado"> Confirmar pedido
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref, onUnmounted } from 'vue'
import { Howl } from 'howler'

const sonidoArbol = new Howl({
  src: ['/assets/audio/DeckTheHalls.mp3'],
  loop: false,
  volume: 0.7
})

onUnmounted(() => {
  sonidoArbol.stop()
})

const emit = defineEmits([
  'entregar-pedido',
  'decoracion-colocada',
  'decoracion-retirada',
  'nieve-cambiada'
])

const props = defineProps({
  bloqueado: {
    type: Boolean,
    default: false
  }
})
const decoracionesColocadas = ref([])
let siguienteId = 1

function soltarDecoracion(event) {
  if (props.bloqueado) return

  const escaparate = event.currentTarget
  const rectangulo = escaparate.getBoundingClientRect()
  const x = event.clientX - rectangulo.left
  const y = event.clientY - rectangulo.top
  const posicionX = (x / rectangulo.width) * 100
  const posicionY = (y / rectangulo.height) * 100
  const idMovimiento = event.dataTransfer.getData('id-decoracion')

  if (idMovimiento) {
    const decoracion = decoracionesColocadas.value.find(
      item => item.idColocada === Number(idMovimiento)
    )

    if (decoracion) {
      decoracion.left = posicionX
      decoracion.top = posicionY
    }

    return
  }
  const datos = event.dataTransfer.getData('application/json')

  if (!datos) return

  try {
    const decoracion = JSON.parse(datos)

    if (!decoracion.id || !decoracion.imagen) return
    decoracionesColocadas.value.push({
      ...decoracion,
      idColocada: siguienteId++,
      left: posicionX,
      top: posicionY
    })

    emit('decoracion-colocada', decoracion)
    emit(
      'nieve-cambiada',
      decoracionesColocadas.value.some(
        item => item.imagen === 'luces-navidad'
      )
    )
    if (decoracion.imagen === 'arbol-navidad') {
      sonidoArbol.play()
    }
  } catch (error) {
    console.error('No se ha podido colocar la decoración:', error)
  }
}

function iniciarMovimiento(event, decoracion) {
  event.dataTransfer.setData(
    'id-decoracion',
    decoracion.idColocada.toString()
  )

  event.dataTransfer.effectAllowed = 'move'
}

function finalizarMovimiento(event, decoracion) {
  if (props.bloqueado) return

  const escaparate = event.currentTarget.parentElement
  const rectangulo = escaparate.getBoundingClientRect()

  const fueraDelEscaparate =
    event.clientX < rectangulo.left ||
    event.clientX > rectangulo.right ||
    event.clientY < rectangulo.top ||
    event.clientY > rectangulo.bottom

  if (!fueraDelEscaparate) return
  decoracionesColocadas.value = decoracionesColocadas.value.filter(
    item => item.idColocada !== decoracion.idColocada
  )

  emit('decoracion-retirada', decoracion)
  emit(
    'nieve-cambiada',
    decoracionesColocadas.value.some(
      item => item.imagen === 'luces-navidad'
    )
  )
}

function limpiarEscaparate() {
  sonidoArbol.stop()
  const decoracionesRetiradas = [...decoracionesColocadas.value]
  decoracionesColocadas.value = []
  decoracionesRetiradas.forEach(decoracion => {
    emit('decoracion-retirada', decoracion)
  })

  emit('nieve-cambiada', false)
}

function entregarPedido() {
  emit('entregar-pedido', [...decoracionesColocadas.value])
}
</script>

<style scoped>
.escaparate {
  width: 100%;
  max-width: 950px;
  aspect-ratio: 1648 / 912;
  position: relative;
  margin: 0 auto;
  background-color: #E9DFCE;
  background-image: url('/public/assets/img/EscaparateVacio.png');
  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;
  border: 8px solid var(--color-gold);
  border-radius: 4px;
  box-shadow: 0 0 20px rgba(198, 164, 106, 0.15);
  overflow: hidden;
}

.escaparate-interior {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 12px;
  border: 2px dashed var(--color-bronze);
  color: var(--color-bronze);
  pointer-events: none;
}

.decoracion-colocada {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 120px;
  height: 120px;
  object-fit: contain;
  z-index: 2;
  cursor: grab;
}

.decoracion-colocada:active {
  cursor: grabbing;
}

.arbol-grande {
  width: 190px;
  height: 190px;
}

.acciones-escaparate {
  position: absolute;
  bottom: 15px;
  right: 15px;
  z-index: 5;
  display: flex;
  gap: 10px;
}

.boton-limpiar,
.boton-entregar {
  padding: 12px 20px;
  border: 1px solid var(--color-gold);
  border-radius: 5px;
  cursor: pointer;
}

.boton-limpiar {
  background-color: var(--color-ivory);
  color: var(--color-background);
}

.boton-entregar {
  background-color: var(--color-bronze);
  color: var(--color-ivory);
}

.boton-limpiar:disabled,
.boton-entregar:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.nieve {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 4;
}

.copo {
  position: absolute;
  top: -20px;
  color: white;
  font-size: 18px;
  opacity: 0.8;
  animation: caerNieve linear infinite;
}

@keyframes caerNieve {
  0% {
    transform: translateY(-20px) rotate(0deg);
  }

  100% {
    transform: translateY(100vh) rotate(360deg);
  }
}
</style>