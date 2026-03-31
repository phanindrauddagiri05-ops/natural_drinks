import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

const PlanSelector = ({ juice, onClose, onSelectPlan }) => {
  const plans = [
    { id: 'one-time', name: 'One-Time Purchase', price: juice.price, discount: 0, tag: '' },
    { id: 'weekly', name: 'Weekly Subscription', price: juice.price * 0.9, discount: 10, tag: 'Most Popular' },
    { id: 'monthly', name: 'Monthly Bulk (12 pack)', price: (juice.price * 0.8) * 12, discount: 20, tag: 'Best Value' },
  ];

  return (
    <div className="overlay" onClick={onClose}>
      <motion.div 
        className="glass flex-col plan-selector"
        onClick={(e) => e.stopPropagation()}
        style={{ padding: '32px', width: '90%', maxWidth: '500px', background: 'rgba(255,255,255,1)' }}
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
      >
        <div className="flex justify-between items-center" style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Choose Your Plan</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={24} />
          </button>
        </div>
        
        <p className="text-light" style={{ marginBottom: '24px' }}>
          Select how you want to buy <strong>{juice.name}</strong>. Subscribe to save more!
        </p>

        <div className="flex-col gap-4">
          {plans.map(plan => (
            <div 
              key={plan.id}
              onClick={() => onSelectPlan(plan)}
              className="plan-option"
              style={{
                border: '2px solid var(--text-dark)', borderRadius: '16px', padding: '16px',
                cursor: 'pointer', position: 'relative', transition: 'all 0.2s',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--text-dark)'}
            >
              <div>
                <h4 style={{ margin: '0 0 4px', fontSize: '1.1rem' }}>{plan.name}</h4>
                {plan.discount > 0 ? (
                  <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.9rem' }}>
                    Save {plan.discount}% automatically
                  </span>
                ) : (
                  <span className="text-light" style={{ fontSize: '0.9rem' }}>Standard price</span>
                )}
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>₹{plan.price.toFixed(2)}</span>
              </div>
              
              {plan.tag && (
                <div style={{ 
                  position: 'absolute', top: '-12px', right: '16px',
                  background: 'var(--primary)', color: 'white', padding: '4px 8px',
                  borderRadius: '12px', fontSize: '0.75rem', fontWeight: 'bold'
                 }}>
                  {plan.tag}
                </div>
              )}
            </div>
          ))}
        </div>

      </motion.div>
    </div>
  );
};

export default PlanSelector;
