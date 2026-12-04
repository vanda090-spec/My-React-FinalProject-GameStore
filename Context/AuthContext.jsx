import { createContext, useContext } from 'react';
import { useState } from 'react';
import { useEffect } from 'react';
import { useAxios } from '../Services/GameStore';
import { useCallback } from 'react';
import { jwtDecode } from 'jwt-decode';

export const AuthContext = createContext();

const getRole=(token)=>{
    if(!token){
        return null
    }
    try{
        return jwtDecode(token).role
    }
    catch(error){
        return null
    }
}



export const AuthContextProvider = ({ children }) => {

    const api = useAxios();
    const [token, setToken] = useState(localStorage.getItem("token"))
    const role=getRole(token)
    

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

                if (status === 401 && url!=="/main/users/auth/login" && url!=="/main/workers/login") {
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
        <AuthContext.Provider value={{ token, role,login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)