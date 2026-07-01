<template>
  <div class="profile"><h1>Profile</h1><p>Username: {{ user?.username }}</p><p>Email: {{ user?.email }}</p><button @click="logout">Logout</button></div>
</template>
<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../store/authStore';
const router = useRouter();
const auth = useAuthStore();
const user = computed(() => auth.user);
const logout = () => { auth.logout(); router.push('/login'); };
</script>
<style scoped>
.profile { padding:40px; color:var(--text-primary); }
</style>