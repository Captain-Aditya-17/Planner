import { create } from "zustand";
import { instance } from "../lib/axios.jsx";

export const usePlannerStore =  create((set)=> ({
    profile: null,
    studyPlan: null,
    loading: false,
    error: null,

    createProfile:  async (profileData) => {
        set({ loading: true, error: null });
        try {
            const res = await instance.post('/plan/profile', profileData);
            set({ profile: res.data, loading: false });
            console.log(res.data)
        } catch (error) {
            set({ loading: false, error: error.message });
            console.log(error)
        }
    },
    generatePlan: async () => {
            set({ loading: true, error: null });
            try {
                const res = await instance.get('/plan/generate');
                set({ studyPlan: res.data, loading: false });
                console.log(res.data)
            } catch (error) {
                console.log(error)
            }
            finally{
                set({ loading: false });
                
            }
    }
}))