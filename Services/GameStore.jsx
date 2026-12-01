import { createContext, useContext } from 'react';
import axios from 'axios';

export const GameStoreContext = createContext();

export const api=axios.create({baseURL:'http://localhost:2001'});

export const GameStoreProvider = ({children})=>{

    return(
        <GameStoreContext.Provider value={api}>
            {children}
        </GameStoreContext.Provider>
    )
}

export const useAxios = () => useContext(GameStoreContext);