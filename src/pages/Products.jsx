import React, { useState } from 'react';
import JuiceCard from '../components/JuiceCard';
import ProductDetailModal from '../components/ProductDetailModal';
import { juices } from '../data/mockJuices';
import { motion, AnimatePresence } from 'framer-motion';

const categories = ['All', 'Energy', 'Detox', 'Antioxidant', 'Tropical', 'Refresh', 'Heart Health', 'Immunity', 'Sleep', 'Skin Health', 'Stamina'];

const Products = ({ addToCart }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedJuice, setSelectedJuice] = useState(null);
  const [likedItems, setLikedItems] = useState([]);

  const filtered = juices.filter(j => {
    const matchCat = activeCategory === 'All' || j.category === activeCategory;
    const matchSearch = j.name.toLowerCase().includes(search.toLowerCase()) || j.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const isLiked = (id) => likedItems.includes(id);

  const toggleLike = (id) => {
    setLikedItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Products Header */}
      <div style={{ background: 'linear-gradient(135deg, #fff9f0 0%, #f0fff4 100%)', padding: '60px 24px', textAlign: 'center' }}>
        <div className="container">
          <motion.h1
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            style={{ fontSize: '3.5rem', marginBottom: '16px' }}
          >
            Our <span style={{ color: 'var(--primary)' }}>Natural</span> Juices
          </motion.h1>
          <p className="lead" style={{ maxWidth: '600px', margin: '0 auto 32px' }}>
            Explore 15+ premium cold-pressed juice blends crafted from the finest natural ingredients.
          </p>
          <input
            id="juice-search"
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="🔍  Search juices..."
            style={{
              width: '100%', maxWidth: '500px', padding: '14px 24px',
              borderRadius: '50px', border: '2px solid #eee',
              fontSize: '1rem', outline: 'none', fontFamily: 'Outfit, sans-serif',
              background: 'white', boxShadow: '0 4px 20px rgba(0,0,0,0.06)'
            }}
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="container" style={{ padding: '32px 24px 0' }}>
        <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px' }}>
          {categories.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '8px 20px', borderRadius: '50px', border: 'none',
                fontFamily: 'Outfit, sans-serif', fontWeight: 600, cursor: 'pointer',
                whiteSpace: 'nowrap', fontSize: '0.9rem',
                background: activeCategory === cat ? 'var(--text-dark)' : '#f0f0f0',
                color: activeCategory === cat ? 'white' : 'var(--text-light)',
                transition: 'all 0.2s'
              }}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="container" style={{ padding: '40px 24px 80px' }}>
        <motion.p style={{ color: 'var(--text-light)', marginBottom: '24px' }}>
          Showing {filtered.length} of {juices.length} blends
        </motion.p>
        <AnimatePresence>
          <div className="grid grid-cols-3 gap-10">
            {filtered.map((juice, idx) => (
              <motion.div
                key={juice.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: idx * 0.05 }}
              >
                <JuiceCard 
                  juice={juice} 
                  addToCart={addToCart} 
                  onClick={() => setSelectedJuice(juice)}
                  isLiked={isLiked}
                  onToggleLike={toggleLike}
                />
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedJuice && (
          <ProductDetailModal 
            juice={selectedJuice} 
            onClose={() => setSelectedJuice(null)} 
            onAddToCart={addToCart}
            isLiked={isLiked}
            onToggleLike={toggleLike}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Products;
