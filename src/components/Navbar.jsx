import { Link } from 'react-router-dom';
import { useContext, useState } from 'react';

import { StoreContext } from '../context/StoreContext';

import { FiShoppingCart, FiHeart, FiHome, FiGrid, FiCheckSquare, FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {

  const { cartItems, wishlistItems } = useContext(StoreContext);

  const [menuOpen, setMenuOpen] = useState(false);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (

    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg sticky top-0 z-50">

      <div className="container mx-auto px-4 py-3 flex justify-between items-center">

        <Link to="/" className="text-2xl font-bold text-white hover:text-indigo-200 transition">
          ShopHub
        </Link>

        <div className="hidden md:flex space-x-6">

          <Link to="/" className="flex items-center gap-1 text-white hover:text-indigo-200 transition">
            <FiHome /> Home
          </Link>

          <Link to="/products" className="flex items-center gap-1 text-white hover:text-indigo-200 transition">
            <FiGrid /> Products
          </Link>

          <Link to="/wishlist" className="relative flex items-center gap-1 text-white hover:text-indigo-200 transition">
            <FiHeart />
            Wishlist
            {wishlistItems.length > 0 && (
              <span className="absolute -top-2 -right-4 bg-red-300 text-red-900 text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          <Link to="/cart" className="relative flex items-center gap-1 text-white hover:text-indigo-200 transition">
            <FiShoppingCart />
            Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-4 bg-white text-indigo-600 text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </Link>

          <Link to="/checkout" className="flex items-center gap-1 text-white hover:text-indigo-200 transition">
            <FiCheckSquare /> Checkout
          </Link>

        </div>

        {/* Button 4 Smart-Phone*/}

        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

      </div>

      {menuOpen && (

        <div className="md:hidden flex flex-col px-4 pb-4 space-y-3">

          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 text-white hover:text-indigo-200 transition py-1"
          >
            <FiHome /> Home
          </Link>

          <Link
            to="/products"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 text-white hover:text-indigo-200 transition py-1"
          >
            <FiGrid /> Products
          </Link>

          <Link
            to="/wishlist"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 text-white hover:text-indigo-200 transition py-1"
          >
            <FiHeart />
            Wishlist
            {wishlistItems.length > 0 && (
              <span className="ml-1 bg-red-300 text-red-900 text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 text-white hover:text-indigo-200 transition py-1"
          >
            <FiShoppingCart />
            Cart
            {cartCount > 0 && (
              <span className="ml-1 bg-white text-indigo-600 text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            to="/checkout"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 text-white hover:text-indigo-200 transition py-1"
          >
            <FiCheckSquare /> Checkout
          </Link>

        </div>

      )}

    </nav>
  );
};

export default Navbar;