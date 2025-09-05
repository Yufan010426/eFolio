import { createApp } from 'vue';
import App from './App.vue';
import PrimeVue from 'primevue/config';

import '@primevue/themes/aura';         // 或其他主题
import 'primeicons/primeicons.css';
import 'primevue/resources/primevue.min.css';

createApp(App).use(PrimeVue).mount('#app');
