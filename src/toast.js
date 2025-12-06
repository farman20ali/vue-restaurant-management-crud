// Simple toast notification system for Vue 3
import { reactive } from 'vue';

export const toastState = reactive({
  show: false,
  message: '',
  type: 'success', // 'success' | 'error'
});

export function showToast(message, type = 'success', duration = 2500) {
  toastState.message = message;
  toastState.type = type;
  toastState.show = true;
  setTimeout(() => {
    toastState.show = false;
  }, duration);
}
