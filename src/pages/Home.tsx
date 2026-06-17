import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Star, Leaf, Award, Heart, Package } from 'lucide-react';
import { products, reviews } from '../data/products';
import { useCart } from '../context/CartContext';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }
};

const Home: React.FC = () => {
  const [heroSlide, setHeroSlide] = useState(0);
  const [reviewSlide, setReviewSlide] = useState(0);
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  const heroSlides = [
    {
      image: 'https://images.unsplash.com/photo-1646926896393-5ae59b9ef90a?q=80&w=764&auto=format&fit=crop',
      tag: 'NEW COLLECTION',
      title: 'Timeless\nElegance',
      description: 'Elevated essentials. Thoughtful design.\nPieces that transcend seasons.'
    },
    {
      image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&q=80',
      tag: 'WOMEN\'S EDIT',
      title: 'Refined\nSimplicity',
      description: 'Clean lines. Premium fabrics.\nEveryday luxury redefined.'
    },
    {
      image: 'https://images.unsplash.com/photo-1559563458-527698bf5295?q=80&w=1170&auto=format&fit=crop',
      tag: 'ACCESSORIES',
      title: 'The\nDetails',
      description: 'Thoughtfully crafted accessories\nto complete your look.'
    }
  ];

  const features = [
    { icon: <Leaf size={28} />, title: 'SUSTAINABLE MATERIALS', desc: 'Responsibly sourced fabrics and trims.' },
    { icon: <Award size={28} />, title: 'TIMELESS DESIGN', desc: 'Elevated staples you\'ll wear for years.' },
    { icon: <Heart size={28} />, title: 'ETHICAL PRODUCTION', desc: 'Made in facilities that prioritize people.' },
    { icon: <Package size={28} />, title: 'FREE SHIPPING', desc: 'Complimentary shipping on orders over $150.' }
  ];

  return (
    <div className="bg-ivory">

      {/* Hero */}
      <section className="relative h-screen overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
          {/* Left */}
          <div className="flex flex-col justify-center px-10 lg:px-20 bg-cream z-10 order-2 lg:order-1 py-16 lg:py-0">
            <motion.p key={heroSlide + 'tag'} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="text-xs tracking-widest text-warm-gray mb-6 font-light">
              {heroSlides[heroSlide].tag}
            </motion.p>
            <motion.h1 key={heroSlide + 'title'} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl lg:text-7xl text-warm-black leading-tight mb-8 whitespace-pre-line">
              {heroSlides[heroSlide].title}
            </motion.h1>
            <motion.p key={heroSlide + 'desc'} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm text-warm-gray leading-relaxed mb-10 font-light whitespace-pre-line">
              {heroSlides[heroSlide].description}
            </motion.p>
            <Link to="/women"
              className="inline-block bg-warm-black text-white text-xs tracking-widest px-10 py-4 hover:bg-warm-gray transition-colors duration-300 w-fit">
              SHOP NOW
            </Link>
            <div className="flex gap-6 mt-12">
              {heroSlides.map((_, i) => (
                <button key={i} onClick={() => setHeroSlide(i)}
                  className={`text-xs tracking-widest pb-1 transition-all duration-300 ${heroSlide === i ? 'border-b border-warm-black text-warm-black' : 'text-warm-gray/50'}`}>
                  0{i + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Right - Image */}
          <div className="relative order-1 lg:order-2 h-64 lg:h-full overflow-hidden">
            <motion.img key={heroSlide} initial={{ scale: 1.05 }} animate={{ scale: 1 }} transition={{ duration: 0.8 }}
              src={heroSlides[heroSlide].image} alt="Hero"
              className="w-full h-full object-cover object-top" />
            <button onClick={() => setHeroSlide(i => (i - 1 + heroSlides.length) % heroSlides.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 hover:bg-white transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button onClick={() => setHeroSlide(i => (i + 1) % heroSlides.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 hover:bg-white transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-0">
        {[
          { label: 'WOMEN', path: '/women', image: 'https://images.unsplash.com/photo-1746730921536-6123c87a074d?q=80&w=687&auto=format&fit=crop' },
          { label: 'MEN', path: '/men', image: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?w=600&q=80&w=687&auto=format&fit=crop' },
          { label: 'ACCESSORIES', path: '/accessories', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80&w=687&auto=format&fit=crop' }
        ].map(cat => (
          <Link key={cat.label} to={cat.path} className="relative h-96 md:h-[500px] overflow-hidden group">
            <img src={cat.image} alt={cat.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
            <div className="absolute bottom-8 left-8">
              <p className="text-white text-lg tracking-widest font-light mb-2">{cat.label}</p>
              <p className="text-white/80 text-xs tracking-widest border-b border-white/60 pb-1 w-fit">SHOP NOW</p>
            </div>
          </Link>
        ))}
      </section>

      {/* Philosophy */}
      <motion.section {...fadeUp} className="bg-warm-black text-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px]">
          <div className="flex flex-col justify-center px-10 lg:px-20 py-20">
            <p className="text-xs tracking-widest text-white/50 mb-6">OUR PHILOSOPHY</p>
            <h2 className="font-display text-4xl lg:text-5xl leading-tight mb-8">
              Designed with purpose.<br />Made to last.
            </h2>
            <p className="text-white/70 font-light leading-relaxed mb-8 max-w-md">
              We believe in quality over quantity. Every piece is crafted with care, using premium materials and ethical practices.
            </p>
            <Link to="/about" className="text-xs tracking-widest border-b border-white/60 pb-1 w-fit hover:text-white/70 transition-colors">
              LEARN MORE
            </Link>
          </div>
          <div className="relative h-64 lg:h-auto overflow-hidden">
            <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=80" alt="Philosophy"
              className="w-full h-full object-cover object-top grayscale" />
          </div>
        </div>
      </motion.section>

      {/* Features */}
      <motion.section {...fadeUp} className="bg-cream py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
          {features.map(f => (
            <div key={f.title} className="flex flex-col items-center text-center gap-4">
              <div className="text-warm-gray">{f.icon}</div>
              <p className="text-xs tracking-widest font-medium text-warm-black">{f.title}</p>
              <p className="text-xs text-warm-gray font-light leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* New Arrivals */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-12">
            <p className="text-xs tracking-widest text-warm-gray mb-3">CURATED FOR YOU</p>
            <h2 className="font-display text-4xl text-warm-black">New Arrivals</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, i) => (
              <motion.div key={product.id}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group">
                <Link to={`/product/${product.id}`} className="block relative overflow-hidden mb-4 bg-cream aspect-[3/4]">
                  <img src={product.images[0]} alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  {product.images[1] && (
                    <img src={product.images[1]} alt={product.name}
                      className="w-full h-full object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  )}
                  {product.isNew && (
                    <span className="absolute top-4 left-4 bg-warm-black text-white text-xs px-2 py-1 tracking-widest">NEW</span>
                  )}
                  {product.isBestseller && (
                    <span className="absolute top-4 left-4 bg-white text-warm-black text-xs px-2 py-1 tracking-widest">BESTSELLER</span>
                  )}
                  <button onClick={e => { e.preventDefault(); toggleWishlist(product); }}
                    className={`absolute top-4 right-4 p-2 bg-white/90 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 ${isInWishlist(product.id) ? 'text-red-500' : 'text-warm-gray'}`}>
                    <Heart size={14} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
                  </button>
                  <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm py-3 px-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button onClick={e => { e.preventDefault(); addToCart(product, product.sizes[0], product.colors[0]); }}
                      className="w-full text-xs tracking-widest text-warm-black font-medium hover:text-warm-gray transition-colors">
                      ADD TO CART
                    </button>
                  </div>
                </Link>
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={10} fill={i < Math.floor(product.rating) ? '#0A0A0A' : 'none'} stroke="#0A0A0A" />
                    ))}
                    <span className="text-xs text-warm-gray ml-1">({product.reviews})</span>
                  </div>
                  <p className="text-sm text-warm-black font-light">{product.name}</p>
                  <p className="text-xs text-warm-gray mt-1 tracking-widest uppercase">{product.category}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-sm text-warm-black">${product.price}</p>
                    {product.originalPrice && (
                      <p className="text-xs text-warm-gray line-through">${product.originalPrice}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div {...fadeUp} className="text-center mt-12">
            <Link to="/women" className="inline-flex items-center gap-2 text-xs tracking-widest border-b border-warm-black pb-1 hover:text-warm-gray transition-colors">
              VIEW ALL PIECES <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <motion.section {...fadeUp} className="bg-cream py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs tracking-widest text-warm-gray mb-3">WHAT THEY SAY</p>
            <h2 className="font-display text-4xl text-warm-black">Customer Stories</h2>
          </div>
          <div className="relative">
            <AnimatePresenceWrapper reviewSlide={reviewSlide} reviews={reviews} />
            <div className="flex justify-center gap-4 mt-8">
              <button onClick={() => setReviewSlide(i => (i - 1 + reviews.length) % reviews.length)}
                className="p-2 border border-warm-gray/30 hover:border-warm-black transition-colors">
                <ChevronLeft size={16} />
              </button>
              <button onClick={() => setReviewSlide(i => (i + 1) % reviews.length)}
                className="p-2 border border-warm-gray/30 hover:border-warm-black transition-colors">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Newsletter */}
      <motion.section {...fadeUp} className="py-20 px-4 text-center">
        <div className="max-w-xl mx-auto">
          <p className="text-xs tracking-widest text-warm-gray mb-4">EXCLUSIVE ACCESS</p>
          <h2 className="font-display text-4xl text-warm-black mb-4">Stay Inspired</h2>
          <p className="text-sm text-warm-gray font-light mb-10">Subscribe to receive exclusive releases and style updates.</p>
          <form className="flex gap-0 border border-warm-gray/30" onSubmit={e => e.preventDefault()}>
            <input type="email" placeholder="Email Address"
              className="flex-1 px-6 py-4 bg-transparent text-sm outline-none placeholder-warm-gray/50 font-light" />
            <button type="submit"
              className="bg-warm-black text-white text-xs tracking-widest px-8 py-4 hover:bg-warm-gray transition-colors whitespace-nowrap">
              SUBSCRIBE
            </button>
          </form>
        </div>
      </motion.section>

    </div>
  );
};

const AnimatePresenceWrapper: React.FC<{ reviewSlide: number; reviews: any[] }> = ({ reviewSlide, reviews }) => {
  const review = reviews[reviewSlide];
  return (
    <motion.div key={reviewSlide} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="bg-white p-10 text-center">
      <div className="flex justify-center mb-6">
        <img src={review.avatar} alt={review.name} className="w-14 h-14 rounded-full object-cover" />
      </div>
      <div className="flex justify-center gap-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={14} fill="#0A0A0A" stroke="#0A0A0A" />
        ))}
      </div>
      <p className="font-display text-xl italic text-warm-black mb-6 max-w-xl mx-auto leading-relaxed">
        "{review.text}"
      </p>
      <p className="text-xs tracking-widest text-warm-gray">{review.name} - {review.date}</p>
    </motion.div>
  );
};

export default Home;
