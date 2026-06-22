// import React, { useState } from 'react';
// import Navbar from './components/Navbar/Navbar.jsx';
// import { Route, Routes } from 'react-router-dom';
// import Home from './pages/Home/Home.jsx';
// import Cart from './pages/Cart/Cart.jsx';
// import PlaceOrder from './pages/PlaceOrder/PlaceOrder.jsx';
// import Footer from './components/Footer/Footer.jsx';
// import LoginPopup from './components/LoginPopup/LoginPopup.jsx';

// const App = () => {
//   const [showLogin, setShowLogin] = useState(false);

//   return (
//     <>
//       {showLogin ? <LoginPopup setShowLogin={setShowLogin} /> : <></>}
//       <div className='app'>
//         <Navbar setShowLogin={setShowLogin} />
//         <Routes>
//           <Route path='/' element={<Home />} />
//           <Route path='/cart' element={<Cart />} />
//           <Route path='/order' element={<PlaceOrder />} />
//         </Routes>
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default App;
import React, { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home/Home';
import Cart from './pages/Cart/Cart';
import PlaceOrder from './pages/PlaceOrder/PlaceOrder';
import Footer from './components/Footer/Footer';
import LoginPopup from './components/LoginPopup/LoginPopup';
import Navbar from './components/Navbar/Navbar';
import StoreContextProvider from './context/StoreContext';

const App = () => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <StoreContextProvider>
      {showLogin ? <LoginPopup setShowLogin={setShowLogin} /> : null}
      <div className='app'>
        <Navbar setShowLogin={setShowLogin} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
        </Routes>
      </div>
      <Footer />
    </StoreContextProvider>
  );
};

export default App;