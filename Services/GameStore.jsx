import { createContext, useContext } from 'react';
import axios from 'axios';

export const GameStoreContext = createContext();

export const api = axios.create({baseURL: import.meta.env.VITE_API_URL});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});


export const GameStoreProvider = ({children})=>{

    return(
        <GameStoreContext.Provider value={api}>
            {children}
        </GameStoreContext.Provider>
    )
}

export const useAxios = () => useContext(GameStoreContext);