<template>
  <main class="game">
    <AppHeader />
    <div v-if="nieveActiva" class="nieve-pantalla">
      <span v-for="copo in 60" :key="copo" class="copo-pantalla" :style="{
        left: (copo * 37) % 100 + '%',
        animationDelay: (copo % 8) + 's',
        animationDuration: 5 + (copo % 5) + 's'
      }">❄</span>
    </div>
    <div v-if="pantallaNegra" class="pantalla-negra">
      <p>{{ mensajeDespedida }}</p>
    </div>

    <section class="game-container">
      <div class="client-request">
        <ClienteButique :estado="estadoCliente" :mensaje="mensajeCliente" @tocar-clienta="tocarClienta"
          :marchando="clientaMarchando" />
        <PeticionCliente />
      </div>

      <div class="work-area">
        <div class="showcase-panel">
          <ZonaEscaparate :key="reinicioEscaparate" @entregar-pedido="evaluarPedido"
            @decoracion-colocada="reaccionarAlColocar" @nieve-cambiada="nieveActiva = $event"
            :bloqueado="partidaTerminada" @decoracion-retirada="reaccionarAlRetirar" />
        </div>

        <div class="catalog-panel">
          <CatalogoDecoraciones :bloqueado="partidaTerminada" />
        </div>
      </div>
    </section>
  </main>
</template>


<script setup>

import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AppHeader from '../components/AppHeader.vue'
import ClienteButique from '../components/ClienteButique.vue'
import PeticionCliente from '../components/PeticionCliente.vue'
import ZonaEscaparate from '../components/ZonaEscaparate.vue'
import CatalogoDecoraciones from '../components/CatalogoDecoraciones.vue'

const elementosProhibidos = [
  'piñacolada',
  'summer',
  'tabla-surf',
  'maniqui-vacio',
  'cangrejo'
]
const router = useRouter()
const vecesEnfadada = ref(0)
const vecesLlorando = ref(0)
const ultimaOportunidad = ref(false)
const contadorCosquillas = ref(0)
const estadoCliente = ref('neutral')
const mensajeCliente = ref('Estoy esperando a ver tu propuesta.')
const partidaTerminada = ref(false)
const clientaMarchando = ref(false)
const pantallaNegra = ref(false)
const reinicioEscaparate = ref(0)
const nieveActiva = ref(false)
const mensajeDespedida = ref('')

let temporizadorReaccion = null

function finalizarPartida(resultado) {
  clearTimeout(temporizadorReaccion)
  partidaTerminada.value = true

  router.push({
    name: 'resultado',
    query: { resultado }
  })
}

function mostrarEstadoNeutral() {
  if (partidaTerminada.value) return

  if (vecesEnfadada.value > 0) {
    estadoCliente.value = 'enfadada'
    mensajeCliente.value =
      'Todavía quedan decoraciones que no encajan con mi tienda. ¡Quítalas!'
  } else {
    estadoCliente.value = 'neutral'
    mensajeCliente.value = 'Estoy esperando a ver tu propuesta.'
  }
}

function programarFinReaccion(duracion = 2000) {
  clearTimeout(temporizadorReaccion)
  temporizadorReaccion = setTimeout(() => {
    mostrarEstadoNeutral()
  }, duracion)
}

function tocarClienta() {
  if (partidaTerminada.value) return

  contadorCosquillas.value++

  if (contadorCosquillas.value === 5) {
    estadoCliente.value = 'enfadada'
    mensajeCliente.value =
      '¡Deja de hacerme cosquillas! ¡No me gusta nada!'
  }

  if (contadorCosquillas.value === 10) {
    estadoCliente.value = 'contenta'
    mensajeCliente.value =
      '¡Jajajaja! ¡Esto no es serio! Estamos trabajando.'
  }

  if (contadorCosquillas.value === 15) {
    clearTimeout(temporizadorReaccion)

    estadoCliente.value = 'desesperada'

    const despedida =
      '¡A ver si así se te van las ganas de ir haciendo cosquillas a la gente!'

    mensajeCliente.value = despedida

    clientaMarchando.value = true
    partidaTerminada.value = true

    setTimeout(() => {
      mensajeDespedida.value = despedida

      pantallaNegra.value = true
    }, 3000)

    setTimeout(() => {
      pantallaNegra.value = false
      reinicioEscaparate.value++
      reinicioEscaparate.value++
      contadorCosquillas.value = 0
      vecesEnfadada.value = 0
      vecesLlorando.value = 0
      ultimaOportunidad.value = false
      clientaMarchando.value = false
      partidaTerminada.value = false
      estadoCliente.value = 'neutral'
      mensajeCliente.value =
        '¡A ver si así se te van las ganas de ir haciendo cosquillas a la gente!'
    }, 7000)
  }
}
function reaccionarAlColocar(decoracion) {
  if (partidaTerminada.value) return

  if (!elementosProhibidos.includes(decoracion.imagen)) return

  vecesEnfadada.value++

  clearTimeout(temporizadorReaccion)

  estadoCliente.value = 'enfadada'

  if (ultimaOportunidad.value) {
    estadoCliente.value = 'desesperada'
    mensajeCliente.value =
      '¡Te he dado una última oportunidad y has vuelto a hacerlo! ¡Me marcho!'

    partidaTerminada.value = true

    setTimeout(() => {
      finalizarPartida('derrota')
    }, 2000)

    return
  }

  if (vecesEnfadada.value === 1) {
    mensajeCliente.value =
      '¿Pero qué haces? ¡Eso no pega nada con mi escaparate!'
  } else if (vecesEnfadada.value === 2) {
    mensajeCliente.value =
      '¡Debes estar de broma! ¿Es que no has entendido lo que te he pedido?'
  } else {
    ultimaOportunidad.value = true
    mensajeCliente.value =
      '¡Esta es tu última oportunidad! ¡Quita esa decoración si quieres que sigamos!'
  }
}

function reaccionarAlRetirar(decoracion) {
  if (!elementosProhibidos.includes(decoracion.imagen)) return
  if (vecesEnfadada.value > 0) {
    vecesEnfadada.value--
  }
  if (vecesEnfadada.value < 3) {
    ultimaOportunidad.value = false
  }

  clearTimeout(temporizadorReaccion)

  if (vecesEnfadada.value === 0) {
    estadoCliente.value = 'neutral'
    mensajeCliente.value =
      'Estoy esperando a ver tu propuesta.'
  } else {
    estadoCliente.value = 'enfadada'
    mensajeCliente.value =
      'Sigo enfadada. Todavía quedan decoraciones que no encajan.'
  }
}

function evaluarPedido(decoraciones) {
  if (partidaTerminada.value) return

  clearTimeout(temporizadorReaccion)

  const imagenes = decoraciones.map(decoracion => decoracion.imagen)
  const tieneLucesNavidad = imagenes.includes('luces-navidad')
  const tieneLazo = imagenes.includes('lazo-rojo')
  const tieneBotas = imagenes.includes('botas')
  const tieneZapatos = imagenes.includes('zapatos')
  const tieneExtraLuz = imagenes.includes('extra-luz')

  const faltanElementos =
    !tieneLucesNavidad ||
    !tieneLazo ||
    (!tieneBotas && !tieneZapatos)

  const cantidadProhibidas = imagenes.filter(imagen =>
    elementosProhibidos.includes(imagen)
  ).length

  if (cantidadProhibidas > 0) {
    vecesEnfadada.value++
  }

  if (vecesEnfadada.value >= 3) {
    estadoCliente.value = 'desesperada'
    mensajeCliente.value =
      '¡Estoy harta! ¡No has entendido lo que te he pedido! ¡Me marcho!'
    partidaTerminada.value = true

    setTimeout(() => {
      finalizarPartida('derrota')
    }, 2000)

    return
  }
  ultimaOportunidad.value = false

  if (vecesEnfadada.value > 0) {
    estadoCliente.value = 'enfadada'
    mensajeCliente.value =
      '¡Todavía hay decoraciones que no tienen nada que ver con mi tienda!'

    return
  }
  if (faltanElementos) {
    vecesLlorando.value++

    if (vecesLlorando.value >= 5) {
      estadoCliente.value = 'desesperada'
      mensajeCliente.value =
        '¡Ya no puedo más! ¡No has conseguido completar mis encargos! ¡Me marcho!'
      partidaTerminada.value = true

      setTimeout(() => {
        finalizarPartida('derrota')
      }, 2000)

      return
    }

    estadoCliente.value = 'llorando'

    if (vecesLlorando.value === 1) {
      mensajeCliente.value =
        '¡Oh, no! Faltan elementos importantes de mi encargo.'
    } else if (vecesLlorando.value === 2) {
      mensajeCliente.value =
        '¡Otra vez faltan cosas! Te he explicado lo que necesito...'
    } else {
      mensajeCliente.value =
        '¡No puede ser! Cada vez estoy más decepcionada con el resultado.'
    }

    programarFinReaccion()
    return
  }
  if (tieneZapatos && !tieneBotas) {
    estadoCliente.value = 'pensativa'
    mensajeCliente.value =
      'Mmm... Me gustaba más la idea de unas botas. ¡Con este frío los zapatos no abrigan tanto! Pero bueno, tampoco están mal.'

    partidaTerminada.value = true

    setTimeout(() => {
      finalizarPartida('victoria')
    }, 2000)

    return
  }

  if (tieneExtraLuz) {
    estadoCliente.value = 'super-contenta'
    mensajeCliente.value =
      '¡Me encanta! ¡Con tanta luz mi escaparate destaca muchísimo!'

    partidaTerminada.value = true

    setTimeout(() => {
      finalizarPartida('victoria')
    }, 2000)

    return
  }

  estadoCliente.value = 'contenta'
  mensajeCliente.value =
    '¡Me encanta! Has conseguido justo el escaparate que quería.'

  partidaTerminada.value = true

  setTimeout(() => {
    finalizarPartida('victoria')
  }, 2000)
}

</script>

<style scoped>
.game {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.game-container {
  width: 96%;
  max-width: 1700px;
  margin: 15px auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.client-request {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 25px;
  width: 100%;
}

.work-area {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  gap: 25px;
  align-items: center;
}

.showcase-panel {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.showcase-panel h2 {
  color: var(--color-gold);
  font-size: 1.8rem;
  font-weight: 500;
}

.catalog-panel {
  width: 100%;
}

.pantalla-negra {
  position: fixed;
  inset: 0;
  background-color: #000;
  z-index: 9999;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30px;
}

.pantalla-negra p {
  color: var(--color-ivory);
  font-size: 1.5rem;
  text-align: center;
  line-height: 1.6;
  max-width: 650px;
}

.nieve-pantalla {
  position: fixed;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 100;
}

.copo-pantalla {
  position: absolute;
  top: -25px;
  color: white;
  font-size: 20px;
  opacity: 0.8;
  animation: nevarPantalla linear infinite;
}

@keyframes nevarPantalla {
  0% {
    transform: translateY(-25px) rotate(0deg);
  }

  100% {
    transform: translateY(110vh) rotate(360deg);
  }
}

@media (max-width: 800px) {
  .work-area {
    grid-template-columns: 1fr;
  }

  .client-request {
    flex-direction: column;
  }
}
</style>
