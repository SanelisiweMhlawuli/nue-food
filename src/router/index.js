import { createRouter, createWebHistory } from 'vue-router'
// import Home from '../App.vue'           // We'll use App.vue as the home page
import Home from '../components/pages/Home.vue'
import Contact from '../components/pages/Contact.vue'
import About from '../components/pages/About.vue'
import Menu from '../components/pages/Menu.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/contact',  component: Contact },
  {path: '/about',component: About},
  {path: '/menu',component: Menu}
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
