import useProducts from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import { Link } from 'react-router-dom';

const Home = () => {

  const { products, loading, error } = useProducts();

  if (loading) 
    return (

      <div className="container mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {[...Array(6)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}

      </div>

    );

  if (error) 
    return <div className="text-center mt-10 text-red-500">Error: {error} ⚠️</div>;

  return (

    <>
      {/* Hero Section */}

      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 py-16">

        <div className="container mx-auto px-4 text-center">

          <h1 className="text-5xl font-bold text-gray-800 mb-4">Welcome To ShopHub</h1>

          <p className="text-xl text-gray-600 mb-8">Discover Amazing Products At Great Prices</p>
          
          <Link
            to="/products"
            className="bg-indigo-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-indigo-700 transition shadow-lg"
          >
            Shop Now
          </Link>

        </div>

      </div>

      {/* Featured Products */}

      <div className="container mx-auto px-4 py-12">

        <h2 className="text-3xl font-bold text-center mb-8">Featured Products</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">


          {products.slice(0, 6).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}

        </div>

      </div>
      
    </>

  );
};

export default Home;