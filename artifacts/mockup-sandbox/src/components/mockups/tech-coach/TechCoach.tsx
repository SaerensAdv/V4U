import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap, Code2, Rocket, Terminal, TrendingUp, Shield, ArrowRight, Star, Menu } from 'lucide-react';

const THEME = {
  bg: '#08090F',
  cardBg: 'rgba(255, 255, 255, 0.03)',
  cardBorder: 'rgba(255, 255, 255, 0.05)',
  cyan: '#00E5FF',
  cyanGlow: '0 0 30px rgba(0,229,255,0.3)',
  purple: '#8B5CF6',
  purpleGlow: '0 0 30px rgba(139,92,246,0.3)',
  textMain: '#FFFFFF',
  textMuted: '#A1A1AA',
};

export function TechCoach() {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  const glowKeyframes = `
    @keyframes pulse-cyan {
      0% { box-shadow: 0 0 20px rgba(0,229,255,0.2); }
      50% { box-shadow: 0 0 40px rgba(0,229,255,0.5); }
      100% { box-shadow: 0 0 20px rgba(0,229,255,0.2); }
    }
  `;

  return (
    <div style={{ backgroundColor: THEME.bg, color: THEME.textMain, minHeight: '100vh', fontFamily: '"Space Grotesk", sans-serif', overflowX: 'hidden' }}>
      <style>{glowKeyframes}</style>
      
      {/* Grid Background */}
      <div 
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />
      
      {/* Gradient Orbs */}
      <div style={{ position: 'absolute', top: '-20%', left: '-10%', width: '50vw', height: '50vw', background: `radial-gradient(circle, rgba(0,229,255,0.15) 0%, transparent 70%)`, pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'absolute', top: '20%', right: '-10%', width: '60vw', height: '60vw', background: `radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)`, pointerEvents: 'none', zIndex: 0 }} />

      {/* Nav */}
      <nav style={{ position: 'relative', zIndex: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 2rem', borderBottom: `1px solid ${THEME.cardBorder}`, background: 'rgba(8,9,15,0.8)', backdropFilter: 'blur(12px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 'bold', fontSize: '1.25rem', letterSpacing: '-0.02em' }}>
          <Terminal size={24} color={THEME.cyan} />
          <span>Sys<span style={{ color: THEME.cyan }}>Admin</span></span>
        </div>
        <div style={{ display: 'none' }} className="md:flex gap-8 items-center text-sm font-medium" style={{ color: THEME.textMuted }}>
          <a href="#stack" style={{ cursor: 'pointer', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = THEME.textMain} onMouseOut={(e) => e.currentTarget.style.color = THEME.textMuted}>The Stack</a>
          <a href="#protocol" style={{ cursor: 'pointer', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = THEME.textMain} onMouseOut={(e) => e.currentTarget.style.color = THEME.textMuted}>Protocol</a>
          <a href="#testimonials" style={{ cursor: 'pointer', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = THEME.textMain} onMouseOut={(e) => e.currentTarget.style.color = THEME.textMuted}>Log</a>
          <button style={{ 
            background: 'transparent',
            border: `1px solid ${THEME.cyan}`,
            color: THEME.cyan,
            padding: '0.5rem 1.25rem',
            borderRadius: '4px',
            fontSize: '0.875rem',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.2s',
            animation: 'pulse-cyan 3s infinite'
          }}>
            Initialize Session
          </button>
        </div>
      </nav>

      <main style={{ position: 'relative', zIndex: 1 }}>
        {/* Hero */}
        <section style={{ padding: '8rem 2rem 6rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', maxWidth: '1000px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ 
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              background: THEME.cardBg,
              border: `1px solid ${THEME.cardBorder}`,
              borderRadius: '100px',
              fontSize: '0.875rem',
              color: THEME.cyan,
              marginBottom: '2rem'
            }}
          >
            <Zap size={14} />
            <span>v2.0 Protocol Now Available</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ 
              fontSize: 'clamp(3rem, 8vw, 5rem)', 
              fontWeight: 700, 
              lineHeight: 1.1, 
              letterSpacing: '-0.04em',
              marginBottom: '1.5rem'
            }}
          >
            Upgrade Your <br />
            <span style={{ 
              background: `linear-gradient(to right, ${THEME.cyan}, ${THEME.purple})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Operating System</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              fontSize: '1.25rem',
              color: THEME.textMuted,
              maxWidth: '600px',
              marginBottom: '3rem',
              lineHeight: 1.6
            }}
          >
            High-leverage coaching for tech founders and builders. Scale your cognition, compound your decisions, and ship faster.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}
          >
            <button style={{
              background: THEME.cyan,
              color: THEME.bg,
              border: 'none',
              padding: '1rem 2rem',
              borderRadius: '4px',
              fontSize: '1rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: THEME.cyanGlow,
              transition: 'transform 0.2s',
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              Start Free Session <ArrowRight size={18} />
            </button>
            <button style={{
              background: THEME.cardBg,
              color: THEME.textMain,
              border: `1px solid ${THEME.cardBorder}`,
              padding: '1rem 2rem',
              borderRadius: '4px',
              fontSize: '1rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}
            onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
            onMouseOut={(e) => e.currentTarget.style.background = THEME.cardBg}
            >
              Read the Docs
            </button>
          </motion.div>
        </section>

        {/* Hero Image */}
        <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', perspective: '1000px' }}>
          <motion.div 
            initial={{ opacity: 0, rotateX: 20, y: 40 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{
              width: '100%',
              aspectRatio: '16/9',
              borderRadius: '12px',
              overflow: 'hidden',
              border: `1px solid ${THEME.cardBorder}`,
              boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
              position: 'relative'
            }}
          >
            <img 
              src={`${import.meta.env.BASE_URL}tech-coach-hero.png`} 
              alt="System Architecture" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.style.background = `linear-gradient(135deg, ${THEME.bg} 0%, #111 100%)`;
              }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #08090F 0%, transparent 50%)' }} />
          </motion.div>
        </section>

        {/* Social Proof */}
        <section style={{ padding: '6rem 2rem', borderBottom: `1px solid ${THEME.cardBorder}`, overflow: 'hidden' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem', color: THEME.textMuted, fontSize: '0.875rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            EXECUTING AT SCALE FOR BUILDERS FROM
          </div>
          <div style={{ display: 'flex', gap: '4rem', justifyContent: 'center', flexWrap: 'wrap', opacity: 0.5 }}>
            {['STRIPE', 'NOTION', 'LINEAR', 'VERCEL', 'OPENAI'].map(company => (
              <span key={company} style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.05em' }}>{company}</span>
            ))}
          </div>
        </section>

        {/* The Stack */}
        <section id="stack" style={{ padding: '8rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>The Coaching Stack</h2>
            <p style={{ color: THEME.textMuted, fontSize: '1.25rem', maxWidth: '600px' }}>A systematic framework designed for technical minds, engineered for exponential returns.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {[
              { icon: <Code2 size={24} color={THEME.cyan} />, title: "Cognitive Refactoring", desc: "Identify and rewrite inefficient mental models. We debug your decision-making loops to eliminate runtime errors in execution." },
              { icon: <Rocket size={24} color={THEME.purple} />, title: "Velocity Architecture", desc: "Design systems that naturally accelerate shipping. Remove friction from your daily operations and scale your personal throughput." },
              { icon: <Shield size={24} color={THEME.cyan} />, title: "Resilience Protocols", desc: "Build emotional and operational fault-tolerance. Navigate uncertainty and market volatility without system failure." }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{
                  background: THEME.cardBg,
                  backdropFilter: 'blur(12px)',
                  border: `1px solid ${THEME.cardBorder}`,
                  borderRadius: '8px',
                  padding: '2.5rem',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '2px', background: `linear-gradient(90deg, transparent, ${i % 2 === 0 ? THEME.cyan : THEME.purple}, transparent)` }} />
                <div style={{ marginBottom: '1.5rem', background: 'rgba(255,255,255,0.05)', width: '48px', height: '48px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {feature.icon}
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem' }}>{feature.title}</h3>
                <p style={{ color: THEME.textMuted, lineHeight: 1.6 }}>{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* The Protocol (Steps) */}
        <section id="protocol" style={{ padding: '8rem 2rem', background: 'rgba(255,255,255,0.01)', borderTop: `1px solid ${THEME.cardBorder}`, borderBottom: `1px solid ${THEME.cardBorder}` }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '3rem', textAlign: 'center' }}>Implementation Protocol</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
              {[
                { step: "01", title: "System Audit", desc: "Deep dive into your current operational state, bottlenecks, and mental models." },
                { step: "02", title: "Architecture Design", desc: "Drafting the ideal state. Setting KPIs for personal leverage and team output." },
                { step: "03", title: "Continuous Deployment", desc: "Bi-weekly sprints focusing on immediate implementation and fast feedback loops." }
              ].map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}
                >
                  <div style={{ fontSize: '2.5rem', fontWeight: 700, color: THEME.cyan, opacity: 0.5 }}>{step.step}</div>
                  <div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.5rem' }}>{step.title}</h3>
                    <p style={{ color: THEME.textMuted, fontSize: '1.125rem', lineHeight: 1.6 }}>{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" style={{ padding: '8rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '4rem', textAlign: 'center' }}>Production Logs</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
            {[
              { quote: "The ROI is absurd. We refactored how I approach delegation, and my effective throughput 10x'd in a month.", author: "Sarah J.", role: "Founder & CEO, Series B" },
              { quote: "Like having a senior staff engineer for my brain. Cut through the noise and helped me focus on what actually moves the needle.", author: "Mike T.", role: "CTO, Series A" }
            ].map((t, i) => (
              <div key={i} style={{
                background: THEME.cardBg,
                border: `1px solid ${THEME.cardBorder}`,
                padding: '2rem',
                borderRadius: '8px'
              }}>
                <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.5rem' }}>
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} color={THEME.purple} fill={THEME.purple} />)}
                </div>
                <p style={{ fontSize: '1.125rem', lineHeight: 1.6, marginBottom: '2rem' }}>"{t.quote}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: THEME.cardBorder, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                    {t.author[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{t.author}</div>
                    <div style={{ fontSize: '0.875rem', color: THEME.textMuted }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding: '8rem 2rem', textAlign: 'center', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '300px', height: '300px', background: THEME.cyan, filter: 'blur(150px)', opacity: 0.1, zIndex: 0 }} />
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>Ready to compile?</h2>
            <p style={{ color: THEME.textMuted, fontSize: '1.25rem', marginBottom: '3rem' }}>
              Currently accepting 2 new founders for Q3. Apply now to initialize your coaching sequence.
            </p>
            <button style={{
              background: THEME.cyan,
              color: THEME.bg,
              border: 'none',
              padding: '1.25rem 3rem',
              borderRadius: '4px',
              fontSize: '1.125rem',
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: THEME.cyanGlow,
              transition: 'all 0.2s',
              animation: 'pulse-cyan 2s infinite'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              Apply for Coaching
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer style={{ padding: '2rem', borderTop: `1px solid ${THEME.cardBorder}`, display: 'flex', justifyContent: 'space-between', color: THEME.textMuted, fontSize: '0.875rem' }}>
          <div>© {new Date().getFullYear()} SysAdmin Coaching. All rights reserved.</div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <span style={{ cursor: 'pointer' }}>Terms</span>
            <span style={{ cursor: 'pointer' }}>Privacy</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
