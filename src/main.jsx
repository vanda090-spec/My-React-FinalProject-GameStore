import { BrowserRouter } from 'react-router-dom';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GameStoreProvider } from '../Services/GameStore.jsx'
import { AuthContextProvider } from '../Context/AuthContext.jsx';
import { CartContextProvider } from '../Context/CartContext.jsx';
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GameStoreProvider>
        <AuthContextProvider>
          <CartContextProvider>
          <App />
          </CartContextProvider>
        </AuthContextProvider>
      </GameStoreProvider>
    </BrowserRouter>
  </StrictMode>,
)
