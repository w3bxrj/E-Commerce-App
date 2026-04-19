import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect, useContext } from 'react';

import { getProductById } from '../services/api';

import { StoreContext } from '../context/StoreContext';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { FiShoppingCart, FiHeart, FiPlus, FiMinus } from 'react-icons/fi';

const FALLBACK_IMAGE = 'https://placehold.co/600x600?text=No+Image';

const ProductDetails = () => {

  const { id } = useParams();

  const navigate = useNavigate();

  const { addToCart, toggleWishlist, isInWishlist } = useContext(StoreContext);

  const [product, setProduct] = useState(null);

  const [loading, setLoading] = useState(true);

  const [qty, setQty] = useState(1);



  useEffect(() => {

    getProductById(id)

      .then(data => setProduct(data))

      .catch(err => console.log(err))

      .finally(() => setLoading(false));
  }, [id]);

  if (loading)
     return <div className="text-center mt-10">Loading...🔃</div>;

  if (!product) 
    return <div className="text-center mt-10">Product Not Found ! 😕</div>;

  const inWishlist = isInWishlist(product.id);

  // Handles DIff API Img

  const images = [
    ...(Array.isArray(product.images) ? product.images : []),
    product.image,
    product.thumbnail,
  ].filter(Boolean);

  const displayImages = images.length > 0 ? images : [FALLBACK_IMAGE];

  return (

    <div className="container mx-auto px-4 py-8">

      <button onClick={() => navigate(-1)} className="mb-4 text-indigo-600">&larr; Go Back</button>

      <div className="grid md:grid-cols-2 gap-8">

          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            className="rounded-lg shadow-md"
          >

            {displayImages.map((img, idx) => (

              <SwiperSlide key={idx}>
                <img
                  src={img}
                  alt={product.title}
                  className="w-full h-96 object-contain"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                />
              </SwiperSlide>

            ))}

          </Swiper>

        <div>

          <h1 className="text-3xl font-bold mb-2">{product.title}</h1>

          <p className="text-gray-600 mb-2">{product.category}</p>

          <div className="flex items-center mb-4">

            <span className="text-yellow-500">★</span>

            <span className="ml-1">{product.rating.rate} ({product.rating.count} reviews)</span>

          </div>
          
          <p className="text-2xl font-bold text-indigo-600 mb-4">${product.price}</p>

          <p className="text-gray-700 mb-6">{product.description}</p>

          {/* Quantity Selector */}

          <div className="flex items-center gap-3 mb-6">

            <button
              onClick={() => setQty(q => Math.max(1, q - 1))}
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
            >
              <FiMinus />
            </button>

            <span className="w-8 text-center font-semibold">{qty}</span>

            <button
              onClick={() => setQty(q => q + 1)}
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
            >
              <FiPlus />
            </button>

          </div>

          <div className="flex gap-4">

            <button
              onClick={() => addToCart(product, qty)}
              className="bg-orange-500 text-white px-6 py-2 rounded flex items-center gap-2 hover:bg-orange-600"
            >

              <FiShoppingCart /> Add to Cart

            </button>


            <button
              onClick={() => toggleWishlist(product)}
              className={`px-6 py-2 rounded flex items-center gap-2 transition ${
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

    </div>
  );
};

export default ProductDetails;