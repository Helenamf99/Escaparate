import { createRouter, createWebHistory } from 'vue-router'

import InicioView from '../views/InicioView.vue'
import JuegoView from '../views/JuegoView.vue'
import ClienteView from '../views/ClienteView.vue'
import ResultadoView from '../views/ResultadoView.vue'
import PuzzleView from '../views/PuzzleView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      component: InicioView,
    },
    {
      path: '/juego',
      name: 'juego',
      component: JuegoView,
    },
    {
      path: '/puzzle',
      name: 'puzzle',
      component: PuzzleView,
    },
    {
      path: '/cliente',
      name: 'cliente',
      component: ClienteView,
    },
    {
      path: '/resultado',
      name: 'resultado',
      component: ResultadoView,
    },
  ],
})

export default router
