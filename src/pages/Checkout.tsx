import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, CreditCard, Package, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

type CheckoutForm = {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
};

type CheckoutErrors = Partial<Record<keyof CheckoutForm, string>>;

const initialForm: CheckoutForm = {
  email: '',
  firstName: '',
  lastName: '',
  address: '',
  city: '',
  postalCode: '',
  country: 'United States',
};

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { currentUser } = useAuth();
  const [form, setForm] = useState<CheckoutForm>({
    ...initialForm,
    email: currentUser?.email || '',
    firstName: currentUser?.displayName?.split(' ')[0] || '',
    lastName: currentUser?.displayName?.split(' ').slice(1).join(' ') || '',
  });
  const [delivery, setDelivery] = useState<'standard' | 'express'>('standard');
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [orderNumber, setOrderNumber] = useState('');

  const inputClass = 'w-full border-b border-beige bg-transparent py-3 text-sm outline-none focus:border-warm-black transition-colors placeholder:text-warm-gray/50';
  const shipping = cartTotal >= 150 ? 0 : delivery === 'express' ? 25 : 15;
  const total = cartTotal + shipping;

  const validate = () => {
    const nextErrors: CheckoutErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    (Object.keys(form) as Array<keyof CheckoutForm>).forEach(key => {
      if (!form[key].trim()) nextErrors[key] = 'Required';
    });

    if (form.email && !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email';
    }

    return nextErrors;
  };

  const updateForm = (field: keyof CheckoutForm, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setOrderNumber(`LUM-${Date.now().toString().slice(-6)}`);
    clearCart();
  };

  if (orderNumber) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="max-w-lg text-center">
          <div className="w-16 h-16 bg-warm-black rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={26} className="text-white" />
          </div>
          <p className="text-xs tracking-widest text-warm-gray mb-3">ORDER PLACED</p>
          <h1 className="font-display text-4xl text-warm-black mb-4">Thank you for your order</h1>
          <p className="text-sm text-warm-gray mb-2">Confirmation #{orderNumber}</p>
          <p className="text-sm text-warm-gray mb-8">
            This demo checkout records the flow visually. A production version would connect payment, taxes, and order storage.
          </p>
          <Link to="/account" className="inline-block bg-warm-black text-white text-xs tracking-widest px-10 py-4 hover:bg-warm-gray transition-colors">
            VIEW ACCOUNT
          </Link>
        </motion.div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  return (
    <div className="min-h-screen bg-ivory">
      <section className="bg-cream px-4 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs tracking-widest text-warm-gray mb-3">SECURE CHECKOUT</p>
          <h1 className="font-display text-4xl md:text-5xl text-warm-black">Complete Your Order</h1>
        </div>
      </section>

      <form onSubmit={handleSubmit} noValidate className="max-w-6xl mx-auto px-4 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <section>
              <div className="flex items-center gap-3 mb-6">
                <CreditCard size={18} />
                <h2 className="font-display text-2xl text-warm-black">Contact</h2>
              </div>
              <label htmlFor="checkout-email" className="text-xs tracking-widest text-warm-gray">EMAIL</label>
              <input
                id="checkout-email"
                type="email"
                value={form.email}
                onChange={event => updateForm('email', event.target.value)}
                className={inputClass}
                placeholder="you@email.com" />
              {errors.email && <p className="mt-2 text-xs text-red-700">{errors.email}</p>}
            </section>

            <section>
              <div className="flex items-center gap-3 mb-6">
                <Truck size={18} />
                <h2 className="font-display text-2xl text-warm-black">Shipping</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  ['firstName', 'FIRST NAME', 'First name'],
                  ['lastName', 'LAST NAME', 'Last name'],
                  ['address', 'ADDRESS', 'Street address'],
                  ['city', 'CITY', 'City'],
                  ['postalCode', 'POSTAL CODE', 'Postal code'],
                  ['country', 'COUNTRY', 'Country'],
                ].map(([field, label, placeholder]) => (
                  <div key={field}>
                    <label htmlFor={`checkout-${field}`} className="text-xs tracking-widest text-warm-gray">{label}</label>
                    <input
                      id={`checkout-${field}`}
                      value={form[field as keyof CheckoutForm]}
                      onChange={event => updateForm(field as keyof CheckoutForm, event.target.value)}
                      className={inputClass}
                      placeholder={placeholder} />
                    {errors[field as keyof CheckoutForm] && <p className="mt-2 text-xs text-red-700">{errors[field as keyof CheckoutForm]}</p>}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-6">
                <Package size={18} />
                <h2 className="font-display text-2xl text-warm-black">Delivery Method</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { id: 'standard', title: 'Standard', detail: cartTotal >= 150 ? 'Free / 4-6 business days' : '$15 / 4-6 business days' },
                  { id: 'express', title: 'Express', detail: cartTotal >= 150 ? 'Free / 2-3 business days' : '$25 / 2-3 business days' },
                ].map(option => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setDelivery(option.id as 'standard' | 'express')}
                    className={`text-left border p-5 transition-colors ${delivery === option.id ? 'border-warm-black bg-white' : 'border-beige hover:border-warm-gray'}`}>
                    <p className="text-sm font-medium text-warm-black mb-1">{option.title}</p>
                    <p className="text-xs text-warm-gray">{option.detail}</p>
                  </button>
                ))}
              </div>
            </section>
          </div>

          <aside className="bg-cream p-6 md:p-8 h-fit">
            <h2 className="font-display text-2xl text-warm-black mb-6">Order Summary</h2>
            <div className="space-y-5 mb-6">
              {cartItems.map(item => (
                <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex gap-4">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-16 h-20 object-cover bg-beige" />
                  <div className="flex-1">
                    <p className="text-sm text-warm-black">{item.product.name}</p>
                    <p className="text-xs text-warm-gray mt-1">{item.color} / {item.size} / Qty {item.quantity}</p>
                  </div>
                  <p className="text-sm">${(item.product.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3 border-t border-beige pt-5 text-sm">
              <div className="flex justify-between">
                <span className="text-warm-gray">Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-warm-gray">Shipping</span>
                <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between border-t border-beige pt-4 font-medium">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <button type="submit" className="w-full bg-warm-black text-white text-xs tracking-widest py-4 hover:bg-warm-gray transition-colors mt-7">
              PLACE ORDER
            </button>
            <p className="text-xs text-warm-gray mt-4 leading-relaxed">
              Demo checkout. No payment is collected.
            </p>
          </aside>
        </div>
      </form>
    </div>
  );
}
