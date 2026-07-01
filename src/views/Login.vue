<template>
  <div class="login-container">
    <div class="login-card">
      <h1>MATRIX CODE</h1>
      <p class="subtitle">{{ isLogin ? 'Sign in' : 'Create account' }}</p>
      <div class="tabs">
        <button :class="{ active: isLogin }" @click="isLogin = true">Sign In</button>
        <button :class="{ active: !isLogin }" @click="isLogin = false">Sign Up</button>
      </div>
      <form @submit.prevent="handleSubmit">
        <div class="form-group"><label>Username</label><input v-model="username" type="text" required /></div>
        <div v-if="!isLogin" class="form-group"><label>Email</label><input v-model="email" type="email" required /></div>
        <div class="form-group"><label>Password</label><input v-model="password" type="password" required /></div>
        <button type="submit" class="btn-primary" :disabled="loading">{{ loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account') }}</button>
        <div v-if="error" class="error">{{ error }}</div>
        <div v-if="success" class="success">{{ success }}</div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../store/authStore';

const router = useRouter();
const auth = useAuthStore();
const isLogin = ref(true);
const username = ref('');
const email = ref('');
const password = ref('');
const loading = ref(false);
const error = ref('');
const success = ref('');

const handleSubmit = async () => {
  error.value = ''; success.value = ''; loading.value = true;
  let result;
  if (isLogin.value) result = await auth.login(username.value, password.value);
  else result = await auth.register(username.value, email.value, password.value);
  if (result.success) {
    success.value = '✅ Success!';
    setTimeout(() => router.push('/'), 500);
  } else {
    error.value = result.message;
  }
  loading.value = false;
};
</script>

<style scoped>
.login-container { display:flex; justify-content:center; align-items:center; height:100vh; background:var(--bg-primary); }
.login-card { background:var(--bg-secondary); padding:40px; border-radius:12px; border:1px solid var(--border); width:100%; max-width:400px; }
h1 { text-align:center; font-size:28px; color:var(--text-bright); }
.subtitle { text-align:center; color:var(--text-secondary); font-size:14px; margin-bottom:24px; }
.tabs { display:flex; margin-bottom:24px; background:var(--bg-primary); border-radius:6px; overflow:hidden; }
.tabs button { flex:1; padding:10px; background:transparent; border:none; color:var(--text-secondary); cursor:pointer; font-size:14px; font-weight:600; border-bottom:2px solid transparent; }
.tabs button.active { color:var(--text-bright); border-bottom-color:var(--accent); }
.form-group { margin-bottom:16px; }
.form-group label { display:block; color:var(--text-secondary); font-size:13px; margin-bottom:4px; }
.form-group input { width:100%; padding:10px 12px; background:var(--bg-primary); border:1px solid var(--border); border-radius:6px; color:var(--text-primary); font-size:14px; outline:none; }
.form-group input:focus { border-color:var(--accent); }
.btn-primary { width:100%; padding:12px; background:var(--accent); border:none; border-radius:6px; color:#fff; font-size:16px; font-weight:600; cursor:pointer; transition:0.2s; margin-top:8px; }
.btn-primary:hover { background:var(--accent-hover); }
.btn-primary:disabled { opacity:0.6; cursor:not-allowed; }
.error { color:#ff6b6b; margin-top:12px; text-align:center; font-size:14px; }
.success { color:#6aff6a; margin-top:12px; text-align:center; font-size:14px; }
</style>