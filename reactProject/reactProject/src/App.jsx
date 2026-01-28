import Hero from "./Components/Hero.jsx"
import NavBar from "./Components/NavBar.jsx"
import Home from './Pages/Home.jsx'
import Menu from './Pages/Menu.jsx'
import Orders from './Pages/Orders.jsx'
import Reserves from './Pages/Reserves.jsx'
import Reservations from './Pages/Reservations.jsx'
import Delivery from './Pages/Checkout.jsx'
import { Routes, Route } from "react-router-dom";
import NavbarSpacer from "./Components/NavbarSpacer.jsx";
import Footer from "./Components/Footer.jsx"
import FloatingCartBtn from "./Components/FloatingCartBtn.jsx"
import CartPanel from "./Components/CartPanel.jsx"
import { CartProvider } from "./Context/CartContext.jsx"
import { OrderProvider } from "./Context/OrderContext.jsx"
import { useState } from "react";
import { Toaster } from 'react-hot-toast';
import { ReservationProvider } from './Context/ReservationContext';
import Checkout from "./Pages/Checkout.jsx"
import Login from "./Components/Login.jsx"
import Signup from "./Components/Signup.jsx"
import { AuthProvider } from './Context/AuthContext';
import ProtectedRoute from "./Components/ProtectedRoute";
import Account from "./Pages/Account.jsx"



function App(){
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  return(
    <>
  <Toaster 
    position="top-center"
    toastOptions={{
      duration: 5000,
      style: {
        background: '#363636',
        color: '#fff',
        borderRadius: '10px',
        border: '1px solid #444',
        padding: '16px',
        fontSize: '14px',
        maxWidth: '500px'
      },
      loading: {
        iconTheme: {
          primary: '#3b82f6',
          secondary: '#fff',
        },
      },
    }}
  />
  <AuthProvider>
      <ReservationProvider>
        <OrderProvider>
          <CartProvider>
          <NavBar/>
          <NavbarSpacer />
          <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/reservations" element={<Reservations />} />
              <Route
                path="/checkout"
                element={
                  <ProtectedRoute>
                    <Checkout />
                  </ProtectedRoute>
                }
              />
              <Route path="/orders" element={<Orders />} />
              <Route path="/reserves" element={<Reserves />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route
                path="/account"
                element={
                  <ProtectedRoute>
                    <Account />
                  </ProtectedRoute>
                }
              />
          </Routes>
          <Footer/>
          <FloatingCartBtn onClick={openCart} />

                {/* Cart Panel - conditionally rendered */}
            <CartPanel 
              isOpen={isCartOpen} 
              onClose={closeCart} 
            />

          </CartProvider>
        </OrderProvider>
      </ReservationProvider>
  </AuthProvider>
 
    </>
  )
}

export default App