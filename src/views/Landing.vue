<template>
  <div class="landing">
    <canvas ref="canvas"></canvas>
    <div class="content">
      <h1 class="glitch">MATRIX 11</h1>
      <button class="enter" @click="$router.push('/editor')">› ENTER ‹</button>
      <div class="landing-card">
        <h2>Download your matrix workspace</h2>
        <p>Open the editor, create or import files, then use the Download button to export your code as a file.</p>
        <ul>
          <li>Step 1: Enter the app.</li>
          <li>Step 2: Import files from your PC or create new ones.</li>
          <li>Step 3: Edit and run code.</li>
          <li>Step 4: Use Download to save your current file.</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const canvas = ref(null);

onMounted(() => {
  const c = canvas.value;
  const ctx = c.getContext('2d');
  let w, h;
  const resize = () => {
    w = c.width = window.innerWidth;
    h = c.height = window.innerHeight;
  };
  window.addEventListener('resize', resize);
  resize();

  const cols = Math.floor(w / 20);
  const drops = Array(cols).fill(1);

  const draw = () => {
    ctx.fillStyle = 'rgba(0,0,0,0.05)';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#0f0';
    ctx.font = '18px monospace';
    for (let i = 0; i < drops.length; i++) {
      const text = String.fromCharCode(0x30A0 + Math.random() * 96);
      ctx.fillText(text, i * 20, drops[i] * 20);
      if (drops[i] * 20 > h && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
    requestAnimationFrame(draw);
  };
  draw();
});
</script>

<style scoped>
.landing { position: relative; width: 100vw; height: 100vh; background: #000; overflow: hidden; }
canvas { display: block; position: absolute; top: 0; left: 0; }
.content {
  position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
  text-align: center; z-index: 10; pointer-events: auto;
}
.glitch {
  font-size: 80px; font-weight: 900; color: #0f0;
  text-shadow: 0 0 10px #0f0, 0 0 20px #0f0, 0 0 40px #0f0;
  letter-spacing: 8px; animation: flicker 3s infinite;
}
@keyframes flicker {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.8; text-shadow: 0 0 5px #0f0, 0 0 30px #0f0; }
}
.enter {
  pointer-events: auto; background: transparent; border: 2px solid #0f0; color: #0f0;
  font-size: 24px; padding: 14px 48px; cursor: pointer; font-family: inherit;
  letter-spacing: 6px; transition: 0.3s; text-shadow: 0 0 5px #0f0;
  margin-top: 30px;
}
.enter:hover { background: #0f0; color: #000; box-shadow: 0 0 30px #0f0; }
</style>