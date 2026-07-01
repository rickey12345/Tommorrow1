import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { useAuthStore } from './store/authStore';
import './style.css';

const app = createApp(App);
app.use(router);

// Load user if token exists
const authStore = useAuthStore();
if (authStore.token) {
    authStore.fetchUser().catch(() => {
        // Token invalid, clear it
        authStore.clearAuth();
    });
}

app.mount('#app');