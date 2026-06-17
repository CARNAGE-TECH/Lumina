import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

export default function Accessories() {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const accessoryProducts = products.filter(p => p.category === 'accessories');

  return (
    <div className="min-h-screen bg-ivory">
      <div className="relative h-64 md:h-80 bg-beige flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="text-center">
          <p className="text-xs tracking-widest text-warm-gray mb-3">COLLECTION</p>
          <h1 className="font-display text-5xl md:text-6xl text-warm-black">Accessories</h1>
          <p className="text-sm text-warm-gray mt-4">The finishing touch to every look</p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4">
        <p className="text-xs text-warm-gray">
          <Link to="/" className="hover:text-warm-black transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-warm-black">Accessories</span>
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {accessoryProducts.map((product, i) => (
            <motion.div key={product.id}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: [0.25, 0.1, 0.25, 1] as const }}
              className="group"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}>
              <Link to={`/product/${product.id}`}>
                <div className="relative overflow-hidden bg-beige aspect-[3/4] mb-4">
                  <img
                    src={hoveredId === product.id && product.images[1] ? product.images[1] : product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  {product.isNew && <span className="absolute top-3 left-3 text-xs tracking-widest bg-warm-black text-white px-2 py-1">NEW</span>}
                  <button onClick={(e) => { e.preventDefault(); toggleWishlist(product); }}
                    className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm hover:bg-white transition-colors">
                    <Heart size={16} fill={isInWishlist(product.id) ? '#0A0A0A' : 'none'} className="text-warm-black" />
                  </button>
                  <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button onClick={(e) => { e.preventDefault(); addToCart(product, product.sizes[0], product.colors[0]); }}
                      className="w-full bg-warm-black text-white text-xs tracking-widest py-3 flex items-center justify-center gap-2 hover:bg-warm-gray transition-colors">
                      <ShoppingBag size={14} /> QUICK ADD
                    </button>
                  </div>
                </div>
              </Link>
              <div>
                <Link to={`/product/${product.id}`}>
                  <p className="text-sm font-medium text-warm-black hover:text-warm-gray transition-colors">{product.name}</p>
                </Link>
                <p className="text-sm text-warm-gray mt-1">${product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}