import React, { useState } from 'react';
import { motion } from 'framer-motion';
import PlanSelector from './PlanSelector';
import { ShoppingCart, Heart } from 'lucide-react';

const JuiceCard = ({ juice, addToCart, onClick, isLiked, onToggleLike }) => {
  const [showPlanSelector, setShowPlanSelector] = useState(false);

  const handleCardClick = (e) => {
    if (onClick) {
      onClick();
    }
  };

  const handleOpenPlans = (e) => {
    e.stopPropagation();
    setShowPlanSelector(true);
  };

  const handleSelectPlan = (plan) => {
    addToCart(juice, plan);
    setShowPlanSelector(false);
  };

  const handleLike = (e) => {
    e.stopPropagation();
    if (onToggleLike) {
      onToggleLike(juice.id);
    }
  };

  return (
    <>
      <motion.div 
        className="glass flex-col"
        style={{ padding: '24px', alignItems: 'center', textAlign: 'center', gap: '16px', position: 'relative', overflow: 'hidden', cursor: 'pointer' }}
        whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={handleCardClick}
      >
        <div style={{ position: 'absolute', top: -50, right: -50, width: 100, height: 100, background: juice.color, borderRadius: '50%', filter: 'blur(40px)', opacity: 0.5 }}></div>

        <motion.img 
          src={juice.images[0]} 
          alt={juice.name} 
          style={{ width: '100%', maxWidth: '200px', height: '250px', objectFit: 'contain' }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 300 }}
        />
        
        <div style={{ padding: '8px 16px', background: `${juice.color}20`, color: juice.color, borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' }}>
          {juice.category}
        </div>
        
        <h3 style={{ fontSize: '1.5rem', margin: 0 }}>{juice.name}</h3>
        <p className="text-light" style={{ fontSize: '0.9rem', marginBottom: '8px' }}>{juice.description}</p>
        <div className="font-bold" style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>₹{juice.price}</div>

        <div style={{ display: 'flex', gap: '12px', width: '100%', marginTop: 'auto' }}>
          <motion.button
            onClick={handleLike}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            style={{
              background: 'white', border: '2px solid #eee', borderRadius: '12px',
              padding: '12px', cursor: 'pointer', flex: '0 0 50px'
            }}
          >
            <Heart 
              size={20} 
              color={isLiked && isLiked(juice.id) ? '#E91E63' : '#ccc'}
              fill={isLiked && isLiked(juice.id) ? '#E91E63' : 'none'}
            />
          </motion.button>
          <button className="btn btn-primary" onClick={handleOpenPlans} style={{ flex: 1 }}>
            <ShoppingCart size={18} /> Choose Plan
          </button>
        </div>
      </motion.div>

      {showPlanSelector && (
        <PlanSelector 
          juice={juice} 
          onClose={() => setShowPlanSelector(false)} 
          onSelectPlan={handleSelectPlan} 
        />
      )}
    </>
  );
};

export default JuiceCard;
