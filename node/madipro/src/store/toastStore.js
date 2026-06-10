import { create } from 'zustand';

let id = 0;

export const useToastStore = create((set, get) => ({
  toasts: [],
  show: (message, type = 'success') => {
    const toast = { id: ++id, message, type };
    set({ toasts: [...get().toasts, toast] });
    setTimeout(() => set({ toasts: get().toasts.filter((t) => t.id !== toast.id) }), 3000);
  },
  remove: (toastId) => set({ toasts: get().toasts.filter((t) => t.id !== toastId) }),
}));
