# Lazos de Ensueño — Juego de diseño de escaparates

## Descripción

**Lazos de Ensueño** es un juego interactivo desarrollado con Vue 3 en el que el jugador debe demostrar su creatividad y habilidad para diseñar escaparates.

La aventura comienza con una pequeña introducción y un puzle que permite descubrir el nombre de la boutique. Una vez resuelto, la clienta presenta un encargo navideño y el jugador debe decorar el escaparate siguiendo sus indicaciones.

Las decisiones del jugador influyen directamente en las reacciones de la clienta y en el resultado final de la partida.

## Objetivo del juego

El objetivo es completar el encargo de la clienta y conseguir que quede satisfecha con el escaparate diseñado.

Para conseguirlo, hay que:

- Resolver correctamente el puzle inicial.
- Descubrir el nombre de la boutique.
- Interpretar las indicaciones de la clienta.
- Arrastrar y colocar las decoraciones en el escaparate.
- Evitar los elementos que no encajan con la temática de la tienda.
- Conseguir que la clienta acepte el resultado final.

## Funcionamiento del juego

### 1. Pantalla de inicio

Presenta el juego y permite comenzar la aventura.

### 2. Introducción

La clienta explica que necesita comprobar las habilidades del jugador antes de confiarle el diseño de su escaparate.

### 3. Puzle inicial

El jugador debe completar una imagen dividida en seis piezas.

- Las piezas se colocan mediante **Drag and Drop**.
- El botón «Limpiar» permite retirar todas las piezas.
- El botón «Confirmar» comprueba si están correctamente colocadas.
- Las posiciones incorrectas se marcan en rojo.
- Al resolver el puzle, se descubre el nombre de la boutique: **Lazos de Ensueño**.

Al completar esta prueba, se desbloquea el encargo de la clienta.

### 4. Encargo y diseño del escaparate

La clienta presenta su petición y el jugador dispone de un catálogo de decoraciones para diseñar el escaparate.

Los elementos se colocan mediante Drag and Drop.

La clienta reacciona a las decisiones del jugador mostrando diferentes expresiones y mensajes.

### 5. Reglas de las decoraciones

Para completar correctamente el encargo, hay que incluir:

- **Luces de Navidad:** necesarias para conseguir la ambientación solicitada.
- **Lazo rojo:** elemento relacionado con la identidad de la boutique.
- **Botas o zapatos:** alguna de estas opciones debe aparecer en el escaparate. Las botas son la opción preferida.

También existen decoraciones que no encajan con la tienda y provocan el enfado de la clienta.

Entre ellas están:
- Piña colada.
- Elementos de verano.
- Tabla de surf.
- Maniquí vacío.
- Cangrejo.

La clienta puede enfadarse al colocar estos elementos. Retirarlos reduce el contador de enfado.

### 6. Reacciones de la clienta

La clienta dispone de diferentes estados emocionales:

- Neutral.
- Content​a.
- Muy contenta.
- Pensativa.
- Enfadada.
- Llorando.
- Desesperada.

Sus reacciones dependen de las decoraciones colocadas, de los elementos que falten y de las decisiones del jugador.

También es posible interactuar con la clienta mediante cosquillas. Si se insiste demasiado, se produce una pequeña escena cómica y la partida se reinicia.

### 7. Victoria y derrota

**Victoria:**

Se consigue cuando el escaparate cumple los requisitos del encargo y no contiene decoraciones prohibidas.

La clienta muestra su satisfacción y aparece la pantalla de victoria.

**Derrota:**

La partida puede terminar si:
- Se insiste en colocar decoraciones prohibidas después de recibir la última oportunidad.
- Se alcanza el límite de enfados al confirmar el pedido.
- Se confirma cinco veces un encargo incompleto.

Al finalizar, aparece la pantalla de derrota.

Desde la pantalla de resultados se puede volver a jugar o regresar al inicio.

### 8. Secretos y sorpresas

El juego incluye algunos detalles especiales que no forman parte del objetivo principal, pero que hacen que la experiencia sea más divertida:

- Las cosquillas: Si haces clic varias veces sobre la clienta, sus reacciones irán cambiando. Si insistes demasiado, protagonizará una pequeña escena inesperada y la partida se reiniciará.

- La nieve: Al utilizar determinados elementos navideños, aparecerá un efecto de nieve en pantalla que aporta un ambiente más invernal al escaparate.

- La música del árbol: Al colocar el árbol de Navidad, se reproduce una canción navideña especial. Esta sustituye a la música ambiental mientras suena.
## Tecnologías utilizadas

- **Vue 3:** desarrollo de la aplicación mediante componentes.
- **JavaScript:** lógica del juego e interactividad.
- **Vue Router:** navegación entre las diferentes vistas.
- **Howler.js:** reproducción y control de efectos de sonido y música.
- **HTML5 Drag and Drop:** arrastrar y soltar las decoraciones y las piezas del puzle.
- **CSS3:** diseño visual, animaciones y adaptación de la interfaz.
- **Vite:** entorno de desarrollo y compilación.

## Estructura del proyecto

```text
escaparate/
│
├── public/
│   └── assets/
│       ├── audio/
│       └── img/
│           ├── clientes/
│           └── decoraciones/
│
├── src/
│   ├── components/
│   │   ├── AppHeader.vue
│   │   ├── CatalogoDecoraciones.vue
│   │   ├── ClienteButique.vue
│   │   ├── ControlesJuego.vue
│   │   ├── EmptyStore.vue
│   │   ├── FeedbackCliente.vue
│   │   ├── ItemDecoracion.vue
│   │   ├── PeticionCliente.vue
│   │   └── ZonaEscaparate.vue
│   │
│   ├── data/
│   │   ├── clientes.js
│   │   └── decoraciones.js
│   │
│   ├── router/
│   │   └── index.js
│   │
│   ├── stores/
│   │   └── juegoStore.js
│   │
│   ├── views/
│   │   ├── InicioView.vue
│   │   ├── JuegoView.vue
│   │   ├── PuzzleView.vue
│   │   ├── ClienteView.vue
│   │   └── ResultadoView.vue
│   │
│   ├── App.vue
│   ├── main.js
│   └── style.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Instalación y ejecución

Para ejecutar el proyecto en local, es necesario tener instalado Node.js y npm.

1. Clonar el repositorio:

```bash
git clone https://github.com/Helenamf99/Escaparate.git
```

2. Entrar en la carpeta:

```bash
cd Escaparate
```

3. Instalar las dependencias:

```bash
npm install
```

4. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

5. Abrir en el navegador la dirección local que muestra Vite en la terminal.

Para generar la versión de producción:

```bash
npm run build
```

## Repositorio

Código fuente del proyecto:

[GitHub — Helenamf99/Escaparate](https://github.com/Helenamf99/Escaparate)

## Autora

Proyecto desarrollado como práctica de Desarrollo Web en Entorno Cliente, utilizando Vue 3.