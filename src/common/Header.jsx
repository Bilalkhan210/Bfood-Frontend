import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { IoCartSharp, IoMenu, IoClose } from 'react-icons/io5';
import { useAuth } from '../context/Auth';
import { useCart } from '../context/Cart';

const Header = () => {
  const { user, logout } = useAuth();
  const { totalQuantity } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  return (
    <header className="shadow-md lg:px-8 px-5 bg-white relative z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-5">
        {/* Logo */}
        <Link to="/" className="text-3xl text-gray-900 font-semibold">
          <span className="text-orange-500">B</span>
          FOOD
        </Link>

        {/* Desktop Navigation */}
        <nav className="space-x-6 text-md font-medium text-gray-700 hidden lg:flex">
          <Link to="/" className="hover:text-orange-500 transition-colors">Home</Link>
          <Link to="/menu" className="hover:text-orange-500 transition-colors">Menu</Link>
          <Link to="/about" className="hover:text-orange-500 transition-colors">About us</Link>
          <Link to="/contact" className="hover:text-orange-500 transition-colors">Contact us</Link>
        </nav>

        {/* Action Buttons & Mobile Toggle */}
        <div className="flex items-center space-x-5">
          {/* Cart Icon */}
          <Link to="/cart" className="relative">
            <span className="absolute text-white bg-orange-500 rounded-full w-5 h-5 flex justify-center items-center -right-3 -top-3 text-xs">
              {totalQuantity}
            </span>
            <IoCartSharp size={24} className="text-gray-800" />
          </Link>

          {user ? (
            <div className="hidden sm:flex items-center gap-3">
              <Link to="/account/myorder" className="text-sm font-medium text-gray-700 hover:text-orange-500 transition-colors">
                Account
              </Link>
              <button onClick={handleLogout} className="bg-orange-500 hover:bg-gray-950 text-white py-2 px-5 rounded-md transition-all duration-200 text-sm font-medium">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="hidden sm:block bg-orange-500 hover:bg-gray-950 text-white py-2 px-5 rounded-md transition-all duration-200 text-sm font-medium">
              Login
            </Link>
          )}

          {/* Mobile Hamburger Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden text-gray-800 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? <IoClose size={28} /> : <IoMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 py-4 px-5 space-y-4 shadow-lg flex flex-col">
          <Link
            to="/"
            onClick={toggleMenu}
            className="text-gray-700 hover:text-orange-500 font-medium transition-colors"
          >
            Home
          </Link>
          <Link
            to="/menu"
            onClick={toggleMenu}
            className="text-gray-700 hover:text-orange-500 font-medium transition-colors"
          >
            Menu
          </Link>
          <Link
            to="/about"
            onClick={toggleMenu}
            className="text-gray-700 hover:text-orange-500 font-medium transition-colors"
          >
            About us
          </Link>
          <Link
            to="/contact"
            onClick={toggleMenu}
            className="text-gray-700 hover:text-orange-500 font-medium transition-colors"
          >
            Contact us
          </Link>
          {user ? (
            <>
              <Link
                to="/account/myorder"
                onClick={toggleMenu}
                className="sm:hidden text-gray-700 hover:text-orange-500 font-medium transition-colors"
              >
                Account
              </Link>
              <button
                onClick={handleLogout}
                className="sm:hidden w-full bg-orange-500 hover:bg-gray-950 text-white py-2 rounded-md transition-all duration-200 text-sm font-medium mt-2"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={toggleMenu}
              className="sm:hidden w-full bg-orange-500 hover:bg-gray-950 text-white py-2 rounded-md transition-all duration-200 text-sm font-medium mt-2 text-center"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;