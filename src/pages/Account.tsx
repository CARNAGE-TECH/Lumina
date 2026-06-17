import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Package, ShoppingBag, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Account() {
  const { currentUser, logOut, loading } = useAuth();
  const { cartCount, wishlistItems, cartTotal } = useCart();

  if (loading) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center px-4">
        <p className="text-sm text-warm-gray">Loading your account...</p>
      </div>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  const firstName = currentUser.displayName?.split(' ')[0] || 'there';

  return (
    <div className="min-h-screen bg-ivory">
      <section className="bg-cream px-4 py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="max-w-6xl mx-auto">
          <p className="text-xs tracking-widest text-warm-gray mb-3">ACCOUNT</p>
          <h1 className="font-display text-4xl md:text-6xl text-warm-black">Welcome, {firstName}</h1>
          <p className="text-sm text-warm-gray mt-4">{currentUser.email}</p>
        </motion.div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {[
            { icon: <ShoppingBag size={20} />, label: 'Bag', value: `${cartCount} ${cartCount === 1 ? 'item' : 'items'}` },
            { icon: <Heart size={20} />, label: 'Wishlist', value: `${wishlistItems.length} ${wishlistItems.length === 1 ? 'piece' : 'pieces'}` },
            { icon: <Package size={20} />, label: 'Bag Total', value: `$${cartTotal.toFixed(2)}` },
          ].map(item => (
            <div key={item.label} className="bg-white border border-beige p-6">
              <div className="text-warm-gray mb-5">{item.icon}</div>
              <p className="text-xs tracking-widest text-warm-gray mb-2">{item.label.toUpperCase()}</p>
              <p className="font-display text-2xl text-warm-black">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between border-b border-beige pb-4 mb-6">
              <h2 className="font-display text-3xl text-warm-black">Order History</h2>
              <span className="text-xs tracking-widest text-warm-gray">DEMO</span>
            </div>
            <div className="bg-cream p-8 md:p-10 text-center">
              <Package size={36} className="text-warm-gray mx-auto mb-5" />
              <h3 className="font-display text-2xl text-warm-black mb-3">No orders yet</h3>
              <p className="text-sm text-warm-gray max-w-md mx-auto mb-7">
                Completed checkout orders will appear here once a production payment flow is connected.
              </p>
              <Link to="/women" className="inline-block bg-warm-black text-white text-xs tracking-widest px-8 py-4 hover:bg-warm-gray transition-colors">
                START SHOPPING
              </Link>
            </div>
          </div>

          <aside className="space-y-3">
            <Link to="/wishlist" className="flex items-center justify-between border border-beige px-5 py-4 text-sm hover:border-warm-black transition-colors">
              Saved Pieces <Heart size={16} />
            </Link>
            <Link to="/cart" className="flex items-center justify-between border border-beige px-5 py-4 text-sm hover:border-warm-black transition-colors">
              Shopping Bag <ShoppingBag size={16} />
            </Link>
            <button
              type="button"
              onClick={logOut}
              className="w-full flex items-center justify-between bg-warm-black text-white px-5 py-4 text-sm hover:bg-warm-gray transition-colors">
              Sign Out <LogOut size={16} />
            </button>
            <div className="flex items-center gap-3 pt-5 text-xs text-warm-gray">
              <User size={16} />
              Firebase email/password auth connected
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
