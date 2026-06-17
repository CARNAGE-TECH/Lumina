import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }
};

export default function About() {
  return (
    <div className="min-h-screen bg-ivory">

      {/* Hero */}
      <div className="h-screen bg-warm-black flex items-end pb-20 px-8 md:px-20 relative overflow-hidden">
        <img src="https://images.unsplash.com/photo-1573879500655-98f2012dd1db?q=80&w=1170&auto=format&fit=crop"
          alt="About LUMINA" className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="relative z-10 max-w-2xl">
          <p className="text-xs tracking-widest text-white/50 mb-4">OUR STORY</p>
          <h1 className="font-display text-6xl md:text-8xl text-white leading-none mb-6">LUMINA</h1>
          <p className="text-white/70 text-lg leading-relaxed">
            Born from a desire to create clothing that endures - in quality, in style, in purpose.
          </p>
        </motion.div>
      </div>

      {/* Story */}
      <section className="max-w-5xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeUp}>
            <p className="text-xs tracking-widest text-warm-gray mb-6">WHO WE ARE</p>
            <h2 className="font-display text-4xl text-warm-black mb-6 leading-tight">
              Designed with purpose.<br />Made to last.
            </h2>
            <p className="text-warm-gray text-sm leading-relaxed mb-4">
              LUMINA was founded on the belief that fashion should be thoughtful. We create pieces that transcend trends - garments that become part of your story, worn season after season.
            </p>
            <p className="text-warm-gray text-sm leading-relaxed">
              Every piece in our collection is crafted with care, using premium materials sourced responsibly from certified suppliers. We work with skilled artisans who share our commitment to quality and ethical production.
            </p>
          </motion.div>
          <motion.div {...fadeUp} className="aspect-square overflow-hidden bg-beige">
            <img src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80"
              alt="LUMINA atelier" className="w-full h-full object-cover" />
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-xs tracking-widest text-warm-gray mb-4">WHAT WE STAND FOR</p>
            <h2 className="font-display text-4xl text-warm-black">Our Values</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Sustainability', desc: 'We source only from certified sustainable suppliers and use packaging that is 100% recyclable.' },
              { title: 'Craftsmanship', desc: 'Every stitch is intentional. We partner with skilled artisans who bring decades of expertise to each piece.' },
              { title: 'Longevity', desc: 'We design for the long term. Our pieces are built to outlast trends and become wardrobe cornerstones.' }
            ].map((v, i) => (
              <motion.div key={v.title}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] as const }}>
                <div className="w-8 h-px bg-warm-black mb-6" />
                <h3 className="font-display text-xl text-warm-black mb-4">{v.title}</h3>
                <p className="text-warm-gray text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <motion.section {...fadeUp} className="py-24 px-4 text-center">
        <p className="text-xs tracking-widest text-warm-gray mb-4">EXPLORE</p>
        <h2 className="font-display text-4xl text-warm-black mb-8">Discover the Collection</h2>
        <Link to="/women" className="inline-flex items-center gap-2 bg-warm-black text-white text-xs tracking-widest px-10 py-4 hover:bg-warm-gray transition-colors">
          SHOP NOW <ArrowRight size={14} />
        </Link>
      </motion.section>
    </div>
  );
}
