import { useState, useEffect } from 'react';
import { getProducts, addProduct, updateProduct, deleteProduct } from '../services/Productservice';

export function Useproducts(refreshTrigger = 0) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      setProducts(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [refreshTrigger]);

  const createProduct = async (newProduct) => {
    const added = await addProduct(newProduct);
    setProducts(prev => [...prev, added]);
    return added;
  };

  const updateProductPrice = async (updatedProduct) => {
    const updated = await updateProduct(updatedProduct);
    setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
    return updated;
  };

  const removeProduct = async (id) => {
    await deleteProduct(id);
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return { products, loading, error, createProduct, updateProductPrice, removeProduct, refreshProducts: loadProducts };
}