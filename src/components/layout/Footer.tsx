import React from 'react';
import { Link } from 'react-router-dom';
import { Camera } from 'lucide-react';

const footerLinkClass = 'text-left text-sm text-white/70 hover:text-white transition-colors';
const legalButtonClass = 'text-xs text-white/40 hover:text-white/70 transition-colors';

const Footer: React.FC = () => {
  return (
    <footer className="bg-warm-black text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          <div>
            <p className="text-xs tracking-widest text-white/50 mb-5">SHOP</p>
            <div className="flex flex-col gap-3">
              {['Women', 'Men', 'Accessories', 'New Arrivals'].map(item => (
                <Link key={item} to={item === 'Women' ? '/women' : item === 'Men' ? '/men' : item === 'Accessories' ? '/accessories' : '/women'}
                  className="text-sm text-white/70 hover:text-white transition-colors">{item}</Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs tracking-widest text-white/50 mb-5">COMPANY</p>
            <div className="flex flex-col gap-3">
              <Link to="/about" className={footerLinkClass}>About</Link>
              <button type="button" className={footerLinkClass}>Journal</button>
              <button type="button" className={footerLinkClass}>Careers</button>
              <Link to="/contact" className={footerLinkClass}>Contact</Link>
            </div>
          </div>
          <div>
            <p className="text-xs tracking-widest text-white/50 mb-5">SUPPORT</p>
            <div className="flex flex-col gap-3">
              {['Shipping', 'Returns', 'FAQs', 'Size Guide'].map(item => (
                <button key={item} type="button" className={footerLinkClass}>{item}</button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs tracking-widest text-white/50 mb-5">FOLLOW</p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/" aria-label="Instagram" className="text-white/70 hover:text-white transition-colors"><Camera size={18} /></a>
            </div>
            <div className="mt-8">
              <p className="text-xs tracking-widest text-white/50 mb-3">NEWSLETTER</p>
              <div className="flex border-b border-white/20">
                <input placeholder="Your email" className="flex-1 bg-transparent text-sm text-white placeholder:text-white/30 outline-none py-2" />
                <button className="text-xs tracking-widest text-white/50 hover:text-white transition-colors pl-4">JOIN</button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <Link to="/" className="font-display text-2xl tracking-widest">LUMINA</Link>
          <p className="text-xs text-white/40">(c) 2026 LUMINA. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
              <button key={item} type="button" className={legalButtonClass}>{item}</button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
