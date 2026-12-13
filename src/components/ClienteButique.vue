<template>
  <section class="cliente" :class="{ 'clienta-marchando': marchando }">
    <div class="cliente-image" @click="$emit('tocar-clienta')">
      <img :src="imagenCliente" alt="Clienta de la boutique" />
    </div>

    <h2>Tu clienta</h2>
    <p>{{ mensaje }}</p>
  </section>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  estado: {
    type: String,
    default: 'neutral'
  },
  mensaje: {
    type: String,
    default: 'Estoy esperando a ver tu propuesta.'
  },
  marchando: {
    type: Boolean,
    default: false
  }
})

defineEmits(['tocar-clienta'])

const imagenCliente = computed(() => {
  const imagenes = {
    neutral: 'cliente-neutral.png',
    contenta: 'cliente-contenta.png',
    'super-contenta': 'cliente-contenta.png',
    enfadada: 'cliente-enfadada.png',
    llorando: 'cliente-llorando.png',
    pensativa: 'cliente-pensativa.png',
    desesperada: 'cliente-desesperada.png'
  }

  return `/assets/img/clientes/${imagenes[props.estado] || imagenes.neutral}`
})
</script>

<style scoped>
.cliente {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 5px;
  background: transparent;
  text-align: center;
}

.cliente-image {
  width: 150px;
  height: 170px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.cliente-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.cliente h2 {
  color: var(--color-gold);
  font-size: 1.2rem;
}

.cliente p {
  color: var(--color-ivory);
  max-width: 350px;
  line-height: 1.5;
}

.clienta-marchando {
  animation: salirClienta 3s ease-in forwards;
}

@keyframes salirClienta {
  to {
    transform: translateX(120vw);
    opacity: 0;
  }
}
</style>