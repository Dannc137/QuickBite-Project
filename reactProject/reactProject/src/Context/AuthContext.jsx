import { createContext, useContext, useEffect, useState } from 'react';
import { loginUser, signupUser, logoutUser, updateUserInStorage } from '../services/authService';
import { updateUserPassword as updatePasswordService } from '../services/authService';



const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('quickbite_currentUser');
    if (saved) setUser(JSON.parse(saved));
    setLoading(false);
  }, []);

  const login = (data) => {
    const user = loginUser(data);

    const guestCart =
      JSON.parse(localStorage.getItem('fastFoodCart_guest')) || [];

    const userCart =
      JSON.parse(localStorage.getItem(`fastFoodCart_${user.id}`)) || [];

    const merged = [...userCart];

    guestCart.forEach(gItem => {
      const existing = merged.find(i => i.id === gItem.id);
      if (existing) {
        existing.quantity += gItem.quantity;
      } else {
        merged.push(gItem);
      }
    });

    localStorage.setItem(
      `fastFoodCart_${user.id}`,
      JSON.stringify(merged)
    );

    localStorage.removeItem('fastFoodCart_guest');

    setUser({ id: user.id, name: user.name, email: user.email });
};


  const signup = (data) => {
    const user = signupUser(data);
    setUser({ id: user.id, name: user.name, email: user.email });
  };

   const updateUser = (updatedUser) => {
      const savedUser = updateUserInStorage(updatedUser);
      setUser(savedUser);
};

const updateUserPassword = (userId, currentPassword, newPassword) => {
  return updatePasswordService(userId, currentPassword, newPassword);
};


  const logout = () => {
    logoutUser();
    setUser(null);
  };

  const authData = {
    user, 
    login, 
    signup, 
    logout, 
    loading, 
    updateUser,
    updateUserPassword
};

  return (
    <AuthContext.Provider value={authData}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
