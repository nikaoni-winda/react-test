import '../App.css'
import { Link } from 'react-router-dom'

import { FaSearch } from "react-icons/fa";
import { CiShoppingCart } from "react-icons/ci";
import { IoPersonCircleOutline } from "react-icons/io5";

const Navbar = () => {
  return (
    <nav className="w-full border-b border-gray-200 bg-white">
      <div className="flex items-center px-6 py-3 gap-6">
        
        <div className="flex items-center gap-4">
          <h1 className="text-green-600 text-2xl font-bold cursor-pointer">
            <Link to="/">Cartpedia</Link>
          </h1>

          <button className="text-sm text-gray-700 cursor-pointer hover:text-green-600">
            Kategori
          </button>
        </div>

        <div className="flex flex-1 items-center border border-gray-300 rounded-lg px-3 py-2">
          <FaSearch className="text-gray-400 text-sm" />
          <input
            type="text"
            placeholder="Cari di Cartpedia"
            className="ml-2 w-full outline-none text-sm"
          />
        </div>

        <div className="flex items-center gap-3">
          <CiShoppingCart className="text-3xl cursor-pointer border-r border-gray-300 pr-2"/>

          <button className="px-4 py-1.5 rounded-lg text-sm border border-green-600 text-green-600 hover:bg-green-50">
            <Link to="/login">Masuk</Link>
          </button>

          <button className="px-4 py-1.5">
            <Link to="/profile"><IoPersonCircleOutline className="text-4xl cursor-pointer"/></Link>
          </button>

          
        </div>

      </div>
    </nav>
  );
};

export default Navbar;

