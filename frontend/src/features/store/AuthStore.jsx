import { create } from 'zustand'
import { instance } from '../lib/axios.jsx'

export const useAuthStore = create((set) => ({
    authUser: null,
    isLogingIn: false,
    isSigningUp: false,
    isCheckingAuth: true,

    checkAuth: async () => {
        try {
            const res = await instance.get('/auth/profile')
            set({ authUser: res.data, isCheckingAuth: false })
        } catch (error) {
            console.log(error)
            set({ isCheckingAuth: false })
        }
    },

    register: async (data) => {
        set({ isSigningUp: true })
        try {
            const res = await instance.post('/auth/register', data)
            set({ authUser: res.data })
            console.log(res.data)
        } catch (error) {
            console.log(error)
        } finally {
            set({ isSigningUp: false })
        }
    },

    login: async (data) => {
        set({ isLogingIn: true })
        try {
            const res = await instance.post('/auth/login', data)
            set({ authUser: res.data })
            console.log(res.data)
        } catch (error) {
            console.log(error)
        } finally {
            set({ isLogingIn: false })
        }
    }
}))