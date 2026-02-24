import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { loginUser, registerUser, logoutUser } from '../api/authApi';

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,

      isAuthenticated: () => !!get().token,

      login: async ({ email, password }) => {
        set({ isLoading: true });
        try {
          const data = await loginUser({ email, password });
          set({
            user: { userId: data.userId, email: data.email },
            token: data.token,
            isLoading: false,
          });
          return data;
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      signup: async ({ name, email, password }) => {
        set({ isLoading: true });
        try {
          const data = await registerUser({ name, email, password });
          set({ isLoading: false });
          return data;
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      logout: async () => {
        set({ isLoading: true });
        try {
          await logoutUser();
        } catch {
          // logout is stateless — clear client regardless
        } finally {
          set({ user: null, token: null, isLoading: false });
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user, token: state.token }),
    }
  )
);

export default useAuthStore;
