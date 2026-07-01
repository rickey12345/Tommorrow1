<template>
  <div class="project-view">
    <h1>🚀 Full Editor</h1>
    <p>This is where your full code editor will be.</p>
    <button class="btn" @click="goHome">← Back Home</button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();
const goHome = () => router.push('/');
</script>

<style scoped>
.project-view {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #000000;
  color: #d4d4d4;
}
.btn {
  margin-top: 20px;
  padding: 10px 24px;
}
</style>