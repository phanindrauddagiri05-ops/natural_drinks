import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2 } from 'lucide-react';

const CartSidebar = ({ isOpen, onClose, items, onRemove }) => {
  const total = items.reduce((sum, item) => sum + item.plan.price, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <React.Fragment>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="overlay"
            onClick={onClose}
          />

          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="cart-sidebar"
            style={{
              position: 'fixed', top: 0, right: 0, bottom: 0, width: '400px', maxWidth: '100vw',
              background: 'white', zIndex: 110, padding: '24px', display: 'flex', flexDirection: 'column',
              boxShadow: '-10px 0 30px rgba(0,0,0,0.1)'
            }}
          >
            <div className="flex justify-between items-center" style={{ marginBottom: '32px' }}>
              <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Your Cart</h2>
              <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={24} />
              </button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto' }}>
              {items.length === 0 ? (
                <div style={{ textAlign: 'center', marginTop: '50px', color: 'var(--text-light)' }}>
                  Your cart is empty.
                </div>
              ) : (
                <div className="flex-col gap-4">
                  {items.map(item => (
                    <div key={item.cartId} className="flex gap-4 items-center cart-item" style={{ paddingBottom: '16px', borderBottom: '1px solid #eee' }}>
                      <img src={item.images ? item.images[0] : item.image} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'contain' }} />
                      <div style={{ flex: 1 }}>
                        <h4 style={{ margin: '0 0 4px' }}>{item.name}</h4>
                        <div style={{ fontSize: '0.8rem', color: 'var(--primary)', marginBottom: '4px' }}>
                          Plan: {item.plan.name}
                        </div>
                        <div style={{ fontWeight: 'bold' }}>₹{item.plan.price.toFixed(2)}</div>
                      </div>
                      <button onClick={() => onRemove(item.cartId)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#f44336' }}>
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div style={{ margin: '24px 0 0', borderTop: '2px solid #eee', paddingTop: '24px' }}>
              <div className="flex justify-between items-center" style={{ marginBottom: '24px', fontSize: '1.5rem', fontWeight: 'bold' }}>
                <span>Total:</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
              <button className="btn btn-primary" style={{ width: '100%', fontSize: '1.1rem' }}>
                Checkout
              </button>
            </div>
          </motion.div>
        </React.Fragment>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;
