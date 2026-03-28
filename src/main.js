// import { createApp } from 'vue'
// import './style.css'
// import App from './App.vue'

// createApp(App).mount('#app')
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/style.css' // we’ll create this next

const app = createApp(App)
app.use(router)
app.mount('#app')

