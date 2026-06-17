import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Wishlist() {
  const { wishlistItems, toggleWishlist, addToCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="text-center">
          <Heart size={48} className="text-beige mx-auto mb-6" />
          <h2 className="font-display text-3xl text-warm-black mb-4">Your wishlist is empty</h2>
          <p className="text-warm-gray text-sm mb-8">Save your favourite pieces to come back to them later.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/women" className="inline-flex items-center gap-2 bg-warm-black text-white text-xs tracking-widest px-8 py-4 hover:bg-warm-gray transition-colors">
              WOMEN <ArrowRight size={14} />
            </Link>
            <Link to="/men" className="inline-flex items-center gap-2 border border-warm-black text-warm-black text-xs tracking-widest px-8 py-4 hover:bg-warm-black hover:text-white transition-colors">
              MEN <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}>
          <div className="flex justify-between items-center mb-10">
            <h1 className="font-display text-4xl text-warm-black">Wishlist</h1>
            <span className="text-sm text-warm-gray">{wishlistItems.length} {wishlistItems.length === 1 ? 'piece' : 'pieces'}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {wishlistItems.map((item, i) => (
              <motion.div key={item.product.id}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, ease: [0.25, 0.1, 0.25, 1] as const }}
                className="group relative">
                <button onClick={() => toggleWishlist(item.product)}
                  className="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur-sm hover:bg-white transition-colors">
                  <X size={14} className="text-warm-black" />
                </button>
                <Link to={`/product/${item.product.id}`}>
                  <div className="overflow-hidden bg-beige aspect-[3/4] mb-4">
                    <img src={item.product.images[0]} alt={item.product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                </Link>
                <p className="text-sm font-medium text-warm-black mb-1">{item.product.name}</p>
                <p className="text-sm text-warm-gray mb-3">${item.product.price}</p>
                <button onClick={() => addToCart(item.product, item.product.sizes[0], item.product.colors[0])}
                  className="w-full border border-warm-black text-warm-black text-xs tracking-widest py-3 flex items-center justify-center gap-2 hover:bg-warm-black hover:text-white transition-colors">
                  <ShoppingBag size={14} /> ADD TO BAG
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
