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
import AccessDeniedPage from '../Pages/AccessDeniedPage.jsx';
import StaffLoginPage from '../Pages/StaffLoginPage.jsx';
import ManageOrdersPage from '../Pages/ManageOrdersPage.jsx';
import ManageGamesPage from '../Pages/ManageGamesPage.jsx';
import ManageWorkersPage from '../Pages/ManageWorkersPage.jsx';
import Footer from "../Components/Footer.jsx"
import ViewCustomersPage from '../Pages/ViewCustomersPage.jsx';
import DashboardPage from "../Pages/DashboardPage.jsx";



function App() {


  return (
    <>

      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/games" element={< GamesPage />} />
        <Route path="/games/:id" element={<GamesById />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/staff-login" element={<StaffLoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/access-denied" element={<AccessDeniedPage />} />
        <Route path="/orders" element={<ProtectedRoute allowedRoles={["customer"]}>
          <OrdersPage />
        </ProtectedRoute>} />
        <Route path="/profilepage" element={
          <ProtectedRoute allowedRoles={["customer"]}>
            <ProfilePage />
          </ProtectedRoute>
        } />
        <Route path="/cart" element={<ProtectedRoute allowedRoles={["customer"]}>
          <CartPage />
        </ProtectedRoute>} />
        <Route path="/manage-orders" element={<ProtectedRoute allowedRoles={["admin", "employee"]}>
          <ManageOrdersPage />
        </ProtectedRoute>} />
        <Route path="/manage-games" element={<ProtectedRoute allowedRoles={["admin"]}>
          <ManageGamesPage />
        </ProtectedRoute>} />
        <Route path="/manage-workers" element={<ProtectedRoute allowedRoles={["admin"]}>
          <ManageWorkersPage />
        </ProtectedRoute>} />
        <Route path="/view-customers" element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <ViewCustomersPage />
          </ProtectedRoute>
        } />
        <Route path="/dashboard" element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
      </Routes>
      <Footer />
    </>
  )
}

export default App
