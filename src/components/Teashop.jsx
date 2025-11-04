// components/Teashop.js
import React from 'react';
import { useOrder } from '../context/OrderContext';
import OrderStatus from './OrderStatus';
import OrderHistory from './OrderHistory';

const Teashop = () => {
  const { products, placeOrder } = useOrder();

  const getButtonColor = (productName) => {
    switch (productName) {
      case 'Tea': return 'bg-amber-500 hover:bg-amber-600';
      case 'Coffee': return 'bg-orange-500 hover:bg-orange-600';
      case 'Boost': return 'bg-blue-500 hover:bg-blue-600';
      case 'Horlicks': return 'bg-green-500 hover:bg-green-600';
      default: return 'bg-gray-500 hover:bg-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-o-50 to-orange-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-amber-800 mb-4">
            🍵 Tea Kadai
          </h1>
          <p className="text-xl text-amber-600">
            Fresh beverages made just for you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product Buttons Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                Our Menu
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {products.map(product => (
                  <button
                    key={product.id}
                    onClick={() => placeOrder(product.id)}
                    className={`${getButtonColor(product.name)} text-white p-6 rounded-2xl shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl`}
                  >
                    <div className="text-center">
                      <h3 className="text-2xl font-bold mb-2">
                        {product.name}
                      </h3>
                      <p className="text-lg opacity-90">
                        ₹{product.price}
                      </p>
                      <p className="text-sm opacity-75 mt-2">
                        {product.preparationTime / 1000} sec preparation
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-8 text-center">
                <p className="text-gray-600">
                  Click any item to place your order
                </p>
              </div>
            </div>
          </div>

          {/* Order Status Section */}
          <div className="space-y-8">
            <OrderStatus />
            <OrderHistory />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Teashop;