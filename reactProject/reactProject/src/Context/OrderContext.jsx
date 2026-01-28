import React, { createContext, useState, useContext, useEffect } from 'react';

const OrderContext = createContext();

// Helper functions for localStorage
export const saveOrder = (order) => {
  const orders = JSON.parse(localStorage.getItem('quickbite_orders')) || [];
  orders.push(order);
  localStorage.setItem('quickbite_orders', JSON.stringify(orders));
};

const getOrdersByUser = (userId) => {
  return orders.filter(order => order.userId === userId);
};

const loadOrdersFromStorage = () => {
  try {
    const savedOrders = localStorage.getItem('quickbite_orders');
    return savedOrders ? JSON.parse(savedOrders) : [];
  } catch (error) {
    console.error('Error loading orders from localStorage:', error);
    return [];
  }
};

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState(() => {
    return loadOrdersFromStorage();
  });

  // Save orders to localStorage whenever orders change
useEffect(() => {
  localStorage.setItem(
    'quickbite_orders',
    JSON.stringify(orders)
  );
}, [orders]);


  const addOrder = (orderData) => {
    const now = new Date();

    const estimatedDelivery = new Date(
      now.getTime() + 31 * 60 * 1000
    );

    const orderWithMeta = {
      ...orderData,
      estimatedDelivery: estimatedDelivery.toISOString(),
    };

    setOrders(prevOrders => [orderWithMeta, ...prevOrders]);
  };


  const getOrderById = (orderId) => {
    return orders.find(order => order.orderId === orderId);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prevOrders =>
      prevOrders.map(order => {
        if (order.orderId === orderId) {
          const updatedOrder = { ...order, status: newStatus };
          
          // If cash order is delivered, mark payment as paid
          if (newStatus === 'delivered' && order.paymentMethod === 'cash') {
            updatedOrder.paymentStatus = 'paid';
          }
          
          return updatedOrder;
        }
        return order;
      })
    );
  };

  const clearOrders = () => {
    setOrders([]);
  };

  const cancelOrder = (orderId) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.orderId === orderId
          ? { ...order, status: 'cancelled' }
          : order
      )
    );
  };

    const getOrderStatus = (orderId) => {
    const order = orders.find(order => order.orderId === orderId);
    return order ? order.status : null;
  };


  return (
    <OrderContext.Provider value={{
      orders,
      addOrder,
      getOrderById,
      getOrdersByUser,
      updateOrderStatus,
      clearOrders,
      cancelOrder,
      getOrderStatus,
    }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within OrderProvider');
  }
  return context;
};