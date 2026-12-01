import { createContext, useContext } from 'react';
import { useState } from 'react';
import { useEffect } from 'react';
import { useAxios } from '../Services/GameStore';
import { useCallback } from 'react';

export const AuthContext = createContext();



export const AuthContextProvider = ({ children }) => {

    const api = useAxios();
    const [token, setToken] = useState(localStorage.getItem("token"))

    const login = (newToken) => {
        localStorage.setItem("token", newToken)
        setToken(newToken)
    }
    const logout = useCallback(()=> {
        localStorage.removeItem("token")
        setToken(null)
    },[]) 

    useEffect(() => {
        
        const interceptor = api.interceptors.response.use(
            (response) => {
                return response;
            },
            (error) => {

                const status = error.response?.status
                const url = error.config?.url;

                if (status === 401 && url!=="/main/users/auth/login") {
                   logout()
                }
               return Promise.reject(error)
            }
        );
        return () => {
            api.interceptors.response.eject(interceptor);
        };

    }, [api, logout]);


    return (
        <AuthContext.Provider value={{ token, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)