import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaEye, FaTrash } from 'react-icons/fa';
import ConfirmModal from './ConfirmModal';

function Coffeecard({ product, onDelete }) {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDeleteClick = () => {
    setShowConfirm(true);
  };

  const handleConfirmDelete = () => {
    onDelete(product.id);
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-md overflow-hidden relative">
        <img
          src="https://images.unsplash.com/photo-1559056199-5a47f60c5053?w=150"
          alt={product.name}
          className="w-full h-40 object-cover"
        />
        <div className="p-4 text-center">
          <h3 className="text-xl font-semibold">{product.name}</h3>
          <p className="text-sm text-gray-600">{product.origin}</p>
          <p className="text-amber-700 font-bold mt-1">${product.price}</p>
          <div className="flex justify-center gap-3 mt-3">
            <Link
              to={`/product/${product.id}`}
              className="bg-stone-700 text-white px-3 py-1 rounded-full text-sm hover:bg-stone-800 flex items-center gap-1"
            >
              <FaEye size={12} /> View
            </Link>
            <button
              onClick={handleDeleteClick}
              className="bg-red-600 text-white px-3 py-1 rounded-full text-sm hover:bg-red-700 flex items-center gap-1"
            >
              <FaTrash size={12} /> Delete
            </button>
          </div>
        </div>
      </div>
      <ConfirmModal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Product"
        message={`Are you sure you want to delete "${product.name}"? This action cannot be undone.`}
      />
    </>
  );
}

export default Coffeecard;