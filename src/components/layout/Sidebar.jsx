import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaArrowLeft, FaSearch } from 'react-icons/fa';

function Sidebar({ products, searchTerm, setSearchTerm }) {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <aside className="fixed w-72 h-screen bg-stone-800 text-white shadow-xl overflow-y-auto">
      <div className="p-6">
        <div className="mb-8 pb-4 border-b border-amber-700">
          <h2 className="text-2xl font-bold text-amber-400 flex items-center gap-2">
            Coffee Shop
          </h2>
          <p className="text-sm text-stone-300 mt-1">Your daily brew</p>
        </div>
        <div className="mb-8">
          <h3 className="text-xs uppercase tracking-wider text-amber-400 font-semibold mb-3">Navigation</h3>
          <ul className="space-y-2">
            <li>
              <Link
                to="/"
                className={`block py-2 px-3 rounded-lg transition-all duration-200 flex items-center gap-2 ${
                  isActive('/') 
                    ? 'bg-amber-600 text-white' 
                    : 'hover:bg-stone-700 hover:translate-x-1'
                }`}
              >
                <FaArrowLeft /> Back to Home
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs uppercase tracking-wider text-amber-400 font-semibold mb-3 flex items-center gap-2">
            <FaSearch /> Search
          </h3>
          <div className="relative">
            <input
              type="text"
              placeholder="Search coffee..."
              className="w-full p-2 pl-8 bg-stone-700 border border-stone-600 rounded-lg text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <FaSearch className="absolute left-2 top-2.5 text-stone-400" size={14} />
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;