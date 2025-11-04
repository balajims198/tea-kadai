
import React from 'react';
import { useOrder } from '../context/OrderContext';

const OrderHistory = () => {
  const { orderHistory } = useOrder();

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Order History
      </h2>
      
      {orderHistory.length === 0 ? (
        <div className="text-center py-4">
          <p className="text-gray-500">
            Your orders will appear here
          </p>
        </div>
      ) : (
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {orderHistory.slice().reverse().map((order, index) => (
            <div
              key={`${order.id}-${order.orderTime}-${index}`}
              className="border border-gray-200 rounded-lg p-3 bg-green-50"
            >
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-800">
                  {order.name}
                </span>
                <span className="font-bold text-amber-600">
                  ₹{order.price}
                </span>
              </div>
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span className="text-green-600 font-medium">
                  Completed
                </span>
                <span>
                  {order.orderTime}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;