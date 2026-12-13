<template>
    <main class="puzzle">
        <AppHeader />

        <section class="contenido">
            <h2>La Boutique</h2>
            <p class="introduccion">
                Antes de confiarte mi escaparate, quiero comprobar que tienes buen ojo para los detalles.
                He preparado un pequeño puzle. Si consigues resolverlo te revelaré el nombre de mi Boutique. Deberías
                saber que para decorar el escaparate tener en cuenta esto me hará feliz.
            </p>

            <div class="tablero">
                <section class="zona-piezas">
                    <h3>Piezas desordenadas</h3>

                    <div class="piezas">
                        <div v-for="pieza in piezasDisponibles" :key="pieza.id" class="pieza"
                            :style="estiloPieza(pieza)" draggable="true" @dragstart="iniciarArrastre($event, pieza)">
                        </div>
                    </div>
                </section>

                <section class="zona-puzle">
                    <h3>Completa el puzle</h3>

                    <div class="huecos">
                        <div v-for="hueco in huecos" :key="hueco.posicion" class="hueco" :class="{
                            incorrecto: mostrarErrores && hueco.piezaId !== hueco.posicion + 1,
                            correcto: completado
                        }" @dragover.prevent @drop.prevent="soltarPieza($event, hueco)">
                            <div v-if="obtenerPieza(hueco.piezaId)" class="pieza"
                                :style="estiloPieza(obtenerPieza(hueco.piezaId))" draggable="true"
                                @dragstart="iniciarArrastre($event, obtenerPieza(hueco.piezaId))"></div>
                        </div>
                    </div>
                </section>
            </div>

            <div class="acciones">
                <button @click="limpiarPuzle">Limpiar</button>
                <button @click="confirmarPuzle">Confirmar</button>
            </div>

            <p v-if="mostrarErrores && !completado" class="mensaje-error">
                ¡Algo no está bien! Revisa las piezas marcadas en rojo.
            </p>

            <div v-if="completado" class="modal-fondo">
                <div class="ventana-final">
                    <img src="/assets/img/clientes/cliente-contenta.png" alt="Clienta contenta"
                        class="imagen-clienta" />

                    <h3>¡Lo has descubierto!</h3>
                    <p class="nombre-boutique">Lazos de Ensueño</p>

                    <p>No esperaba menos de ti. Creo que puedo dejar en tus manos el futuro de Lazos de Ensueño.¡Tengo
                        muchas ganas de ver lo que eres capaz de hacer!
                    </p>

                    <RouterLink :to="{ name: 'cliente' }" class="boton-continuar">
                        Aceptar encargo
                    </RouterLink>
                </div>
            </div>
        </section>
    </main>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Howl } from 'howler'
import AppHeader from '../components/AppHeader.vue'

const sonidoError = new Howl({
    src: ['/assets/audio/error.mp3'],
    volume: 0.7
})

const piezas = [
    { id: 4, posicion: 3 },
    { id: 1, posicion: 0 },
    { id: 6, posicion: 5 },
    { id: 2, posicion: 1 },
    { id: 5, posicion: 4 },
    { id: 3, posicion: 2 }
]

const huecos = ref([
    { posicion: 0, piezaId: null },
    { posicion: 1, piezaId: null },
    { posicion: 2, piezaId: null },
    { posicion: 3, piezaId: null },
    { posicion: 4, piezaId: null },
    { posicion: 5, piezaId: null }
])

const piezaArrastrada = ref(null)
const mostrarErrores = ref(false)
const completado = ref(false)

const piezasDisponibles = computed(() => {
    const piezasColocadas = huecos.value
        .map(hueco => hueco.piezaId)
        .filter(id => id !== null)

    return piezas.filter(pieza => !piezasColocadas.includes(pieza.id))
})

function estiloPieza(pieza) {
    const columna = pieza.posicion % 3
    const fila = Math.floor(pieza.posicion / 3)

    return {
        backgroundImage: "url('/assets/img/decoraciones/lazo-rojo.png')",
        backgroundSize: '300% 200%',
        backgroundPosition: `${columna * 50}% ${fila * 100}%`
    }
}

function obtenerPieza(id) {
    return piezas.find(pieza => pieza.id === id)
}

function iniciarArrastre(event, pieza) {
    piezaArrastrada.value = pieza
    event.dataTransfer.setData('text/plain', pieza.id.toString())
    event.dataTransfer.effectAllowed = 'move'
}

function soltarPieza(event, huecoDestino) {
    const id = Number(event.dataTransfer.getData('text/plain'))
    const pieza = piezas.find(item => item.id === id)

    if (!pieza || completado.value) return

    // Quitamos la pieza de su hueco anterior, si ya estaba colocada.
    const huecoAnterior = huecos.value.find(item => item.piezaId === id)

    if (huecoAnterior) {
        huecoAnterior.piezaId = null
    }

    huecoDestino.piezaId = id

    mostrarErrores.value = false
    piezaArrastrada.value = null
}

function limpiarPuzle() {
    huecos.value.forEach(hueco => {
        hueco.piezaId = null
    })

    mostrarErrores.value = false
    completado.value = false
}

function confirmarPuzle() {
    const todosCorrectos = huecos.value.every(
        hueco => hueco.piezaId === hueco.posicion + 1
    )

    if (todosCorrectos) {
        completado.value = true
        mostrarErrores.value = false
    } else {
        sonidoError.play()
        mostrarErrores.value = true
    }
}
</script>

<style scoped>
.puzzle {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.contenido {
    width: 90%;
    max-width: 1100px;
    margin: 35px auto;
    text-align: center;
}

.contenido h2 {
    color: var(--color-gold);
    font-size: 2rem;
    font-weight: 500;
    margin-bottom: 12px;
}

.introduccion {
    color: var(--color-ivory);
    line-height: 1.6;
    margin-bottom: 30px;
}

.tablero {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 35px;
    align-items: start;
}

.zona-piezas,
.zona-puzle {
    padding: 20px;
    background-color: var(--color-ivory);
    border: 1px solid var(--color-gold);
    border-radius: 8px;
}

.tablero h3 {
    color: var(--color-bronze);
    margin-bottom: 18px;
}

.piezas,
.huecos {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
}

.pieza,
.hueco {
    width: 100%;
    aspect-ratio: 1;
    border-radius: 4px;
}

.pieza {
    background-repeat: no-repeat;
    cursor: grab;
}

.pieza:active {
    cursor: grabbing;
}

.hueco {
    border: 2px dashed var(--color-bronze);
    background-color: #F8F3E9;
    overflow: hidden;
}

.hueco .pieza {
    width: 100%;
    height: 100%;
}

.hueco.incorrecto {
    border: 3px solid #C0392B;
    background-color: #F8D7DA;
}

.hueco.correcto {
    border: 2px solid #39834A;
}

.acciones {
    display: flex;
    justify-content: center;
    gap: 15px;
    margin-top: 25px;
}

.acciones button,
.boton-continuar {
    padding: 11px 25px;
    border: 1px solid var(--color-gold);
    border-radius: 4px;
    background-color: var(--color-gold);
    color: var(--color-background);
    font-weight: 600;
    cursor: pointer;
    text-decoration: none;
}

.acciones button:hover,
.boton-continuar:hover {
    background-color: transparent;
    color: var(--color-gold);
}

.mensaje-error {
    color: #E88C83;
    margin-top: 18px;
}

.modal-fondo {
    position: fixed;
    inset: 0;
    z-index: 100;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
    background-color: rgba(0, 0, 0, 0.75);
}

.ventana-final {
    width: 100%;
    max-width: 550px;
    padding: 30px;
    background-color: var(--color-ivory);
    border: 2px solid var(--color-gold);
    border-radius: 12px;
    color: var(--color-background);
    text-align: center;
    box-shadow: 0 10px 35px rgba(0, 0, 0, 0.4);
}

.imagen-clienta {
    width: 150px;
    height: 170px;
    object-fit: contain;
    margin-bottom: 15px;
}

.ventana-final h3 {
    color: var(--color-bronze);
    font-size: 1.4rem;
    margin-bottom: 15px;
}

.ventana-final p {
    line-height: 1.7;
    margin-bottom: 20px;
}

.boton-continuar {
    display: inline-block;
    margin-top: 5px;
    padding: 11px 25px;
    border: 1px solid var(--color-gold);
    border-radius: 4px;
    background-color: var(--color-gold);
    color: var(--color-background);
    font-weight: 600;
    text-decoration: none;
}

.boton-continuar:hover {
    background-color: transparent;
    color: var(--color-bronze);
}

.boton-continuar {
    display: inline-block;
    margin-top: 20px;
}

.titulo-descubrimiento {
    margin-bottom: 18px;
}

.titulo-descubrimiento h3 {
    color: var(--color-bronze);
    font-size: 1.3rem;
    font-weight: 500;
    margin-bottom: 12px;
}

.nombre-boutique {
    color: var(--color-gold);
    font-family: Georgia, serif;
    font-size: 2rem;
    font-weight: bold;
    letter-spacing: 1px;
    margin-bottom: 4px;
}

@media (max-width: 700px) {
    .tablero {
        grid-template-columns: 1fr;
    }
}
</style>
