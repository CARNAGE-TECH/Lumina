import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, Search, User, ShoppingBag, Heart, Menu, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { products } from '../../data/products';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { cartCount, wishlistItems } = useCart();
  const { currentUser, logOut } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setSearchTerm('');
  }, [location]);

  const searchResults = searchTerm.trim()
    ? products.filter(product => {
        const query = searchTerm.trim().toLowerCase();
        return (
          product.name.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          product.colors.some(color => color.toLowerCase().includes(query)) ||
          product.description.toLowerCase().includes(query)
        );
      }).slice(0, 5)
    : [];

  const links = [
    { label: 'New In', path: '/women' },
    { label: 'Women', path: '/women' },
    { label: 'Men', path: '/men' },
    { label: 'Collections', path: '/accessories' },
    { label: 'About', path: '/about' },
  ];

  return (
    <>
      {/* Announcement Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-warm-black text-white text-center py-2 text-xs tracking-widest">
        FREE SHIPPING ON ORDERS OVER $150
      </div>

      {/* Navbar */}
      <nav className={`fixed top-8 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="font-display text-2xl tracking-widest text-warm-black">
            LUMINA
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.map(link => (
              <Link key={link.label} to={link.path}
                className={`text-xs tracking-widest transition-colors hover:text-warm-gray ${
                  location.pathname === link.path ? 'text-warm-black border-b border-warm-black' : 'text-warm-black'
                }`}>
                {link.label.toUpperCase()}
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-3 md:gap-4 min-w-0">
            <button onClick={() => setSearchOpen(!searchOpen)}
              className="hover:text-warm-gray transition-colors">
              <Search size={18} />
            </button>
            {currentUser ? (
              <Link
                to="/account"
                className="hidden md:flex items-center gap-2 text-xs tracking-widest hover:text-warm-gray transition-colors max-w-44"
                title="Account">
                <User size={18} />
                <span className="truncate">{currentUser.displayName || currentUser.email}</span>
              </Link>
            ) : (
              <Link to="/login" className="hover:text-warm-gray transition-colors hidden md:block">
                <User size={18} />
              </Link>
            )}
            <Link to="/wishlist" className="hover:text-warm-gray transition-colors relative hidden md:block">
              <Heart size={18} />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-warm-black text-white text-xs rounded-full flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>
            <Link to="/cart" className="hover:text-warm-gray transition-colors relative">
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-warm-black text-white text-xs rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}
              className="border-t border-beige overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center gap-4">
                <Search size={16} className="text-warm-gray" />
                <input
                  autoFocus
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  placeholder="Search for pieces..."
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-warm-gray" />
                <button onClick={() => setSearchOpen(false)} className="text-warm-gray hover:text-warm-black">
                  <X size={16} />
                </button>
              </div>
              {searchTerm.trim() && (
                <div className="max-w-7xl mx-auto px-4 md:px-8 pb-5">
                  {searchResults.length > 0 ? (
                    <div className="grid gap-3">
                      {searchResults.map(product => (
                        <Link
                          key={product.id}
                          to={`/product/${product.id}`}
                          className="flex items-center gap-4 hover:bg-cream transition-colors p-2">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="h-16 w-12 object-cover bg-beige" />
                          <div>
                            <p className="text-sm text-warm-black">{product.name}</p>
                            <p className="text-xs text-warm-gray capitalize">{product.category} / ${product.price}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-warm-gray py-3">No products found for "{searchTerm}".</p>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, x: '100%' }} animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }} transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-white pt-24 px-8">
            <div className="flex flex-col gap-6">
              {links.map(link => (
                <Link key={link.label} to={link.path}
                  className="font-display text-3xl text-warm-black hover:text-warm-gray transition-colors">
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-6 mt-8">
                <Link to={currentUser ? '/account' : '/login'} className="text-xs tracking-widest text-warm-gray hover:text-warm-black">ACCOUNT</Link>
                <Link to="/wishlist" className="text-xs tracking-widest text-warm-gray hover:text-warm-black">WISHLIST</Link>
                <Link to="/cart" className="text-xs tracking-widest text-warm-gray hover:text-warm-black">BAG</Link>
              </div>
              {currentUser && (
                <button type="button" onClick={logOut} className="flex items-center gap-2 text-xs tracking-widest text-warm-gray hover:text-warm-black">
                  <LogOut size={14} /> SIGN OUT
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
