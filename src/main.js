import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import filters from './filters'
import './style.css'

const app = createApp(App)

app.config.globalProperties.$filters = filters

app.use(router)
app.use(store)
app.mount('#app')
