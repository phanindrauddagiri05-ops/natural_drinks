import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

const HeroSection = () => {
  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="container hero-section" style={{ padding: '80px 24px 60px', minHeight: '88vh', display: 'flex', alignItems: 'center' }}>
        <div className="flex items-center justify-between hero-content" style={{ width: '100%', gap: '40px', flexWrap: 'wrap-reverse' }}>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ flex: '1 1 420px' }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '8px 20px', background: 'rgba(76, 175, 80, 0.12)',
                color: '#2E7D32', borderRadius: '40px', fontWeight: 700,
                marginBottom: '28px', border: '1px solid rgba(76,175,80,0.3)'
              }}
            >
              <Sparkles size={16} /> 100% Cold-Pressed & Natural
            </motion.div>

            <h1 style={{ marginBottom: '24px', fontWeight: 800 }}>
              A Taste of{' '}
              <span style={{
                background: 'linear-gradient(135deg, #FF5722, #FF9800)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Pure Nature
              </span>,<br />
              Sip by Sip.
            </h1>

            <p className="lead">
              Discover our exclusive collection of <strong>15+ premium natural juices</strong>, cold-pressed with vibrant ingredients for your ultimate energy and wellness boost.
            </p>

            <div className="flex gap-4 hero-buttons" style={{ flexWrap: 'wrap' }}>
              <Link to="/products" className="btn btn-primary" style={{ textDecoration: 'none', fontSize: '1.05rem', padding: '14px 32px' }}>
                Shop Now <ArrowRight size={20} />
              </Link>
              <a href="#plans" className="btn btn-outline" style={{ textDecoration: 'none', fontSize: '1.05rem', padding: '14px 32px' }}>
                View Plans
              </a>
            </div>

            {/* Stats Row */}
            <div className="flex gap-8 hero-stats" style={{ marginTop: '48px', flexWrap: 'wrap' }}>
              {[['15+', 'Unique Blends'], ['100%', 'Natural'], ['2-day', 'Delivery']].map(([val, label]) => (
                <div key={label}>
                  <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)' }}>{val}</div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>{label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image Side */}
          <motion.div
            className="flex justify-center hero-image"
            style={{ flex: '1 1 420px', position: 'relative' }}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            {/* Glowing backdrop blob */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(circle, rgba(255,152,0,0.2) 0%, transparent 70%)',
              borderRadius: '50%',
            }} />

            {/* Main Hero Image */}
            <motion.img
              src="assets/images/hero_banner.png"
              alt="Premium Natural Juices"
              style={{
                width: '100%', maxWidth: '520px',
                objectFit: 'contain',
                filter: 'drop-shadow(0px 40px 60px rgba(255,120,0,0.3))',
                position: 'relative', zIndex: 1
              }}
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Floating badge cards */}
            <motion.div
              className="glass"
              style={{
                position: 'absolute', bottom: '8%', left: '-4%', padding: '12px 20px',
                border: 'none', borderRadius: '20px', zIndex: 2
              }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>🍊 Fresh Today</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>Cold-pressed this morning</div>
            </motion.div>

            <motion.div
              className="glass"
              style={{
                position: 'absolute', top: '10%', right: '-4%', padding: '12px 20px',
                border: 'none', borderRadius: '20px', zIndex: 2
              }}
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>⭐ 4.9 Rating</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>2,000+ happy customers</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
