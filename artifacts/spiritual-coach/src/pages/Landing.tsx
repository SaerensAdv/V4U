import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Sparkles, Moon, Sun, Wind, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      duration: 1,
      ease: "easeOut",
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function Landing() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity1 = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <div className="min-h-[100dvh] w-full overflow-hidden selection:bg-primary/30 selection:text-primary">
      {/* Background Orbs */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <motion.div
          className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full bg-primary/10 blur-[100px]"
          animate={{
            y: [0, 20, 0],
            x: [0, -20, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-600/10 blur-[120px]"
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 mix-blend-difference text-white">
        <div className="text-xl font-serif tracking-widest uppercase opacity-90">Aura &amp; Essence</div>
        <div className="hidden md:flex gap-8 font-sans text-sm tracking-widest uppercase opacity-80">
          <a href="#about" className="hover:text-primary transition-colors">Philosophy</a>
          <a href="#offerings" className="hover:text-primary transition-colors">Journeys</a>
          <a href="#contact" className="hover:text-primary transition-colors">Connect</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex flex-col items-center justify-center text-center px-4 pt-20">
        <motion.div 
          className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-background/80 to-background"
        />
        <motion.div 
          className="absolute inset-0 -z-20 opacity-40 mix-blend-luminosity"
          style={{ y: y1, opacity: opacity1 }}
        >
          <img 
            src="/hero.png" 
            alt="Person meditating under a cosmic sky" 
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto space-y-8"
        >
          <motion.div variants={itemVariants} className="flex justify-center mb-6">
            <Sparkles className="w-6 h-6 text-primary animate-pulse" />
          </motion.div>
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-foreground leading-[1.1]"
          >
            Find Stillness in a <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-300 to-primary">Noisy World.</span>
          </motion.h1>
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto font-light leading-relaxed"
          >
            A sacred space for burned-out souls to reconnect with their inner wisdom. 
            Through breath, stillness, and deep healing, reclaim your most authentic self.
          </motion.p>
          <motion.div variants={itemVariants} className="pt-8">
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-serif text-lg px-8 py-6 rounded-full shadow-[0_0_30px_rgba(234,179,8,0.2)] transition-all duration-300 hover:shadow-[0_0_40px_rgba(234,179,8,0.4)]"
            >
              Begin Your Journey
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* About/Philosophy Section */}
      <section id="about" className="py-32 px-6 md:px-12 bg-background/50 backdrop-blur-sm relative z-10 border-t border-white/5">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center"
        >
          <div className="space-y-8">
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-serif text-primary">
              The Philosophy of <br/> Return
            </motion.h2>
            <motion.div variants={itemVariants} className="w-12 h-[1px] bg-primary/50" />
            <motion.div variants={itemVariants} className="space-y-6 text-foreground/80 font-light leading-relaxed text-lg">
              <p>
                We spend our lives seeking answers outside ourselves—in achievements, relationships, and the relentless pursuit of more. But the deepest truths are revealed only in silence.
              </p>
              <p>
                My approach is not about fixing you, because you are not broken. It is about gently stripping away the layers of conditioning, trauma, and exhaustion to reveal the radiant essence that has always been there.
              </p>
            </motion.div>
          </div>
          <motion.div 
            variants={itemVariants}
            className="relative aspect-square md:aspect-[4/5] rounded-[40px] overflow-hidden border border-white/10 p-2 shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent z-10 mix-blend-overlay" />
            <img 
              src="https://images.unsplash.com/photo-1600618528240-fb9fc964b853?auto=format&fit=crop&q=80&w=1000" 
              alt="Soft light on nature"
              className="w-full h-full object-cover rounded-[32px] opacity-80"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Offerings */}
      <section id="offerings" className="py-32 px-6 md:px-12 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="text-center space-y-6 mb-20"
          >
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-serif">Sacred Spaces</motion.h2>
            <motion.p variants={itemVariants} className="text-foreground/70 max-w-xl mx-auto font-light">
              Transformational modalities tailored to your unique spiritual blueprint.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Moon className="w-8 h-8 text-primary" />,
                title: "Deep Stillness",
                desc: "Guided meditation sessions to quiet the nervous system, release stress, and touch the void of infinite potential."
              },
              {
                icon: <Wind className="w-8 h-8 text-primary" />,
                title: "Conscious Breath",
                desc: "Somatic breathwork journeys to move stagnant energy, unblock emotional trauma, and restore vitality to the body."
              },
              {
                icon: <Heart className="w-8 h-8 text-primary" />,
                title: "Inner Child Healing",
                desc: "1:1 intuitive coaching to dialogue with your younger self, heal core wounds, and integrate fragmented parts."
              }
            ].map((offering, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { delay: i * 0.2, duration: 0.8 } }
                }}
                className="bg-card/50 backdrop-blur-md border border-white/5 p-10 rounded-[32px] hover:bg-card/80 transition-all duration-500 group"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                  {offering.icon}
                </div>
                <h3 className="text-2xl font-serif mb-4 text-foreground/90">{offering.title}</h3>
                <p className="text-foreground/70 font-light leading-relaxed">
                  {offering.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 md:px-12 bg-gradient-to-b from-background via-purple-900/10 to-background border-y border-white/5">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div variants={itemVariants} className="flex justify-center gap-2 mb-10">
            {[...Array(3)].map((_, i) => (
              <Sun key={i} className="w-5 h-5 text-primary opacity-80" />
            ))}
          </motion.div>
          <motion.h3 
            variants={itemVariants}
            className="text-3xl md:text-5xl font-serif text-foreground/90 leading-tight mb-12"
          >
            "I arrived feeling shattered and disconnected. Through our work, I found a deep, unshakeable peace I didn't know was possible. It feels like finally coming home."
          </motion.h3>
          <motion.p variants={itemVariants} className="text-primary font-sans tracking-widest uppercase text-sm">
            — Elena R., Creative Director
          </motion.p>
        </motion.div>
      </section>

      {/* CTA / Booking */}
      <section id="contact" className="py-32 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full border border-primary animate-[spin_60s_linear_infinite]" />
          <div className="absolute w-[800px] h-[800px] rounded-full border border-primary/50 animate-[spin_90s_linear_infinite_reverse]" />
        </div>
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="max-w-2xl mx-auto text-center space-y-10 relative z-10"
        >
          <motion.h2 variants={itemVariants} className="text-5xl md:text-6xl font-serif">Ready to Awaken?</motion.h2>
          <motion.p variants={itemVariants} className="text-xl text-foreground/70 font-light">
            Take the first step toward a more grounded, centered, and purposeful existence. Schedule a complimentary 20-minute discovery call.
          </motion.p>
          <motion.div variants={itemVariants} className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-serif text-lg px-8 py-6 rounded-full w-full sm:w-auto"
            >
              Book Discovery Call
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary/30 text-foreground hover:bg-primary/10 font-serif text-lg px-8 py-6 rounded-full w-full sm:w-auto border"
            >
              Email Inquiries
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 text-center text-foreground/50 text-sm font-light">
        <p>&copy; {new Date().getFullYear()} Aura &amp; Essence Coaching. All rights reserved.</p>
      </footer>
    </div>
  );
}
