import { useContext } from 'react';

import { Link } from 'react-router-dom';

import { StoreContext } from '../context/StoreContext';

import { FiShoppingCart, FiHeart } from 'react-icons/fi';

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useContext(StoreContext);

  const inWishlist = isInWishlist(product.id);

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">

      <Link to={`/products/${product.id}`}>

        <img
          src={product.image}
          alt={product.title}
          className="w-full h-48 object-contain p-4 bg-gray-50"
        />

      </Link>

      <div className="p-4">

        <Link to={`/products/${product.id}`}>

          <h2 className="text-lg font-semibold truncate text-gray-800 hover:text-indigo-600">{product.title}</h2>

        </Link>

        <div className="flex items-center justify-between mt-2">
          <p className="text-2xl font-bold text-indigo-600">${product.price}</p>
          <div className="flex items-center">
            <span className="text-yellow-500">★</span>
            <span className="ml-1 text-sm text-gray-600">{product.rating.rate}</span>
          </div>
        </div>

        <div className="flex justify-between mt-4 gap-2">

          <button
            onClick={() => addToCart(product)}
            className="flex-1 bg-orange-500 text-white px-3 py-2 rounded-lg flex items-center justify-center gap-1 hover:bg-orange-600 transition"
          >
            <FiShoppingCart /> Add
          </button>

          <button
            onClick={() => toggleWishlist(product)}
            className={`flex-1 px-3 py-2 rounded-lg flex items-center justify-center gap-1 transition ${
              inWishlist
                ? 'border border-red-200 bg-red-50 text-red-600 hover:bg-red-100'
                : 'border border-gray-300 hover:bg-gray-100'
            }`}
          >
            <FiHeart className={inWishlist ? 'fill-current' : ''} /> Wishlist
          </button>

        </div>

      </div>

    </div>
  );
};

export default ProductCard;