import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Leaf, Mountain, Wind, Sun, Heart, TreePine, ArrowRight, Menu } from "lucide-react";
import heroImage from "../../../assets/images/nature-hero.png";
import coachImage from "../../../assets/images/nature-coach.png";

const colors = {
  bg: "#F5F0E8",
  primaryGreen: "#2A5012",
  brown: "#6B4226",
  text: "#1C2B10",
  lightGreen: "#E8F0E3",
};

const fonts = {
  heading: "'Vollkorn', serif",
  body: "'Lato', sans-serif",
};

const BlobOne = () => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="absolute w-full h-full object-cover opacity-10 pointer-events-none" preserveAspectRatio="none">
    <path fill={colors.primaryGreen} d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,81.1,-46.2C90.4,-33.3,96,-16.6,94.9,-0.6C93.8,15.4,85.9,30.8,75.4,43.3C64.9,55.8,51.8,65.4,37.6,73.1C23.4,80.8,8.1,86.6,-7.1,88.4C-22.3,90.2,-37.4,88.1,-50.2,79.9C-63,71.7,-73.5,57.4,-81.4,41.4C-89.3,25.4,-94.6,7.7,-93.2,-9.5C-91.8,-26.7,-83.7,-43.4,-71.4,-55.8C-59.1,-68.2,-42.6,-76.3,-27.1,-80.7C-11.6,-85.1,2.5,-85.8,17.5,-81.4C32.5,-77,47.5,-67.5,44.7,-76.4Z" transform="translate(100 100)" />
  </svg>
);

const BlobTwo = () => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="absolute w-full h-full object-cover opacity-10 pointer-events-none" preserveAspectRatio="none">
    <path fill={colors.brown} d="M51.9,-75.4C66.1,-65.7,75.5,-49.6,81.7,-32.4C87.9,-15.2,90.9,3.1,86.1,19.3C81.3,35.5,68.7,49.6,54.1,60.8C39.5,72,22.9,80.3,5.1,83.1C-12.7,85.9,-31.7,83.2,-46.7,73.3C-61.7,63.4,-72.7,46.3,-79.8,27.8C-86.9,9.3,-90,-10.6,-83.8,-26.6C-77.6,-42.6,-62.1,-54.7,-46.6,-64.1C-31.1,-73.5,-15.6,-80.2,1.3,-82C18.2,-83.8,36.4,-80.7,51.9,-75.4Z" transform="translate(100 100)" />
  </svg>
);

export function NatureCoach() {
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700&family=Vollkorn:ital,wght@0,400;0,600;0,700;1,400&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  };

  return (
    <div style={{ backgroundColor: colors.bg, color: colors.text, fontFamily: fonts.body }} className="min-h-screen overflow-x-hidden selection:bg-[#2A5012] selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 transition-all duration-500 bg-[#F5F0E8]/90 backdrop-blur-sm border-b border-[#2A5012]/10 py-4 px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-2" style={{ color: colors.primaryGreen }}>
          <Leaf className="w-6 h-6" />
          <span style={{ fontFamily: fonts.heading }} className="text-xl font-semibold tracking-tight">Grounded</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          <a href="#offerings" className="hover:opacity-70 transition-opacity">Offerings</a>
          <a href="#about" className="hover:opacity-70 transition-opacity">About</a>
          <a href="#retreats" className="hover:opacity-70 transition-opacity">Retreats</a>
          <button style={{ backgroundColor: colors.primaryGreen }} className="text-[#F5F0E8] px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity">
            Begin Journey
          </button>
        </div>
        <button className="md:hidden">
          <Menu className="w-6 h-6" />
        </button>
      </nav>

      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt="Mist in a lush forest" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#1C2B10]/40 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#F5F0E8] via-transparent to-transparent"></div>
        </div>
        
        <motion.div 
          initial="hidden" animate="visible" variants={staggerContainer}
          className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20"
        >
          <motion.h1 
            variants={fadeIn}
            style={{ fontFamily: fonts.heading }} 
            className="text-5xl md:text-7xl lg:text-8xl text-[#F5F0E8] font-normal tracking-tight leading-[1.1] mb-6"
          >
            Find Your Way<br/><span className="italic">Back to Yourself</span>
          </motion.h1>
          <motion.p 
            variants={fadeIn}
            className="text-lg md:text-xl text-[#F5F0E8]/90 font-light max-w-2xl mx-auto mb-10"
          >
            Nature-based somatic coaching and wilderness retreats to help you slow down, reconnect, and remember who you are beneath the noise.
          </motion.p>
          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              style={{ backgroundColor: colors.bg, color: colors.primaryGreen }} 
              className="px-8 py-4 rounded-full text-lg font-medium hover:bg-white transition-colors flex items-center gap-2 group"
            >
              Explore Offerings <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Offerings */}
      <section id="offerings" className="py-24 px-6 relative">
        <div className="absolute top-0 left-0 w-full h-64 overflow-hidden -z-10 transform -translate-y-1/2">
           <BlobOne />
        </div>
        
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 style={{ fontFamily: fonts.heading, color: colors.primaryGreen }} className="text-4xl md:text-5xl mb-4">What We Do Together</h2>
            <div className="w-16 h-px mx-auto mb-6" style={{ backgroundColor: colors.brown }}></div>
            <p className="max-w-2xl mx-auto text-lg opacity-80">Whether you're looking for ongoing support or a deep dive in the wild, we'll design a path that honors your unique rhythm.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: TreePine, title: "Forest Therapy", desc: "Guided immersions in nature to regulate the nervous system and awaken the senses." },
              { icon: Wind, title: "Somatic Breath", desc: "Body-based practices to release stored tension and return to a state of flow." },
              { icon: Sun, title: "Wild Reflection", desc: "1:1 coaching held outdoors, using the landscape as a mirror for your inner work." }
            ].map((offering, i) => (
              <motion.div 
                key={i}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: i * 0.2 } }
                }}
                className="group cursor-default"
              >
                <div style={{ backgroundColor: colors.lightGreen }} className="w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-500">
                  <offering.icon className="w-8 h-8" style={{ color: colors.primaryGreen }} />
                </div>
                <h3 style={{ fontFamily: fonts.heading, color: colors.primaryGreen }} className="text-2xl text-center mb-3">{offering.title}</h3>
                <p className="text-center opacity-80 leading-relaxed">{offering.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 relative" style={{ backgroundColor: colors.primaryGreen }}>
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}
            className="order-2 md:order-1 relative"
          >
            <div className="aspect-[3/4] rounded-t-full overflow-hidden border-4 border-[#F5F0E8]/20">
              <img src={coachImage} alt="Coach in nature" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-[#F5F0E8] p-6 rounded-lg max-w-xs shadow-xl hidden md:block">
              <p style={{ fontFamily: fonts.heading, color: colors.brown }} className="text-xl italic">"The trees are our oldest teachers. We just need to remember how to listen."</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}
            className="order-1 md:order-2 text-[#F5F0E8]"
          >
            <h2 style={{ fontFamily: fonts.heading }} className="text-4xl md:text-5xl mb-6">Rooted in the Wild</h2>
            <div className="w-16 h-px mb-8" style={{ backgroundColor: colors.brown }}></div>
            <div className="space-y-6 text-lg font-light opacity-90 leading-relaxed">
              <p>For a decade, I ran the corporate marathon. I built companies, chased metrics, and slowly lost contact with my own body. Burnout wasn't just physical; it was spiritual.</p>
              <p>My healing didn't come from a clinic or an app. It came from sitting silently in old-growth forests. It came from feeling the earth hold my weight.</p>
              <p>Now, I guide others back to this fundamental connection. Through somatic practices and wilderness immersion, we work together to untangle the knots of modern life and uncover the quiet resilience that has always been yours.</p>
            </div>
            <button className="mt-10 border-b border-[#F5F0E8] pb-1 hover:opacity-70 transition-opacity uppercase tracking-widest text-sm flex items-center gap-2">
              Read My Full Story <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Itinerary */}
      <section id="retreats" className="py-24 px-6 relative overflow-hidden">
        <div className="absolute right-0 top-1/4 w-96 h-96 -z-10">
          <BlobTwo />
        </div>
        
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 style={{ fontFamily: fonts.heading, color: colors.primaryGreen }} className="text-4xl md:text-5xl mb-4">A Day in the Wild</h2>
            <p className="text-lg opacity-80 max-w-xl mx-auto">What to expect on our immersive day retreats.</p>
          </motion.div>

          <div className="relative border-l-2 ml-4 md:mx-auto" style={{ borderColor: colors.lightGreen }}>
            {[
              { time: "Sunrise", title: "Silent Arrival", desc: "We gather at the trailhead in silence, setting intentions and leaving our devices behind." },
              { time: "Mid-Morning", title: "Forest Immersion", desc: "A slow, guided walk focusing on sensory expansion and grounding practices." },
              { time: "High Sun", title: "Somatic Session", desc: "1:1 coaching focused on body awareness and nervous system regulation." },
              { time: "Afternoon", title: "Fire & Integration", desc: "Sharing tea around a fire, journaling, and integrating the day's insights." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.6, delay: i * 0.1 }}
                className="mb-12 ml-8 relative"
              >
                <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full border-4 bg-white" style={{ borderColor: colors.primaryGreen }}></div>
                <div style={{ color: colors.brown }} className="text-sm font-bold uppercase tracking-widest mb-1">{item.time}</div>
                <h3 style={{ fontFamily: fonts.heading, color: colors.primaryGreen }} className="text-2xl mb-2">{item.title}</h3>
                <p className="opacity-80 leading-relaxed max-w-md">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6" style={{ backgroundColor: colors.lightGreen }}>
        <div className="max-w-5xl mx-auto">
          <Heart className="w-10 h-10 mx-auto mb-10" style={{ color: colors.brown }} />
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <p style={{ fontFamily: fonts.heading, color: colors.primaryGreen }} className="text-2xl italic mb-6 leading-relaxed">
                "I arrived completely depleted. After three days in the woods with this guidance, I felt a kind of quiet strength I hadn't known since childhood. It wasn't just relaxing; it was profoundly recalibrating."
              </p>
              <p className="font-bold tracking-wide uppercase text-sm" style={{ color: colors.brown }}>— Sarah J., Founder</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}>
              <p style={{ fontFamily: fonts.heading, color: colors.primaryGreen }} className="text-2xl italic mb-6 leading-relaxed">
                "The somatic work we did under the redwoods unlocked things years of traditional therapy hadn't touched. I finally understand what it means to be 'in my body'."
              </p>
              <p className="font-bold tracking-wide uppercase text-sm" style={{ color: colors.brown }}>— Marcus T., Architect</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-32 px-6 relative text-center">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent to-[#E8F0E3]/50"></div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="max-w-3xl mx-auto">
          <Mountain className="w-12 h-12 mx-auto mb-8" style={{ color: colors.primaryGreen }} />
          <h2 style={{ fontFamily: fonts.heading, color: colors.primaryGreen }} className="text-5xl md:text-6xl mb-6">Ready to Return?</h2>
          <p className="text-xl opacity-80 mb-10 max-w-xl mx-auto">Spaces for wilderness immersions are limited to preserve the intimacy of the experience.</p>
          <button style={{ backgroundColor: colors.primaryGreen }} className="text-[#F5F0E8] px-10 py-5 rounded-full text-lg font-medium hover:opacity-90 transition-opacity shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-300">
            Schedule a Discovery Call
          </button>
        </motion.div>
      </section>
      
      <footer className="py-8 text-center text-sm opacity-60 border-t" style={{ borderColor: "rgba(42, 80, 18, 0.1)" }}>
        <p>© {new Date().getFullYear()} Grounded Coaching. All rights reserved.</p>
      </footer>
    </div>
  );
}
