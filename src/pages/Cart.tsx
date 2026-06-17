import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Minus, Plus, X, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="text-center">
          <ShoppingBag size={48} className="text-beige mx-auto mb-6" />
          <h2 className="font-display text-3xl text-warm-black mb-4">Your bag is empty</h2>
          <p className="text-warm-gray text-sm mb-8">Discover our new collection and find your perfect piece.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/women" className="inline-flex items-center gap-2 bg-warm-black text-white text-xs tracking-widest px-8 py-4 hover:bg-warm-gray transition-colors">
              SHOP WOMEN <ArrowRight size={14} />
            </Link>
            <Link to="/men" className="inline-flex items-center gap-2 border border-warm-black text-warm-black text-xs tracking-widest px-8 py-4 hover:bg-warm-black hover:text-white transition-colors">
              SHOP MEN <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}>

          <div className="flex justify-between items-center mb-10">
            <h1 className="font-display text-4xl text-warm-black">Shopping Bag</h1>
            <span className="text-sm text-warm-gray">{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Items */}
            <div className="lg:col-span-2 space-y-6">
              {cartItems.map((item, i) => (
                <motion.div key={`${item.product.id}-${item.size}-${item.color}`}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, ease: [0.25, 0.1, 0.25, 1] as const }}
                  className="flex gap-6 pb-6 border-b border-beige">
                  <div className="w-24 h-32 flex-shrink-0 overflow-hidden bg-beige">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <div>
                        <Link to={`/product/${item.product.id}`}>
                          <p className="text-sm font-medium text-warm-black hover:text-warm-gray transition-colors">{item.product.name}</p>
                        </Link>
                        <p className="text-xs text-warm-gray mt-1">{item.color} / {item.size}</p>
                      </div>
                      <button onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                        className="text-warm-gray hover:text-warm-black transition-colors">
                        <X size={16} />
                      </button>
                    </div>
                    <div className="flex justify-between items-center mt-4">
                      <div className="flex items-center gap-3 border border-beige">
                        <button onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                          className="p-2 hover:bg-beige transition-colors">
                          <Minus size={14} />
                        </button>
                        <span className="text-sm w-6 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                          className="p-2 hover:bg-beige transition-colors">
                          <Plus size={14} />
                        </button>
                      </div>
                      <p className="text-sm font-medium">${(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
              <button onClick={clearCart} className="text-xs tracking-widest text-warm-gray hover:text-warm-black transition-colors border-b border-warm-gray pb-1">
                CLEAR BAG
              </button>
            </div>

            {/* Summary */}
            <div className="bg-cream p-8 h-fit">
              <h2 className="font-display text-2xl text-warm-black mb-6">Order Summary</h2>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-warm-gray">Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-warm-gray">Shipping</span>
                  <span>{cartTotal >= 150 ? 'FREE' : '$15.00'}</span>
                </div>
                {cartTotal < 150 && (
                  <p className="text-xs text-warm-gray">Add ${(150 - cartTotal).toFixed(2)} more for free shipping</p>
                )}
              </div>
              <div className="border-t border-beige pt-4 mb-6">
                <div className="flex justify-between font-medium">
                  <span>Total</span>
                  <span>${(cartTotal + (cartTotal >= 150 ? 0 : 15)).toFixed(2)}</span>
                </div>
              </div>
              <Link to="/checkout" className="w-full bg-warm-black text-white text-xs tracking-widest py-4 hover:bg-warm-gray transition-colors flex items-center justify-center gap-2">
                PROCEED TO CHECKOUT <ArrowRight size={14} />
              </Link>
              <Link to="/women" className="block text-center text-xs tracking-widest text-warm-gray mt-4 hover:text-warm-black transition-colors">
                CONTINUE SHOPPING
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
