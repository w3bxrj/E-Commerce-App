import axios from 'axios';

// Dummy - API

const URL = 'https://fakestoreapi.com';

const api = axios.create({
  baseURL: URL,
});

// Products Fetching 

const getProducts = async () => {
  const res = await api.get('/products');
  return res.data;
};

// Single Product Fetching by ID

const getProductById = async (id) => {
  const res = await api.get(`/products/${id}`);
  return res.data;
};

// Categories Fetching

const getCategories = async () => {
  const res = await api.get('/products/categories');
  return res.data;
};

export { getProducts, getProductById, getCategories };