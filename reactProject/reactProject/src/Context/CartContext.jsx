import React, { createContext, useState, useContext, useRef, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';


const CartContext = createContext();

const getCartKey = (userId) =>
  userId ? `fastFoodCart_${userId}` : 'fastFoodCart_guest';

const saveCartToStorage = (cartItems, userId) => {
  localStorage.setItem(getCartKey(userId), JSON.stringify(cartItems));
};

const loadCartFromStorage = (userId) => {
  const saved = localStorage.getItem(getCartKey(userId));
  return saved ? JSON.parse(saved) : [];
};



export const CartProvider = ({ children }) => {
  const { user } = useAuth();


 //  Load cart from localStorage on initial render
  const [cartItems, setCartItems] = useState(() =>
    loadCartFromStorage(user?.id)
  );

  const toastIdRef = useRef(null); 

// Helper to convert "$3200" to 3200
const parsePrice = (priceString) => {
  if (typeof priceString === 'number') return priceString;
  if (typeof priceString !== 'string') return 0;
  
  const cleanString = priceString.replace('$', '').replace(/,/g, '');
  return parseFloat(cleanString) || 0;
};

useEffect(() => {
  setCartItems(loadCartFromStorage(user?.id));
}, [user]);


//  WHEN CART CHANGES IT ADDS IT TO LOCAL STORAGE
useEffect(() => {
  saveCartToStorage(cartItems, user?.id);
}, [cartItems, user]);


const addToCart = (item) => {
  setCartItems(prev => {
  const existing = prev.find(i => i.id === item.id);
  if (existing) {
    if (toastIdRef.current) {
      toast.dismiss(toastIdRef.current);
      }

      toastIdRef.current = toast.success(`Quantity updated 🛒`, {
      
      style: {
        background: 'white',
        color: 'black',
      },
      });
      
      return prev.map(i => 
        i.id === item.id 
          ? { ...i, quantity: i.quantity + 1 } 
          : i
      );
    } else {
        if (toastIdRef.current) {
        toast.dismiss(toastIdRef.current);
      }

    toastIdRef.current = toast.success(`Added ${item.name} 🛒`,
      {style: {
        background: 'white',
        color: 'black',
      }}
    );

      
      return [...prev, { 
        ...item, 
        quantity: 1,
        price: parsePrice(item.price)
      }];
    }
  });
};



const removeFromCart = (itemId) => {
  setCartItems(prev => prev.filter(item => item.id !== itemId));
};


const updateQuantity = (itemId, newQuantity) => {
  console.log('🔄 Updating quantity:', itemId, 'to:', newQuantity);
  
  if (newQuantity < 1) {
    removeFromCart(itemId);
    return;
  }
  
  setCartItems(prev => 
    prev.map(item =>
      item.id === itemId
        ? { ...item, quantity: newQuantity }
        : item
    )
  );
};

// Calculate total items
const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

// Calculate total price
const totalPrice = cartItems.reduce((sum, item) => {
  const price = typeof item.price === 'number' ? item.price : parsePrice(item.price);
  return sum + (price * item.quantity);
}, 0);


const clearCart = () => {
  setCartItems([]);
  console.log(`You emptied the cart nigga`)
};


const cartData = {
  cartItems,
  itemCount,
  totalPrice,       
  addToCart,
  removeFromCart,    
  updateQuantity,
  clearCart 
};

return (
  <CartContext.Provider value={cartData}>
    {children}
  </CartContext.Provider>
);
};

export const useCart = () => {
const context = useContext(CartContext);
if (!context) {
  throw new Error('useCart must be used within CartProvider');
}
return context;
};