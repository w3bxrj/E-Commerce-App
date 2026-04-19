import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { StoreProvider } from './context/StoreContext';

import { ToastContainer } from 'react-toastify';

import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Wishlist from './pages/WishList';
import Checkout from './pages/Checkout';


const App = () => {
  return (
    <StoreProvider>

      <BrowserRouter>

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>

        <Footer />

        <ToastContainer position="top-right" autoClose={1000} />

      </BrowserRouter>

    </StoreProvider>
  );
};

export default App;