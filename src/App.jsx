
import React from 'react';
import Teashop from './components/Teashop';
import { OrderProvider } from './context/OrderContext';

const App = () => {
  return (
    <OrderProvider>
      <div className="App">
        <Teashop/>
      </div>
    </OrderProvider>
  );
};

export default App;