import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from '../views/LandingPage.vue'
import MenuPage from '../views/MenuPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: LandingPage },
    { path: '/menu', name: 'menu', component: MenuPage },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
