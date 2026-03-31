import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Zap, Calendar, Package } from 'lucide-react';

const Plans = () => {
  const plans = [
    {
      id: 'one-time',
      name: 'One-Time Purchase',
      icon: <Package size={32} />,
      color: '#2196F3',
      description: 'Buy exactly what you need, when you need it. No commitment required.',
      features: ['Flexible quantity', 'No subscription', 'Free delivery'],
      discount: 0,
      popular: false
    },
    {
      id: 'weekly',
      name: 'Weekly Subscription',
      icon: <Calendar size={32} />,
      color: '#4CAF50',
      description: 'Fresh juices delivered every week. Pause or cancel anytime, no questions asked.',
      features: ['10% off every order', 'Free delivery', 'Skip or cancel anytime', 'Priority support'],
      discount: 10,
      popular: true
    },
    {
      id: 'monthly',
      name: 'Monthly Bulk (12 pack)',
      icon: <Zap size={32} />,
      color: '#FF9800',
      description: 'Receive a 12-pack of your chosen flavor once a month. Maximum savings.',
      features: ['20% off every order', 'Free express delivery', 'Exclusive flavors', 'Loyalty rewards'],
      discount: 20,
      popular: false
    }
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Header */}
      <div style={{ 
        background: 'linear-gradient(135deg, #fff9f0 0%, #f0fff4 100%)', 
        padding: '80px 24px', 
        textAlign: 'center' 
      }}>
        <div className="container">
          <motion.h1
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            style={{ fontSize: '3.5rem', marginBottom: '16px' }}
          >
            Flexible <span style={{ color: 'var(--primary)' }}>Subscription</span> Plans
          </motion.h1>
          <p className="lead" style={{ maxWidth: '600px', margin: '0 auto 32px' }}>
            Never run out of your favourite healthy blends. Subscribe and save more with flexible delivery options.
          </p>
        </div>
      </div>

      {/* Plans Grid */}
      <section className="container" style={{ padding: '80px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', maxWidth: '1100px', margin: '0 auto' }}>
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15 }}
              style={{
                background: 'white',
                borderRadius: '24px',
                padding: '40px 32px',
                textAlign: 'center',
                position: 'relative',
                border: plan.popular ? '3px solid var(--primary)' : '2px solid #eee',
                boxShadow: plan.popular ? '0 20px 60px rgba(139, 195, 74, 0.2)' : '0 4px 20px rgba(0,0,0,0.06)',
                transform: plan.popular ? 'scale(1.05)' : 'scale(1)',
                transition: 'all 0.3s'
              }}
              whileHover={{ y: -8 }}
            >
              {plan.popular && (
                <div style={{
                  position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)',
                  background: 'var(--primary)', color: 'white', padding: '6px 20px',
                  borderRadius: '20px', fontSize: '0.85rem', fontWeight: 700, whiteSpace: 'nowrap'
                }}>
                  ⭐ Most Popular
                </div>
              )}

              <div style={{
                width: '72px', height: '72px', borderRadius: '20px',
                background: `${plan.color}18`, color: plan.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 24px'
              }}>
                {plan.icon}
              </div>

              <h3 style={{ fontSize: '1.6rem', marginBottom: '12px' }}>{plan.name}</h3>
              
              {plan.discount > 0 && (
                <div style={{
                  display: 'inline-block',
                  padding: '6px 16px',
                  background: `${plan.color}18`,
                  color: plan.color,
                  borderRadius: '20px',
                  fontSize: '0.9rem',
                  fontWeight: 'bold',
                  marginBottom: '16px'
                }}>
                  Save {plan.discount}% Every Order
                </div>
              )}

              <p style={{ 
                color: 'var(--text-light)', 
                lineHeight: 1.7, 
                marginBottom: '28px',
                fontSize: '1rem'
              }}>
                {plan.description}
              </p>

              <div style={{ 
                textAlign: 'left', 
                marginBottom: '32px',
                background: '#f8f8f8',
                borderRadius: '16px',
                padding: '20px'
              }}>
                {plan.features.map((feature, fIdx) => (
                  <div 
                    key={fIdx}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '12px',
                      padding: '8px 0',
                      borderBottom: fIdx < plan.features.length - 1 ? '1px solid #eee' : 'none'
                    }}
                  >
                    <Check size={18} color="#4CAF50" />
                    <span style={{ fontSize: '0.95rem' }}>{feature}</span>
                  </div>
                ))}
              </div>

              <Link 
                to="/shop" 
                className="btn btn-primary" 
                style={{ 
                  textDecoration: 'none', 
                  width: '100%',
                  background: plan.popular ? 'var(--primary)' : 'var(--text-dark)',
                  padding: '16px',
                  fontSize: '1.1rem'
                }}
              >
                {plan.id === 'one-time' ? 'Shop Now' : 'Subscribe & Save'}
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section style={{ background: '#f8f8f8', padding: '80px 24px' }}>
        <div className="container">
          <motion.h2
            className="text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            style={{ marginBottom: '48px' }}
          >
            Frequently Asked Questions
          </motion.h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', maxWidth: '900px', margin: '0 auto' }}>
            {[
              { q: 'Can I cancel my subscription anytime?', a: 'Yes! You can pause or cancel your subscription at any time with no questions asked.' },
              { q: 'How fresh are the juices?', a: 'All our juices are cold-pressed within 24 hours of delivery to ensure maximum freshness.' },
              { q: 'Do you deliver nationwide?', a: 'Yes, we deliver to most major cities across India.' },
              { q: 'Can I change my flavor each month?', a: 'Absolutely! You can switch flavors or try different ones with each order.' }
            ].map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                style={{
                  background: 'white',
                  padding: '24px',
                  borderRadius: '16px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.04)'
                }}
              >
                <h4 style={{ margin: '0 0 12px', fontSize: '1.1rem' }}>{faq.q}</h4>
                <p style={{ margin: 0, color: 'var(--text-light)', lineHeight: 1.6 }}>{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Plans;
