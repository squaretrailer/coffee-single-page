import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaShopify, FaUserCog } from 'react-icons/fa';

function Header({ openModal }) {
  return (
    <header className="bg-stone-800 text-white py-4 px-6 flex justify-between items-center">
      <div>
        <Link to="/" className="hover:text-amber-400 text-lg flex items-center gap-2">
          <FaHome /> Home
        </Link>
      </div>
      <div>
        <Link to="/shop" className="hover:text-amber-400 text-lg flex items-center gap-2">
          <FaShopify /> Shop
        </Link>
      </div>
      <div>
        <button onClick={openModal} className="hover:text-amber-400 text-lg flex items-center gap-2">
          <FaUserCog /> AdminPortal
        </button>
      </div>
    </header>
  );
}

export default Header;