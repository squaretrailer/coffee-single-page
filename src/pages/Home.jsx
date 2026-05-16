import React, { useState, useEffect } from 'react';
import { getStoreInfo } from '../services/Productservice';
import { FaCoffee, FaPhoneAlt } from 'react-icons/fa';

function Home() {
  const [store, setStore] = useState(null);

  useEffect(() => {
    getStoreInfo().then(setStore);
  }, []);

  if (!store) return <div className="p-6 text-center">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 mt-10">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl">
        <div className="bg-gradient-to-r from-amber-700 to-amber-500 px-8 py-6">
          <h1 className="text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
            <FaCoffee /> {store.name}
          </h1>
          <div className="w-16 h-1 bg-amber-200 mt-2 rounded-full"></div>
        </div>
        <div className="p-8">
          <p className="text-xl text-gray-700 leading-relaxed mb-6">
            {store.description}
          </p>
          <div className="border-t border-gray-100 pt-5 mb-6 flex items-center gap-2 text-gray-600">
            <FaPhoneAlt className="text-amber-700" />
            <span className="font-semibold text-amber-700">Contact</span>
            <span className="text-gray-500">•</span>
            <span>{store.phone_number}</span>
          </div>
          <div className="bg-amber-50/50 p-5 rounded-xl border-l-4 border-amber-500">
            <p className="text-gray-700 leading-relaxed">
              We offer the finest coffee from around the world. Browse our shop to find your perfect roast.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;