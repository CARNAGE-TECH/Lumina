import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === id);
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [currentImage, setCurrentImage] = useState(0);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-warm-gray mb-4">Product not found.</p>
          <Link to="/" className="text-xs tracking-widest border-b border-warm-black pb-1">RETURN HOME</Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return;
    addToCart(product, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-ivory">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center gap-2 text-xs text-warm-gray">
          <Link to="/" className="hover:text-warm-black transition-colors">Home</Link>
          <span>/</span>
          <Link to={`/${product.category}`} className="hover:text-warm-black transition-colors capitalize">{product.category}</Link>
          <span>/</span>
          <span className="text-warm-black">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Image Gallery */}
          <div>
            <div className="relative overflow-hidden bg-beige aspect-[3/4] mb-4">
              <motion.img
                key={currentImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                src={product.images[currentImage]}
                alt={product.name}
                className="w-full h-full object-cover" />
              {product.images.length > 1 && (
                <>
                  <button onClick={() => setCurrentImage(prev => prev === 0 ? product.images.length - 1 : prev - 1)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-white/80 backdrop-blur-sm hover:bg-white transition-colors">
                    <ChevronLeft size={18} />
                  </button>
                  <button onClick={() => setCurrentImage(prev => prev === product.images.length - 1 ? 0 : prev + 1)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-white/80 backdrop-blur-sm hover:bg-white transition-colors">
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setCurrentImage(i)}
                  className={`w-20 h-24 overflow-hidden border-2 transition-colors ${currentImage === i ? 'border-warm-black' : 'border-transparent'}`}>
                  <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}>
            <div className="flex items-start justify-between mb-2">
              <div>
                {product.isNew && <span className="text-xs tracking-widest text-warm-gray">NEW ARRIVAL</span>}
                {product.isBestseller && <span className="text-xs tracking-widest text-warm-gray">BESTSELLER</span>}
              </div>
              <button onClick={() => toggleWishlist(product)} className="p-2 hover:bg-beige transition-colors rounded-full">
                <Heart size={20} fill={isInWishlist(product.id) ? '#0A0A0A' : 'none'} className="text-warm-black" />
              </button>
            </div>

            <h1 className="font-display text-3xl text-warm-black mb-2">{product.name}</h1>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill={i < Math.floor(product.rating) ? '#0A0A0A' : 'none'} className="text-warm-black" />
                ))}
              </div>
              <span className="text-xs text-warm-gray">({product.reviews} reviews)</span>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-2xl font-medium text-warm-black">${product.price}</span>
              {product.originalPrice && (
                <span className="text-lg text-warm-gray line-through">${product.originalPrice}</span>
              )}
            </div>

            <p className="text-sm text-warm-gray leading-relaxed mb-8">{product.description}</p>

            {/* Color */}
            <div className="mb-6">
              <p className="text-xs tracking-widest mb-3">COLOR {selectedColor && <span className="text-warm-gray">- {selectedColor}</span>}</p>
              <div className="flex gap-2 flex-wrap">
                {product.colors.map(color => (
                  <button key={color} onClick={() => setSelectedColor(color)}
                    className={`text-xs px-4 py-2 border transition-colors ${selectedColor === color ? 'border-warm-black bg-warm-black text-white' : 'border-beige hover:border-warm-gray'}`}>
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mb-8">
              <p className="text-xs tracking-widest mb-3">SIZE {selectedSize && <span className="text-warm-gray">- {selectedSize}</span>}</p>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map(size => (
                  <button key={size} onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 text-xs border transition-colors ${selectedSize === size ? 'border-warm-black bg-warm-black text-white' : 'border-beige hover:border-warm-gray'}`}>
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart */}
            <div className="flex gap-3">
              <button onClick={handleAddToCart}
                disabled={!selectedSize || !selectedColor}
                className={`flex-1 py-4 text-xs tracking-widest flex items-center justify-center gap-2 transition-all duration-300 ${
                  !selectedSize || !selectedColor
                    ? 'bg-beige text-warm-gray cursor-not-allowed'
                    : added
                    ? 'bg-green-700 text-white'
                    : 'bg-warm-black text-white hover:bg-warm-gray'
                }`}>
                <ShoppingBag size={16} />
                {added ? 'ADDED TO BAG' : !selectedSize || !selectedColor ? 'SELECT SIZE & COLOR' : 'ADD TO BAG'}
              </button>
              <button onClick={() => toggleWishlist(product)}
                className="px-4 py-4 border border-beige hover:border-warm-black transition-colors">
                <Heart size={18} fill={isInWishlist(product.id) ? '#0A0A0A' : 'none'} className="text-warm-black" />
              </button>
            </div>

            {/* Details */}
            <div className="mt-10 pt-6 border-t border-beige space-y-4">
              {[
                ['MATERIAL', 'Premium natural fibers, responsibly sourced'],
                ['FIT', 'True to size. Model wears size S'],
                ['SHIPPING', 'Complimentary on orders over $150'],
                ['RETURNS', 'Free returns within 30 days']
              ].map(([label, value]) => (
                <div key={label} className="flex gap-6">
                  <span className="text-xs tracking-widest text-warm-gray w-24 flex-shrink-0">{label}</span>
                  <span className="text-xs text-warm-black">{value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 py-16 border-t border-beige">
          <h2 className="font-display text-3xl text-warm-black mb-8 text-center">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map(p => (
              <Link key={p.id} to={`/product/${p.id}`} className="group">
                <div className="overflow-hidden bg-beige aspect-[3/4] mb-3">
                  <img src={p.images[0]} alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <p className="text-sm font-medium text-warm-black">{p.name}</p>
                <p className="text-sm text-warm-gray">${p.price}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
