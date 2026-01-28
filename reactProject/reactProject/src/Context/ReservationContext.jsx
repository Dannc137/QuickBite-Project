// Context/ReservationContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from '../Context/AuthContext';


const ReservationContext = createContext();

const saveReservationsToStorage = (reservations) => {
  try {
    localStorage.setItem('quickbite_reservations', JSON.stringify(reservations));
  } catch (error) {
    console.error('Error saving reservations to localStorage:', error);
  }
};

const loadOrdersFromStorage = () => {
  try {
    const savedReservations = localStorage.getItem('quickbite_reservations');
    return savedReservations ? JSON.parse(savedReservations) : [];
  } catch (error) {
    console.error('Error loading reservations from localStorage:', error);
    return [];
  }
};

export const ReservationProvider = ({ children }) => {
const { user } = useAuth();


  const [reservations, setReservations] = useState(() => {
      return loadOrdersFromStorage();
    });


  // Save to localStorage
  useEffect(() => {
    saveReservationsToStorage(reservations)
  }, [reservations]);

  // Add reservation
const addReservation = (reservationData) => {
  const reservationId = `RES-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  const newReservation = {
    ...reservationData,
    reservationId,

    // 🔥 THIS IS THE IMPORTANT PART
    userId: user ? user.id : null,

    status: 'confirmed',
    createdAt: new Date().toISOString()
  };

  setReservations(prev => [newReservation, ...prev]);
  return newReservation;
};


  // Cancel reservation
  const cancelReservation = (reservationId) => {
    setReservations(prev =>
      prev.map(res =>
        res.reservationId === reservationId
          ? { ...res, status: 'cancelled' }
          : res
      )
    );
  };

  return (
    <ReservationContext.Provider value={{
      reservations,
      addReservation,
      cancelReservation
    }}>
      {children}
    </ReservationContext.Provider>
  );
};

export const useReservations = () => useContext(ReservationContext);