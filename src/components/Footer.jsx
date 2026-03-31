import React from 'react';
import { Leaf, Globe, Share2, Heart, Mail } from 'lucide-react';

const Footer = () => (
  <footer style={{ background: 'var(--text-dark)', color: 'white', padding: '60px 24px 32px' }}>
    <div className="container">
      <div className="flex justify-between" style={{ flexWrap: 'wrap', gap: '40px', marginBottom: '48px' }}>
        {/* Brand */}
        <div style={{ flex: '1 1 220px' }}>
          <div className="flex items-center gap-2" style={{ marginBottom: '16px' }}>
            <Leaf color="#FF5722" size={28} />
            <span style={{ fontSize: '1.5rem', fontWeight: 800 }}>Natura</span>
          </div>
          <p style={{ opacity: 0.6, lineHeight: 1.7 }}>
            Nature's best, cold-pressed for you. Fresh, pure, and sustainably sourced.
          </p>
        </div>
        {/* Links */}
        <div style={{ flex: '1 1 140px' }}>
          <h4 style={{ marginBottom: '16px', opacity: 0.9 }}>Quick Links</h4>
          <div className="flex-col gap-2" style={{ opacity: 0.6 }}>
            <a href="/" style={{ color: 'white', textDecoration: 'none', display: 'block', marginBottom: '8px' }}>Home</a>
            <a href="/shop" style={{ color: 'white', textDecoration: 'none', display: 'block', marginBottom: '8px' }}>Shop</a>
            <a href="#plans" style={{ color: 'white', textDecoration: 'none', display: 'block', marginBottom: '8px' }}>Plans</a>
            <a href="#about" style={{ color: 'white', textDecoration: 'none', display: 'block' }}>Our Story</a>
          </div>
        </div>
        {/* Contact */}
        <div style={{ flex: '1 1 180px' }}>
          <h4 style={{ marginBottom: '16px', opacity: 0.9 }}>Contact Us</h4>
          <div style={{ opacity: 0.6, lineHeight: 2 }}>
            <p>📍 123 Green Lane, Fresh City</p>
            <p>📞 +91 98765 43210</p>
            <p>✉️ hello@natura.juice</p>
          </div>
        </div>
        {/* Newsletter */}
        <div style={{ flex: '1 1 240px' }}>
          <h4 style={{ marginBottom: '16px', opacity: 0.9 }}>Stay Fresh</h4>
          <p style={{ opacity: 0.6, marginBottom: '16px' }}>Subscribe for recipes &amp; offers.</p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="your@email.com"
              style={{
                flex: 1, padding: '10px 16px', borderRadius: '50px', border: 'none',
                background: 'rgba(255,255,255,0.1)', color: 'white', fontFamily: 'Outfit, sans-serif',
                outline: 'none'
              }}
            />
            <button className="btn btn-primary" style={{ padding: '10px 16px', borderRadius: '50px' }}>
              <Mail size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex justify-between items-center" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <p style={{ opacity: 0.5, fontSize: '0.9rem' }}>© 2026 Natura Juices. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" style={{ color: 'rgba(255,255,255,0.6)' }}><Globe size={20} /></a>
          <a href="#" style={{ color: 'rgba(255,255,255,0.6)' }}><Share2 size={20} /></a>
          <a href="#" style={{ color: 'rgba(255,255,255,0.6)' }}><Heart size={20} /></a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
