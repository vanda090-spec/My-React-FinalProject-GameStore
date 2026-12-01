import { createContext, useContext } from 'react';
import axios from 'axios';

export const GameStoreContext = createContext();

export const api=axios.create({baseURL:'http://localhost:2001'});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        const status=error.response?.status
        if(status===401)
        {
            localStorage.removeItem("token")
        }
        if(status===403)
        {
            console.log("Access denied")
        }
        return Promise.reject(error);
    }
);

export const GameStoreProvider = ({children})=>{

    return(
        <GameStoreContext.Provider value={api}>
            {children}
        </GameStoreContext.Provider>
    )
}

export const useAxios = () => useContext(GameStoreContext);