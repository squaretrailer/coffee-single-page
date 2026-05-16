import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById, updateProduct, deleteProduct } from '../services/Productservice';
import { FaEdit, FaSave, FaTrash, FaArrowLeft, FaTimes } from 'react-icons/fa';
import ConfirmModal from '../components/ConfirmModal';

function Coffee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [editPrice, setEditPrice] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    const data = await getProductById(parseInt(id));
    setProduct(data);
    setEditPrice(data?.price.toString() || '');
  };

  const handlePriceUpdate = async () => {
    const updated = { ...product, price: parseFloat(editPrice) };
    await updateProduct(updated);
    setProduct(updated);
    setIsEditing(false);
  };

  const handleDeleteClick = () => {
    setShowConfirm(true);
  };

  const handleConfirmDelete = async () => {
    await deleteProduct(product.id);
    navigate('/shop');
  };

  if (!product) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-6 mt-10">
      <button onClick={() => navigate(-1)} className="text-amber-700 hover:underline mb-4 inline-flex items-center gap-2">
        <FaArrowLeft /> Back
      </button>
      <h2 className="text-3xl font-bold mb-2">{product.name}</h2>
      <p className="text-gray-500 mb-1">Origin: {product.origin}</p>
      <img
        src="https://images.unsplash.com/photo-1559056199-5a47f60c5053?w=300"
        alt={product.name}
        className="w-full max-h-80 object-cover rounded-xl my-4"
      />
      <p className="text-gray-700 mb-4">{product.description}</p>

      <div className="flex items-center gap-3 flex-wrap mt-4">
        {isEditing ? (
          <>
            <input
              type="number"
              step="0.01"
              value={editPrice}
              onChange={(e) => setEditPrice(e.target.value)}
              className="border rounded-lg px-3 py-1 w-28"
            />
            <button onClick={handlePriceUpdate} className="bg-green-600 text-white px-4 py-1 rounded-full hover:bg-green-700 flex items-center gap-2">
              <FaSave /> Save
            </button>
            <button onClick={() => setIsEditing(false)} className="bg-gray-400 text-white px-4 py-1 rounded-full hover:bg-gray-500 flex items-center gap-2">
              <FaTimes /> Cancel
            </button>
          </>
        ) : (
          <>
            <h3 className="text-2xl font-bold text-amber-800">${product.price}</h3>
            <button onClick={() => setIsEditing(true)} className="bg-amber-600 text-white px-4 py-1 rounded-full hover:bg-amber-700 flex items-center gap-2">
              <FaEdit /> Edit Price
            </button>
          </>
        )}
        <button onClick={handleDeleteClick} className="bg-red-600 text-white px-4 py-1 rounded-full hover:bg-red-700 flex items-center gap-2">
          <FaTrash /> Delete Product
        </button>
      </div>

      <ConfirmModal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Product"
        message={`Are you sure you want to delete "${product.name}"? This action cannot be undone.`}
      />
    </div>
  );
}

export default Coffee;