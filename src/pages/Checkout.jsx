import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';

import { yupResolver } from '@hookform/resolvers/yup';

import * as yup from 'yup';

import { toast } from 'react-toastify';

import { StoreContext } from '../context/StoreContext';


// Validation :-


const schema = yup.object({

  name: yup.string().required('Name is Required'),

  email: yup.string().email('Invalid Email').required('Email is Required'),

  address: yup.string().required('Address is Required'),

});

const Checkout = () => {

  const { cartItems, clearCart } = useContext(StoreContext);

  const navigate = useNavigate();

  const {

    register,
    handleSubmit,
    formState: { errors },

  } = useForm({

    resolver: yupResolver(schema),

  });

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const tax = total * 0.1;

  const grandTotal = total + tax;


  const onSubmit = (data) => {

    console.log(data, cartItems);

    toast.success('Order Placed ! 😃');

    clearCart();

    navigate('/');
  };


  if (cartItems.length === 0) {

    navigate('/cart');

    return null;
  }

  return (

    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      <div className="grid md:grid-cols-2 gap-8">

        <div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            <div>

              <label className="block text-sm font-medium mb-1">Full Name</label>

              <input
                {...register('name')}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}

            </div>

            <div>

              <label className="block text-sm font-medium mb-1">Email</label>

              <input
                {...register('email')}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}

            </div>

            <div>

              <label className="block text-sm font-medium mb-1">Address</label>

              <textarea
                {...register('address')}
                rows="3"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>}

            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Place Order
            </button>

          </form>

        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 h-fit">

          <h2 className="text-xl font-bold mb-4">Order Summary</h2>

          {cartItems.map(item => (
            <div key={item.id} className="flex justify-between text-sm mb-2">
              <span>{item.title} (x{item.quantity})</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>

            </div>

          ))}

          <div className="border-t mt-4 pt-2">

            <div className="flex justify-between mb-2">

              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>

            </div>

            <div className="flex justify-between mb-2">

              <span>Tax (10%)</span>
              <span>${tax.toFixed(2)}</span>

            </div>

            <div className="flex justify-between font-bold text-lg">

              <span>Total</span>
              <span className="text-indigo-600">${grandTotal.toFixed(2)}</span>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
};

export default Checkout;