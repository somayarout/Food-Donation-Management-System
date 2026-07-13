import { create } from "zustand";
import { axiosInstance } from "../Utils/axiosInstance.js";

export const useFoodStore = create((set, get) => ({
  foods: [],
  request: [],            
  myListings: [],
  confirmation: [],      
  loading: false,
  error: null,

  
  fetchAvailable: async (lat, lng) => {
    set({ loading: true, error: null });
    try {
      const res = await axiosInstance.get(`/main/available?lat=${lat}&lng=${lng}`);
      console.log(res.data);
      set({ foods: res.data, loading: false });
    } catch (err) {
      set({ error: err.response?.data?.error || err.message, loading: false });
    }
  },

 
  fetchMyListings: async () => {
    set({ loading: true, error: null });
    try {
      const res = await axiosInstance.get("/main/my-listings");
      set({ myListings: res.data, loading: false });
    } catch (err) {
      set({ error: err.response?.data?.error || err.message, loading: false });
    }
  },

  getDonorRequests: async (foodId) => {
    set({ loading: true, error: null });
    try {
      console.log(foodId);
      const res = await axiosInstance.get(`/main/${foodId}/booked`);
      set({ confirmation: res.data, loading: false });
    } catch (err) {
      set({ error: err.response?.data?.error || err.message, loading: false });
    }
  },

  getReceiverRequests: async (foodId) => {
    set({ loading: true, error: null });
    try {
      const res = await axiosInstance.get(`/main/${foodId}/requests`);
      set({ request: res.data, loading: false });
    } catch (err) {
      set({ error: err.response?.data?.error || err.message, loading: false });
    }
  },

  createListing: async (formData) => {
    set({ loading: true, error: null });
    try {
      console.log(...formData);
      const res = await axiosInstance.post("/main/create", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      set((state) => ({ myListings: [res.data, ...state.myListings], loading: false }));
    } catch (err) {
      set({ error: err.response?.data?.error || err.message, loading: false });
    }
  },

 
  bookFood: async (foodId) => {
    set({ loading: true, error: null });
    try {
      const res = await axiosInstance.post(`/main/${foodId}/book`);
      // Update foods array locally
      set((state) => ({
        foods: state.foods.map(f => f._id === foodId ? res.data.food : f),
        loading: false
      }));
    } catch (err) {
      set({ error: err.response?.data?.error || err.message, loading: false });
    }
  },

 
  markCollected: async (foodId) => {
    set({ loading: true, error: null });
    try {
      const res = await axiosInstance.post(`/main/${foodId}/collect`);
      set((state) => ({
        request: state.request.map(f => f._id === foodId ? res.data.food : f),
        myListings: state.myListings.map(f => f._id === foodId ? res.data.food : f),
        loading: false
      }));
    } catch (err) {
      set({ error: err.response?.data?.error || err.message, loading: false });
    }
  },

  clearError: () => set({ error: null }),
}));
