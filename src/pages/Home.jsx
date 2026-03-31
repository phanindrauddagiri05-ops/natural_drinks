import React from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import JuiceCard from '../components/JuiceCard';
import { juices } from '../data/mockJuices';
import { motion } from 'framer-motion';
import { Leaf, Zap, Truck, Shield } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const features = [
  { icon: <Leaf size={32} />, color: '#4CAF50', title: 'All Natural', desc: 'Zero additives, zero preservatives. Just pure, raw nature.' },
  { icon: <Zap size={32} />, color: '#FF5722', title: 'Energy Boost', desc: 'Feel the difference with every cold-pressed sip.' },
  { icon: <Truck size={32} />, color: '#2196F3', title: 'Fast Delivery', desc: 'Fresh juices delivered within 2 days of pressing.' },
  { icon: <Shield size={32} />, color: '#9C27B0', title: 'Quality Assured', desc: 'Lab-tested for purity and freshness every batch.' },
];

const testimonials = [
  { name: 'Priya S.', text: 'The Green Detox changed my mornings completely! I feel so energized.', rating: 5 },
  { name: 'Rahul M.', text: 'Amazing flavors and super fast delivery. The weekly plan is totally worth it!', rating: 5 },
  { name: 'Ananya K.', text: 'Berry Blast is my absolute favorite. Tastes incredible and it\'s all natural!', rating: 5 },
];

const Home = ({ addToCart }) => {
  const featuredJuices = juices.slice(0, 3);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Hero */}
      <HeroSection />

      {/* Why Choose Us */}
      <section style={{ padding: '80px 24px', background: 'white' }}>
        <div className="container">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} transition={{ duration: 0.6 }}
            className="text-center" style={{ marginBottom: '56px' }}
          >
            <h2>Why Choose <span style={{ color: 'var(--primary)' }}>Natura</span>?</h2>
            <p className="lead" style={{ maxWidth: '500px', margin: '0 auto' }}>We believe good health starts with what you drink.</p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '28px' }}>
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="glass"
                style={{ padding: '32px', textAlign: 'center' }}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div style={{
                  width: '64px', height: '64px', borderRadius: '20px',
                  background: `${f.color}18`, color: f.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 20px'
                }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>{f.title}</h3>
                <p className="text-light" style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Blends */}
      <section className="container" style={{ padding: '80px 24px' }}>
        <motion.div
          className="flex justify-between items-center"
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp} style={{ marginBottom: '40px' }}
        >
          <h2>Featured <span style={{ color: 'var(--primary)' }}>Blends</span></h2>
            <Link to="/products" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>
              View All 15+ →
          </Link>
        </motion.div>

        <div className="grid grid-cols-3 gap-10">
          {featuredJuices.map((juice, i) => (
            <motion.div
              key={juice.id}
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeUp} transition={{ delay: i * 0.15 }}
            >
              <JuiceCard juice={juice} addToCart={addToCart} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Subscription Plans */}
      <section id="plans" style={{ background: 'linear-gradient(135deg, #fff9f0, #f0fff4)', padding: '80px 24px' }}>
        <div className="container">
          <motion.div
            className="text-center"
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp}
            style={{ maxWidth: '620px', margin: '0 auto 56px' }}
          >
            <h2>Flexible <span style={{ color: 'var(--primary)' }}>Subscription</span> Plans</h2>
            <p className="lead">Never run out of your favourite healthy blends. Save more when you subscribe.</p>
          </motion.div>

          <div className="flex gap-8 justify-center" style={{ flexWrap: 'wrap', alignItems: 'stretch' }}>
            {[
              { plan: 'One-Time', discount: null, desc: 'Buy exactly what you need, when you need it. No commitment required.', icon: '🛒', featured: false },
              { plan: 'Weekly', discount: '10% OFF', desc: 'Fresh juices delivered every week. Pause or cancel anytime, no questions asked.', icon: '📅', featured: true },
              { plan: 'Monthly Bulk', discount: '20% OFF', desc: 'Receive a 12-pack of your chosen flavor once a month. Maximum savings.', icon: '📦', featured: false },
            ].map((p, i) => (
              <motion.div
                key={p.plan}
                className="glass flex-col"
                style={{
                  padding: '36px', flex: '1 1 280px', maxWidth: '340px', textAlign: 'center',
                  border: p.featured ? '2px solid var(--primary)' : '2px solid transparent',
                  transform: p.featured ? 'scale(1.05)' : 'scale(1)',
                  position: 'relative'
                }}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} transition={{ delay: i * 0.15 }}
                whileHover={{ y: -8 }}
              >
                {p.featured && (
                  <div style={{
                    position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)',
                    background: 'var(--primary)', color: 'white', padding: '4px 16px',
                    borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700, whiteSpace: 'nowrap'
                  }}>
                    ⭐ Most Popular
                  </div>
                )}
                <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>{p.icon}</div>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '12px' }}>{p.plan}</h3>
                <div style={{
                  fontSize: '1.75rem', fontWeight: 800,
                  color: p.discount ? 'var(--primary)' : 'var(--text-dark)',
                  margin: '12px 0'
                }}>
                  {p.discount || 'Standard Price'}
                </div>
                <p className="text-light" style={{ lineHeight: 1.7, marginBottom: '28px' }}>{p.desc}</p>
                <Link to="/plans" className="btn btn-primary" style={{ textDecoration: 'none', marginTop: 'auto' }}>
                  Order Now
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '80px 24px', background: 'white' }}>
        <div className="container">
          <motion.h2
            className="text-center"
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp}
            style={{ marginBottom: '48px' }}
          >
            What Our Customers Say 💬
          </motion.h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '28px' }}>
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                className="glass"
                style={{ padding: '28px' }}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} transition={{ delay: i * 0.15 }}
              >
                <div style={{ fontSize: '1.25rem', marginBottom: '12px' }}>{'⭐'.repeat(t.rating)}</div>
                <p style={{ lineHeight: 1.8, marginBottom: '16px', fontStyle: 'italic' }}>"{t.text}"</p>
                <div style={{ fontWeight: 700, color: 'var(--primary)' }}>— {t.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
