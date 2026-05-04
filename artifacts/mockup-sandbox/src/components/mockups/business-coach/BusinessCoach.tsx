import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Target, BarChart2, CheckCircle, ArrowRight, ChevronRight, BarChart, PieChart } from 'lucide-react';

const THEME = {
  primary: '#1A4FA0',
  primaryHover: '#144185',
  text: '#111827',
  textLight: '#4B5563',
  bg: '#FFFFFF',
  bgAlt: '#F9FAFB',
  border: '#E5E7EB'
};

const useGoogleFont = () => {
  useEffect(() => {
    if (!document.getElementById('google-font-inter')) {
      const link = document.createElement('link');
      link.id = 'google-font-inter';
      link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap';
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
  }, []);
};

const Button = ({ children, variant = 'primary', className = '', ...props }: any) => {
  const isPrimary = variant === 'primary';
  return (
    <button
      className={`inline-flex items-center justify-center font-medium transition-colors rounded-none px-6 py-3 text-sm ${className}`}
      style={{
        backgroundColor: isPrimary ? THEME.primary : 'transparent',
        color: isPrimary ? '#FFFFFF' : THEME.primary,
        border: `1px solid ${THEME.primary}`,
      }}
      onMouseOver={(e) => {
        if (isPrimary) e.currentTarget.style.backgroundColor = THEME.primaryHover;
        else e.currentTarget.style.backgroundColor = `${THEME.primary}10`;
      }}
      onMouseOut={(e) => {
        if (isPrimary) e.currentTarget.style.backgroundColor = THEME.primary;
        else e.currentTarget.style.backgroundColor = 'transparent';
      }}
      {...props}
    >
      {children}
    </button>
  );
};

export function BusinessCoach() {
  useGoogleFont();

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div style={{ fontFamily: '"Inter", sans-serif', color: THEME.text, backgroundColor: THEME.bg }} className="min-h-screen">
      {/* Navigation */}
      <header style={{ borderBottom: `1px solid ${THEME.border}` }} className="sticky top-0 z-50 bg-white/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div style={{ backgroundColor: THEME.primary }} className="w-8 h-8 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold tracking-tight text-xl tracking-tighter">METRIC<span style={{ color: THEME.primary }}>PARTNERS</span></span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium" style={{ color: THEME.textLight }}>
            <a href="#approach" className="hover:text-black transition-colors">Approach</a>
            <a href="#results" className="hover:text-black transition-colors">Results</a>
            <a href="#process" className="hover:text-black transition-colors">Process</a>
            <a href="#testimonials" className="hover:text-black transition-colors">Testimonials</a>
          </nav>
          <Button className="hidden md:inline-flex">
            Book a Strategy Call
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none" style={{ background: `linear-gradient(to bottom left, ${THEME.primary}, transparent)` }} />
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-2xl">
            <motion.div variants={fadeIn} className="flex items-center gap-2 mb-6">
              <div style={{ backgroundColor: `${THEME.primary}15`, color: THEME.primary }} className="px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                For C-Suite & Directors
              </div>
            </motion.div>
            <motion.h1 variants={fadeIn} className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6 text-gray-900">
              Results-Driven <br />
              <span style={{ color: THEME.primary }}>Executive Coaching</span>
            </motion.h1>
            <motion.p variants={fadeIn} className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-xl">
              We engineer leadership performance. Stop guessing and start measuring with our data-obsessed coaching methodology for ambitious executives.
            </motion.p>
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
              <Button className="h-14 px-8 text-base">
                Book a Strategy Call
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline" className="h-14 px-8 text-base">
                View Methodology
              </Button>
            </motion.div>
            
            <motion.div variants={fadeIn} className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm font-medium text-gray-500 mb-4 uppercase tracking-wider">Proven Impact</p>
              <div className="flex gap-8">
                <div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">94%</div>
                  <div className="text-sm text-gray-600">Hit targets in 90 days</div>
                </div>
                <div className="w-px h-12 bg-gray-200" />
                <div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">2.4x</div>
                  <div className="text-sm text-gray-600">Average ROI on engagement</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-tr from-gray-900/20 to-transparent z-10" />
            <img 
              src={`${import.meta.env.BASE_URL}business-coach-hero.png`} 
              alt="Executive consulting meeting" 
              className="w-full h-[600px] object-cover"
              style={{ border: `1px solid ${THEME.border}` }}
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 shadow-xl" style={{ border: `1px solid ${THEME.border}` }}>
              <div className="flex items-center gap-4">
                <div style={{ backgroundColor: `${THEME.primary}15`, color: THEME.primary }} className="w-12 h-12 flex items-center justify-center">
                  <BarChart2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-500">Q3 Performance</div>
                  <div className="text-xl font-bold text-gray-900">+34.2% Growth</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Client Logos */}
      <section style={{ backgroundColor: THEME.bgAlt, borderTop: `1px solid ${THEME.border}`, borderBottom: `1px solid ${THEME.border}` }} className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-widest mb-8">Trusted by leaders at global enterprises</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-60 grayscale mix-blend-multiply">
            {['ACME CORP', 'GLOBAL TECH', 'QUANTUM', 'NEXUS', 'ELEVATE'].map((logo, i) => (
              <div key={i} className="text-xl font-black tracking-tighter text-gray-800">{logo}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Why It Works */}
      <section id="approach" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Data-Driven, Not Feelings-Driven</h2>
          <p className="text-lg text-gray-600">We replace subjective advice with empirical frameworks. Every coaching engagement is structured around measurable business outcomes.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Target className="w-6 h-6" />,
              title: "Strategic Alignment",
              metric: "100%",
              desc: "Complete synchronization between personal leadership objectives and core business KPIs."
            },
            {
              icon: <BarChart className="w-6 h-6" />,
              title: "Quantitative Feedback",
              metric: "360°",
              desc: "Continuous performance assessment using proprietary behavioral analytics and peer data."
            },
            {
              icon: <PieChart className="w-6 h-6" />,
              title: "Execution Velocity",
              metric: "2.5x",
              desc: "Accelerated decision-making frameworks that significantly reduce strategic implementation time."
            }
          ].map((card, i) => (
            <motion.div 
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              style={{ border: `1px solid ${THEME.border}` }}
              className="p-8 hover:shadow-lg transition-shadow bg-white relative group overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300" style={{ backgroundColor: THEME.primary }} />
              <div style={{ color: THEME.primary }} className="mb-6">
                {card.icon}
              </div>
              <div className="text-4xl font-extrabold text-gray-900 mb-2">{card.metric}</div>
              <h3 className="text-xl font-bold mb-3">{card.title}</h3>
              <p className="text-gray-600 leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" style={{ backgroundColor: THEME.bgAlt }} className="py-24 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">The Methodology</h2>
              <p className="text-lg text-gray-600 mb-8">A rigorous, four-phase framework designed to identify bottlenecks, align on objectives, and scale operational efficiency.</p>
              <Button>Download Full Curriculum</Button>
            </div>
            
            <div className="space-y-8">
              {[
                { step: "01", title: "Diagnostic Assessment", desc: "Comprehensive analysis of current leadership patterns, team dynamics, and business constraints." },
                { step: "02", title: "Strategic Alignment", desc: "Mapping leadership behaviors directly to quarterly and annual enterprise objectives." },
                { step: "03", title: "Tactical Execution", desc: "Implementation of custom operational frameworks and weekly accountability sprints." },
                { step: "04", title: "Scale & Sustain", desc: "Institutionalizing new behaviors to ensure long-term ROI long after the engagement ends." }
              ].map((phase, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div style={{ color: THEME.primary }} className="text-xl font-black border-b-2 pb-1 border-current">{phase.step}</div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{phase.title}</h4>
                    <p className="text-gray-600">{phase.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section id="testimonials" className="py-24 max-w-7xl mx-auto px-6">
        <div className="bg-gray-900 text-white p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 opacity-10 transform translate-x-1/3 -translate-y-1/3">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 0H100V100H0V0Z" fill="currentColor"/>
            </svg>
          </div>
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <svg className="w-12 h-12 mx-auto mb-8 opacity-20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <blockquote className="text-2xl md:text-4xl font-medium leading-tight mb-8">
              "The most rigorous coaching engagement I've ever experienced. It wasn't about feeling better; it was about operationalizing my leadership. We added 14% to our bottom line within the first two quarters."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center text-lg font-bold">
                SJ
              </div>
              <div className="text-left">
                <div className="font-bold text-lg">Sarah Jenkins</div>
                <div className="text-gray-400 text-sm">Chief Operating Officer, Global Tech</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: THEME.primary }} className="py-24 text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl font-extrabold mb-6">Ready to scale your impact?</h2>
          <p className="text-xl text-white/80 mb-10">Schedule a 30-minute diagnostic call to determine if our methodology is the right fit for your objectives.</p>
          <div className="bg-white p-8 max-w-xl mx-auto text-gray-900">
            <h3 className="text-2xl font-bold mb-6">Request a Strategy Session</h3>
            <form className="space-y-4 text-left" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">First Name</label>
                  <input type="text" className="w-full border border-gray-300 p-3 outline-none focus:border-blue-600" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Last Name</label>
                  <input type="text" className="w-full border border-gray-300 p-3 outline-none focus:border-blue-600" placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Corporate Email</label>
                <input type="email" className="w-full border border-gray-300 p-3 outline-none focus:border-blue-600" placeholder="john@company.com" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Current Primary Objective</label>
                <select className="w-full border border-gray-300 p-3 outline-none focus:border-blue-600 bg-white">
                  <option>Scaling Operations</option>
                  <option>Executive Transition</option>
                  <option>Board/Investor Alignment</option>
                  <option>Team Performance</option>
                </select>
              </div>
              <Button className="w-full h-12 mt-4 text-base">
                View Available Times
              </Button>
              <p className="text-xs text-gray-500 text-center mt-4">Confidential and secure. We respect your data.</p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0 text-white">
            <div style={{ backgroundColor: THEME.primary }} className="w-6 h-6 flex items-center justify-center">
              <TrendingUp className="w-3 h-3 text-white" />
            </div>
            <span className="font-bold tracking-tight">METRIC<span style={{ color: THEME.primary }}>PARTNERS</span></span>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-white transition-colors">Methodology</a>
            <a href="#" className="hover:text-white transition-colors">Case Studies</a>
            <a href="#" className="hover:text-white transition-colors">Insights</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <div className="text-sm mt-4 md:mt-0">
            &copy; {new Date().getFullYear()} MetricPartners LLC. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
