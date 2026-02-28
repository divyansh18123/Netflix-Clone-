import {create} from "zustand";
import axios from "axios";
import { response } from "express";

axios.defaults.withCredentials = true
const API_URL = "http://localhost:5000/api"

export const useAuthStore = create((set) => ({
    //initial state
    user: null,
    isLoading: false,
    error: null,
    message: null,
    fetchingUser: true,

    signup: async(username, email, password) => {
        set({isLoading: true, message:null})

        try{
            const response = await axios.post(`${API_URL}/signup`, {
                username,
                email,
                password
            })
            set({user: response.data.user, isLoading: false})
        }
        catch(e){
            set({isLoading: false, error: e.response.data.message || "Error signing up"})
            throw e;
        }
    },

    login: async(username, password) => {
        set({isLoading: true, meassage: null, error: null})

        try{
            const respone = await axios.post(`${API_URL}/login`, {
                username,
                password
            })
            set({user: response.data.user, isLoading: false})
        }
        catch(e){
            set({error: response.data.error, })
            throw e
        }
    },
}))