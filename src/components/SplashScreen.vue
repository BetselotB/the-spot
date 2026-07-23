<script setup>
import { ref, onMounted } from 'vue';

const STORAGE_KEY = 'the_spot_visited';
const emit = defineEmits(['done']);

const visible = ref(false);
const leaving = ref(false);

const dismiss = () => {
  leaving.value = true;
  setTimeout(() => emit('done'), 800);
};

onMounted(() => {
  setTimeout(() => { visible.value = true; }, 50);
  setTimeout(dismiss, 2800);
});
</script>

<template>
  <div :class="['splash', { visible, leaving }]">
    <div class="splash-content">
      <div class="logo-wrap">
        <span class="logo-mark"></span>
      </div>
      <h1 class="splash-title">the-spot</h1>
      <p class="splash-sub">Menu</p>
      <p class="splash-tagline">Good food. Good vibes.</p>

      <div class="dots">
        <span></span><span></span><span></span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.splash {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-primary);
  opacity: 0;
  transition: opacity 0.6s ease;
  overflow: hidden;
}
.splash.visible  { opacity: 1; }
.splash.leaving  { opacity: 0; transition: opacity 0.8s ease; }

.splash-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  position: relative;
  z-index: 1;
}

.logo-wrap {
  width: 72px;
  height: 72px;
  border-radius: 16px;
  background: var(--primary-soft);
  border: 2px solid var(--primary);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
  animation: logobounce 0.6s cubic-bezier(.36,.07,.19,.97) both;
}

.logo-mark {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--primary);
  border: 4px solid var(--bg-primary);
  box-shadow: 0 0 0 2px var(--primary);
}

@keyframes logobounce {
  0%  { transform: scale(0) rotate(-10deg); opacity: 0; }
  70% { transform: scale(1.08) rotate(2deg); }
  100%{ transform: scale(1) rotate(0deg); opacity: 1; }
}

.splash-title {
  font-family: var(--font-heading);
  font-size: 3rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--text-primary);
  animation: slideup .5s .1s both ease-out;
}

.splash-sub {
  font-family: var(--font-heading);
  font-size: 1.35rem;
  font-style: italic;
  color: var(--primary);
  letter-spacing: 0.06em;
  margin-top: -6px;
  animation: slideup .5s .2s both ease-out;
}

.splash-tagline {
  font-size: .85rem;
  color: var(--text-secondary);
  margin-top: 4px;
  animation: slideup .5s .35s both ease-out;
}

@keyframes slideup {
  from { transform: translateY(20px); opacity: 0; }
  to   { transform: translateY(0); opacity: 1; }
}

.dots {
  display: flex;
  gap: 7px;
  margin-top: 28px;
  animation: slideup .4s .5s both ease-out;
}
.dots span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--primary);
  animation: dotpulse 1.2s ease-in-out infinite;
}
.dots span:nth-child(2) { animation-delay: .2s; }
.dots span:nth-child(3) { animation-delay: .4s; }
@keyframes dotpulse {
  0%, 80%, 100% { transform: scale(0.6); opacity: .4; }
  40%            { transform: scale(1);   opacity: 1; }
}
</style>
