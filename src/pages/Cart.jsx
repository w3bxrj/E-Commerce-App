import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
import { FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';

const Cart = () => {

  const { cartItems, removeFromCart, updateQuantity } = useContext(StoreContext);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cartItems.length === 0) {

    return (

      <div className="container mx-auto px-4 py-8 text-center">

        <h2 className="text-2xl font-bold mb-4">Your Cart is Empty ! 😕</h2>

        <Link to="/products" className="text-indigo-600 underline">Continue Shopping 😃</Link>

      </div>

    );
  }

  return (

    <div className="container mx-auto px-4 py-8">

      <h1 className="text-3xl font-bold mb-6">Shopping Cart 🛒</h1>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="md:col-span-2">

          {cartItems.map(item => (

            <div key={item.id} className="flex flex-col sm:flex-row justify-between items-center border-b py-4">

              <div className="flex items-center gap-4 w-full sm:w-2/3">

                <img src={item.image} alt={item.title} className="w-16 h-16 object-contain bg-gray-50 rounded" />

                <div>

                  <h3 className="font-semibold">{item.title}</h3>

                  <p className="text-gray-600">${item.price}</p>

                </div>

              </div>
            
              <div className="flex items-center gap-4 mt-2 sm:mt-0">

                <div className="flex items-center gap-2">

                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-1 border rounded hover:bg-gray-100"
                  >
                    <FiMinus />
                  </button>

                  <span className="w-8 text-center">{item.quantity}</span>

                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-1 border rounded hover:bg-gray-100"
                  >
                    <FiPlus />
                  </button>

                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <FiTrash2 />
                </button>

              </div>

            </div>

          ))}

        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 h-fit">

          <h2 className="text-xl font-bold mb-4">Order Summary 💭</h2>

          <div className="space-y-2">

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold">${total.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="border-t pt-2 mt-2">
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-indigo-600">${total.toFixed(2)}</span>
              </div>
            </div>

          </div>

          <Link
            to="/checkout"
            className="block text-center bg-indigo-600 text-white py-3 rounded-lg mt-6 hover:bg-indigo-700 transition"
          >
            Proceed to Checkout
          </Link>

        </div>

      </div>

    </div>
    
  );
};

export default Cart;