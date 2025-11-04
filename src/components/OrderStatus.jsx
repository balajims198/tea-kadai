// components/OrderStatus.js
import React from 'react';
import { useOrder } from '../context/OrderContext';

const OrderStatus = () => {
  const { getCurrentOrders } = useOrder();
  const currentOrders = getCurrentOrders();

  const getStatusColor = (status) => {
    switch (status) {
      case 'preparing': return 'bg-yellow-500';
      case 'ready': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'preparing': return 'Preparing...';
      case 'ready': return 'Ready! 🎉';
      default: return 'Pending';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Current Orders
      </h2>
      
      {currentOrders.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500 text-lg">
            No active orders
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Click on a product to order
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {currentOrders.map(order => (
            <div
              key={order.id}
              className="border-2 border-gray-200 rounded-xl p-4 transition-all duration-300 hover:shadow-md"
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-xl font-semibold text-gray-800">
                  {order.name}
                </h3>
                <span className="text-lg font-bold text-amber-600">
                  ₹{order.price}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(order.status)} animate-pulse`}></div>
                  <span className={`font-medium ${
                    order.status === 'ready' ? 'text-green-600' : 'text-yellow-600'
                  }`}>
                    {getStatusText(order.status)}
                  </span>
                </div>
                
                {order.status === 'preparing' && (
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderStatus;