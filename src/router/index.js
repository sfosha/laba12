import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { createPinia } from 'pinia'
import App from './App.vue'

const pinia = createPinia()
const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: () => import('./views/HomeView.vue') },
    { path: '/data', component: () => import('./views/DataView.vue') },
    { path: '/form', component: () => import('./views/FormView.vue') }
  ]
})

createApp(App)
  .use(router)
  .use(pinia)
  .mount('#app')
