import { useState, useEffect } from 'react';
import useProducts from '../hooks/useProducts';
import useFilteredProducts from '../hooks/useFilteredProducts';
import ProductCard from '../components/ProductCard';
import { getCategories } from '../services/api';
import SkeletonCard from '../components/SkeletonCard';

const CategoryCap = (value) =>
  value
    .split(' ')
    .map((word) => (word ? word[0].toUpperCase() + word.slice(1) : word))
    .join(' ');

const Products = () => {

  const { products, loading, error } = useProducts();

  const [categories, setCategories] = useState([]);

  const {
    search,
    setSearch,
    category,
    setCategory,
    priceRange,
    setPriceRange,
    sortBy,
    setSortBy,
    filteredProducts,
  } = useFilteredProducts(products);

  useEffect(() => {

    getCategories().then(cts => setCategories(cts));

  }, []);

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

    <div className="container mx-auto px-4 py-8">

      <h1 className="text-3xl font-bold mb-6">Our Products</h1>

      {/* Search */}
       
      <div className="mb-6">

        <input
          type="text"
          placeholder="Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

      </div>

      {/* Filters and Sorting */}

      <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">

        <div className="flex gap-4">

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="All">All Categories</option>
            {categories.map(ctg => (
              <option key={ctg} value={ctg}>{CategoryCap(ctg)}</option>
            ))}
          </select>

          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="All">All Prices</option>
            <option value="0-100">$0 - $100</option>
            <option value="100-500">$100 - $500</option>
            <option value="500-1000">$500 - $1000</option>
            <option value="1000-">$1000+</option>
          </select>

        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="default">Sort by: Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Rating</option>
        </select>

      </div>

      {/* Product Cards */}

      {filteredProducts.length === 0 ? (
        <p className="text-center text-gray-500">No Products Found ! 😕</p>
      ) 
      : 
      (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredProducts.map(product => (

            <ProductCard key={product.id} product={product} />

          ))}

        </div>

      )}

    </div>

  );
};

export default Products;