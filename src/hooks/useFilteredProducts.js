import { useState, useMemo } from 'react';

// Filtering, Sorting, Searching Handling Hook :-

const useFilteredProducts = (allProducts) => {

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [sortBy, setSortBy] = useState('default');



  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    // title searching :-

     
    if (search) {
      result = result.filter(p =>

        p.title.toLowerCase().includes(search.toLowerCase())

      );
    }

    if (category !== 'All')
        result = result.filter(p => p.category === category);


    if (priceRange !== 'All') {

      const [min, max] = priceRange.split('-').map(Number);

        result = result.filter(p =>

            max ? p.price >= min && p.price <= max : p.price >= min
        );
    }

    // Sort

    switch (sortBy) {

      case 'price-asc': 
        return result.sort((a, b) => a.price - b.price);

      case 'price-desc': 
        return result.sort((a, b) => b.price - a.price);

      case 'rating': 
        return result.sort((a, b) => b.rating.rate - a.rating.rate);

      default: 
        return result.sort((a, b) => a.id - b.id);

    };

  }, [allProducts, search,  category, priceRange, sortBy]);

  return {

    search, 
    setSearch,
    category, 
    setCategory,
    priceRange, 
    setPriceRange,
    sortBy, 
    setSortBy,
    filteredProducts,

  };
};

export default useFilteredProducts;