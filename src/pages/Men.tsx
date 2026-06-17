import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, SlidersHorizontal, X } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

export default function Men() {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [sort, setSort] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);

  const menProducts = products
    .filter(p => p.category === 'men')
    .filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      return 0;
    });

  return (
    <div className="min-h-screen bg-ivory">
      <div className="relative h-64 md:h-80 bg-warm-black flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="text-center">
          <p className="text-xs tracking-widest text-white/50 mb-3">COLLECTION</p>
          <h1 className="font-display text-5xl md:text-6xl text-white">Men</h1>
          <p className="text-sm text-white/60 mt-4">Understated luxury for the discerning man</p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4">
        <p className="text-xs text-warm-gray">
          <Link to="/" className="hover:text-warm-black transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-warm-black">Men</span>
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center border-b border-beige">
        <p className="text-sm text-warm-gray">{menProducts.length} pieces</p>
        <div className="flex items-center gap-4">
          <button onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-2 text-xs tracking-widest hover:text-warm-gray transition-colors">
            <SlidersHorizontal size={14} /> FILTER
          </button>
          <select value={sort} onChange={e => setSort(e.target.value)} className="text-xs tracking-widest bg-transparent border-none outline-none cursor-pointer">
            <option value="newest">NEWEST</option>
            <option value="price-asc">PRICE: LOW TO HIGH</option>
            <option value="price-desc">PRICE: HIGH TO LOW</option>
          </select>
        </div>
      </div>

      {showFilters && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
          className="max-w-7xl mx-auto px-4 py-6 border-b border-beige bg-cream">
          <div className="flex justify-between items-center mb-4">
            <p className="text-xs tracking-widest font-medium">FILTERS</p>
            <button onClick={() => setShowFilters(false)}><X size={16} /></button>
          </div>
          <div>
            <p className="text-xs tracking-widest text-warm-gray mb-3">PRICE RANGE</p>
            <div className="flex gap-4 items-center">
              <span className="text-sm">${priceRange[0]}</span>
              <input type="range" min="0" max="1000" value={priceRange[1]}
                onChange={e => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="flex-1 accent-warm-black" />
              <span className="text-sm">${priceRange[1]}</span>
            </div>
          </div>
        </motion.div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-12">
        {menProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-warm-gray mb-6">No products found in this price range.</p>
            <button
              type="button"
              onClick={() => setPriceRange([0, 1000])}
              className="text-xs tracking-widest border-b border-warm-black pb-1">
              RESET FILTERS
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {menProducts.map((product, i) => (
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
        )}
      </div>
    </div>
  );
}
