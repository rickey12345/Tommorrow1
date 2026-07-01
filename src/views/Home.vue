<template>
  <div class="home">
    <h1>🎉 Welcome, {{ user }}!</h1>
    <button @click="logout">Sign Out</button>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const user = ref('User');

const logout = () => {
  localStorage.removeItem('token');
  router.push('/login');
};
</script>

<style scoped>
.home { display: flex; flex-direction: column; align-items: center; margin-top: 100px; }
button { padding: 10px 20px; border-radius: 4px; border: none; background: #f38ba8; color: #000; cursor: pointer; }
</style>