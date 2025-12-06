<template>
  <transition name="toast-fade">
    <div v-if="toastState.show" :class="['toast', toastState.type]">
      {{ toastState.message }}
    </div>
  </transition>
</template>

<script>
import { toastState } from '../toast';
export default {
  name: 'ToastMessage',
  setup() {
    return { toastState };
  },
};
</script>

<style scoped>
.toast {
  position: fixed;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  min-width: 220px;
  max-width: 90vw;
  background: #323232;
  color: #fff;
  padding: 14px 28px;
  border-radius: 8px;
  font-size: 1.1rem;
  box-shadow: 0 2px 16px rgba(0,0,0,0.15);
  z-index: 9999;
  text-align: center;
  opacity: 0.98;
}
.toast.success {
  background: #43a047;
}
.toast.error {
  background: #e53935;
}
.toast-fade-enter-active, .toast-fade-leave-active {
  transition: opacity 0.3s;
}
.toast-fade-enter-from, .toast-fade-leave-to {
  opacity: 0;
}
</style>
