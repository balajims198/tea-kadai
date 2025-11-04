// context/OrderContext.js
import React, { createContext, useState, useContext } from 'react';

const OrderContext = createContext();

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
};

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState({});
  const [orderHistory, setOrderHistory] = useState([]);

  const products = [
    { id: 1, name: 'Tea', price: 15, preparationTime: 3000 },
    { id: 2, name: 'Coffee', price: 25, preparationTime: 4000 },
    { id: 3, name: 'Boost', price: 35, preparationTime: 2000 },
    { id: 4, name: 'Horlicks', price: 30, preparationTime: 2500 }
  ];

  const placeOrder = (productId) => {
    const product = products.find(p => p.id === productId);
    
    // Set initial status
    setOrders(prev => ({
      ...prev,
      [productId]: { ...product, status: 'preparing' }
    }));

    // Update to ready after preparation time
    setTimeout(() => {
      setOrders(prev => ({
        ...prev,
        [productId]: { ...product, status: 'ready' }
      }));

      // Add to order history
      setOrderHistory(prev => [...prev, {
        ...product,
        status: 'ready',
        orderTime: new Date().toLocaleTimeString()
      }]);

    }, product.preparationTime);

    // Auto remove after 5 seconds of being ready
    setTimeout(() => {
      setOrders(prev => {
        const newOrders = { ...prev };
        delete newOrders[productId];
        return newOrders;
      });
    }, product.preparationTime + 5000);
  };

  const getCurrentOrders = () => {
    return Object.values(orders);
  };

  const value = {
    products,
    placeOrder,
    getCurrentOrders,
    orderHistory
  };

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  );
};