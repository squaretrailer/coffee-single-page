import React, { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Coffeecard from '../components/Coffeecard';
import { Useproducts } from '../hooks/Useproducts';
import { FaCoffee } from 'react-icons/fa';

function Shop({ refreshTrigger }) {
  const [searchTerm, setSearchTerm] = useState('');
  const { products, loading, removeProduct } = Useproducts(refreshTrigger);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="p-6">Loading products...</div>;

  return (
    <div className="flex">
      <Sidebar products={products} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <main className="ml-72 p-6 flex-1">
        <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
          <FaCoffee className="text-amber-600" /> Our Coffee Collection
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <Coffeecard key={product.id} product={product} onDelete={removeProduct} />
            ))
          ) : (
            <p className="col-span-full text-center">No products found.</p>
          )}
        </div>
      </main>
    </div>
  );
}

export default Shop;