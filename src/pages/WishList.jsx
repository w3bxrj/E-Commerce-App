import { useContext } from 'react';
import { Link } from 'react-router-dom';

import { StoreContext } from '../context/StoreContext';

import { FiTrash2, FiShoppingCart } from 'react-icons/fi';

const Wishlist = () => {

  const { wishlistItems, removeFromWishlist, addToCart } = useContext(StoreContext);

  if (wishlistItems.length === 0) {

    return (

      <div className="container mx-auto px-4 py-8 text-center">

        <h2 className="text-2xl font-bold mb-4">Your WishList is Empty 😕</h2>

        <Link to="/products" className="text-indigo-600 underline">Browse Products</Link>

      </div>

    );

  }

  return (

    <div className="container mx-auto px-4 py-8">

      <h1 className="text-3xl font-bold mb-6">My WishList 🌠</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {wishlistItems.map(product => (

          <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden">

            <Link to={`/products/${product.id}`}>

              <img src={product.image} alt={product.title} className="w-full h-48 object-contain p-4" />

            </Link>

            <div className="p-4">

              <Link to={`/products/${product.id}`}>
                <h2 className="text-lg font-semibold truncate">{product.title}</h2>
              </Link>

              <p className="text-gray-600">${product.price}</p>

              <div className="flex justify-between mt-4">

                <button
                  onClick={() => addToCart(product)}
                  className="bg-orange-500 text-white px-3 py-1 rounded flex items-center gap-1 hover:bg-orange-600 transition"
                >

                  <FiShoppingCart /> Add to Cart

                </button>

                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="border border-red-300 text-red-600 px-3 py-1 rounded flex items-center gap-1 hover:bg-red-50 transition"
                >

                  <FiTrash2 /> Remove

                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
};

export default Wishlist;