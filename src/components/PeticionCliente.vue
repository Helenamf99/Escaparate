<template>
  <section class="peticion">
    <h2>El encargo del cliente</h2>

    <p>
      ¡Hola! Quiero renovar el escaparate de mi tienda para Navidad.
      Me gustaría que tuviera una iluminación especial que hiciera destacar todos los productos y que transmitiera un
      ambiente cálido y acogedor. También quiero que incluyas algún tipo de calzado adecuado para los días de frío.
      ¡Confío en tu creatividad para sorprenderme con el resultado!
    </p>
  </section>
</template>

<style scoped>
.peticion {
  position: relative;
  flex: 1;
  max-width: 750px;
  padding: 25px 30px;
  background-color: var(--color-ivory);
  border: 2px solid var(--color-gold);
  border-radius: 20px;
  color: var(--color-background);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.peticion::before {
  content: "";
  position: absolute;
  left: -17px;
  top: 50%;
  transform: translateY(-50%);
  border-top: 12px solid transparent;
  border-bottom: 12px solid transparent;
  border-right: 17px solid var(--color-gold);
}

.peticion h2 {
  margin-bottom: 15px;
  color: var(--color-bronze);
  font-size: 1.4rem;
}

.descripcion {
  line-height: 1.6;
  margin-bottom: 20px;
}

.requisitos h3 {
  margin-bottom: 10px;
  color: var(--color-bronze);
}

.requisitos ul {
  padding-left: 20px;
  line-height: 1.8;
}

.mensaje {
  margin-top: 20px;
  font-style: italic;
}
</style>
