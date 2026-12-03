import { Routes, Route } from 'react-router-dom';
import HomePage from '../Pages/HomePage.jsx';
import GamesPage from '../Pages/GamesPage.jsx';
import GamesById from '../Pages/GameByID.jsx';
import LoginPage from '../Pages/LoginPage.jsx';
import RegisterPage from '../Pages/RegisterPage.jsx';
import ProfilePage from '../Pages/ProfilePage.jsx';
import NotFoundPage from '../Pages/NotFoundPage.jsx';
import Navbar from '../Components/Navbar.jsx';
import ProtectedRoute from '../Components/ProtectedRoute.jsx';
import CartPage from '../Pages/CartPage';
 import OrdersPage from '../Pages/OrdersPage.jsx';



function App() {


  return (
    <>
      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/games" element={< GamesPage/>} />
        <Route path="/games/:id" element={<GamesById />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/orders" element={<ProtectedRoute><OrdersPage/></ProtectedRoute>}/>
        <Route path="/profilepage" element={<ProtectedRoute><ProfilePage/></ProtectedRoute>}/>
        <Route path="/cart" element={<ProtectedRoute><CartPage/></ProtectedRoute>}/>
      </Routes>
    </>
  )
}

export default App
