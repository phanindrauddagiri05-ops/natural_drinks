import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';
import PlanSelector from './PlanSelector';

const ProductDetailModal = ({ juice, onClose, onAddToCart, isLiked, onToggleLike }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [showPlanSelector, setShowPlanSelector] = useState(false);

  const nextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % juice.images.length);
  };

  const prevImage = () => {
    setSelectedImageIndex((prev) => (prev - 1 + juice.images.length) % juice.images.length);
  };

  const handleAddToCart = () => {
    setShowPlanSelector(true);
  };

  const handleSelectPlan = (plan) => {
    onAddToCart(juice, plan);
    setShowPlanSelector(false);
  };

  return (
    <AnimatePresence>
      <motion.div 
        className="overlay"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div 
          className="glass"
          onClick={(e) => e.stopPropagation()}
          style={{ 
            padding: '0', 
            width: '95%', 
            maxWidth: '900px', 
            maxHeight: '90vh',
            overflow: 'auto',
            background: 'white',
            position: 'relative'
          }}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
        >
          <button 
            onClick={onClose} 
            style={{ 
              position: 'absolute', 
              top: '16px', 
              right: '16px', 
              background: 'white', 
              border: 'none', 
              cursor: 'pointer',
              borderRadius: '50%',
              padding: '8px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
              zIndex: 10
            }}
          >
            <X size={24} />
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0', minHeight: '400px' }}>
            {/* Image Section */}
            <div style={{ 
              background: 'linear-gradient(135deg, #fff9f0 0%, #f0fff4 100%)', 
              padding: '40px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}>
              <button 
                onClick={prevImage}
                style={{
                  position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)',
                  background: 'white', border: 'none', borderRadius: '50%', padding: '12px',
                  cursor: 'pointer', boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                }}
              >
                <ChevronLeft size={20} />
              </button>
              
              <motion.img 
                key={selectedImageIndex}
                src={juice.images[selectedImageIndex]} 
                alt={juice.name}
                style={{ width: '100%', maxWidth: '280px', height: '320px', objectFit: 'contain' }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              />
              
              <button 
                onClick={nextImage}
                style={{
                  position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)',
                  background: 'white', border: 'none', borderRadius: '50%', padding: '12px',
                  cursor: 'pointer', boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                }}
              >
                <ChevronRight size={20} />
              </button>

              {/* Image Dots */}
              <div style={{ display: 'flex', gap: '8px', marginTop: '24px' }}>
                {juice.images.map((_, idx) => (
                  <div 
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    style={{
                      width: idx === selectedImageIndex ? '24px' : '10px',
                      height: '10px',
                      borderRadius: '10px',
                      background: idx === selectedImageIndex ? 'var(--primary)' : '#ddd',
                      cursor: 'pointer',
                      transition: 'all 0.3s'
                    }}
                  />
                ))}
              </div>

              {/* Like Button */}
              <motion.button
                onClick={() => onToggleLike(juice.id)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                style={{
                  position: 'absolute', top: '16px', left: '16px',
                  background: 'white', border: 'none', borderRadius: '50%',
                  padding: '12px', cursor: 'pointer',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                }}
              >
                <Heart 
                  size={24} 
                  color={isLiked(juice.id) ? '#E91E63' : '#ccc'}
                  fill={isLiked(juice.id) ? '#E91E63' : 'none'}
                />
              </motion.button>
            </div>

            {/* Details Section */}
            <div style={{ padding: '40px' }}>
              <div style={{ 
                display: 'inline-block', 
                padding: '6px 16px', 
                background: `${juice.color}20`, 
                color: juice.color, 
                borderRadius: '20px', 
                fontSize: '0.85rem', 
                fontWeight: 'bold',
                marginBottom: '12px'
              }}>
                {juice.category}
              </div>

              <h2 style={{ fontSize: '2rem', margin: '0 0 12px' }}>{juice.name}</h2>
              
              <p style={{ color: 'var(--text-light)', lineHeight: 1.7, marginBottom: '20px' }}>
                {juice.description}
              </p>

              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '16px', 
                marginBottom: '24px' 
              }}>
                <span style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                  ₹{juice.price}
                </span>
                <span style={{ 
                  padding: '4px 12px', 
                  background: '#4CAF5020', 
                  color: '#4CAF50', 
                  borderRadius: '12px',
                  fontSize: '0.85rem',
                  fontWeight: '600'
                }}>
                  Cold Pressed
                </span>
              </div>

              {/* Calories */}
              <div style={{ 
                background: '#f8f8f8', 
                borderRadius: '16px', 
                padding: '16px', 
                marginBottom: '20px' 
              }}>
                <h4 style={{ margin: '0 0 12px', fontSize: '1rem' }}>Calories</h4>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                  {juice.calories} <span style={{ fontSize: '1rem', fontWeight: 'normal' }}>kcal</span>
                </div>
              </div>

              {/* Nutrition Info */}
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ margin: '0 0 12px', fontSize: '1rem' }}>Nutrition Facts (per serving)</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <div style={{ background: '#f5f5f5', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{juice.nutrition.carbs}g</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Carbs</div>
                  </div>
                  <div style={{ background: '#f5f5f5', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{juice.nutrition.sugar}g</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Sugar</div>
                  </div>
                  <div style={{ background: '#f5f5f5', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{juice.nutrition.protein}g</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Protein</div>
                  </div>
                  <div style={{ background: '#f5f5f5', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{juice.nutrition.fiber}g</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Fiber</div>
                  </div>
                </div>
              </div>

              {/* Ingredients */}
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ margin: '0 0 8px', fontSize: '1rem' }}>Ingredients</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {juice.ingredients.map((ing, idx) => (
                    <span 
                      key={idx}
                      style={{ 
                        padding: '6px 14px', 
                        background: '#f0f0f0', 
                        borderRadius: '20px', 
                        fontSize: '0.85rem' 
                      }}
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div style={{ marginBottom: '28px' }}>
                <h4 style={{ margin: '0 0 8px', fontSize: '1rem' }}>Health Benefits</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {juice.benefits.map((ben, idx) => (
                    <span 
                      key={idx}
                      style={{ 
                        padding: '6px 14px', 
                        background: `${juice.color}20`, 
                        color: juice.color,
                        borderRadius: '20px', 
                        fontSize: '0.85rem',
                        fontWeight: '600'
                      }}
                    >
                      ✓ {ben}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  className="btn btn-primary" 
                  onClick={handleAddToCart}
                  style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                >
                  <ShoppingCart size={20} /> Add to Cart
                </button>
              </div>
            </div>
          </div>

        </motion.div>
      </motion.div>

      {showPlanSelector && (
        <PlanSelector 
          juice={juice} 
          onClose={() => setShowPlanSelector(false)} 
          onSelectPlan={handleSelectPlan} 
        />
      )}
    </AnimatePresence>
  );
};

export default ProductDetailModal;
