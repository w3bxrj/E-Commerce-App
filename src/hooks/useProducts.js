import { useState, useEffect } from 'react';
import { getProducts } from '../services/api';

// Custom - Hook for products Fetching and Error Handling :-

const useProducts = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    const fetchData = async () => {

      try {

        const data = await getProducts();
        setProducts(data);

      } catch (err) {

        setError(err.message);

      } finally {

        setLoading(false);
      }
    };

    fetchData();

  }, []);

  return { products, loading, error };
};

export default useProducts;