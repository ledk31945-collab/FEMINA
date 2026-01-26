import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Navbar = () => {
  const navigate = useNavigate();
  const { getItemsCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/category/all?search=${searchTerm}`);
    }
  };

  return (
    <nav className="glass sticky top-0 z-50 border-b border-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3" data-testid="logo-link">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center text-white font-bold text-xl">
              FG
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-pink-400 bg-clip-text text-transparent" style={{ fontFamily: 'Playfair Display, serif' }}>
              Femina Glow
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-pink-600 transition-colors font-medium" data-testid="nav-home">
              الرئيسية
            </Link>
            <Link to="/category/all" className="text-gray-700 hover:text-pink-600 transition-colors font-medium" data-testid="nav-products">
              المنتجات
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-pink-600 transition-colors font-medium" data-testid="nav-about">
              من نحن
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-pink-600 transition-colors font-medium" data-testid="nav-contact">
              تواصل معنا
            </Link>
          </div>

          {/* Search & Cart */}
          <div className="hidden md:flex items-center space-x-4">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="ابحث..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10 rounded-full bg-white border-gray-200 focus:border-pink-300"
                data-testid="search-input"
              />
            </form>
            
            <Link to="/cart" className="relative" data-testid="cart-button">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="w-6 h-6 text-gray-700" />
                {getItemsCount() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center" data-testid="cart-count">
                    {getItemsCount()}
                  </span>
                )}
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <Link to="/cart" className="relative" data-testid="mobile-cart-button">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="w-6 h-6 text-gray-700" />
                {getItemsCount() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {getItemsCount()}
                  </span>
                )}
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="mobile-menu-button"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-pink-100" data-testid="mobile-menu">
            <form onSubmit={handleSearch} className="mb-4 relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="ابحث..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10 rounded-full bg-white border-gray-200"
              />
            </form>
            <div className="space-y-2">
              <Link
                to="/"
                className="block px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                الرئيسية
              </Link>
              <Link
                to="/category/all"
                className="block px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                المنتجات
              </Link>
              <Link
                to="/about"
                className="block px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                من نحن
              </Link>
              <Link
                to="/contact"
                className="block px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                تواصل معنا
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;