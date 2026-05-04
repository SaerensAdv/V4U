import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Activity, Zap, Target, Users, PlayCircle, Star, Quote, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useRef } from "react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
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

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden selection:bg-primary selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-white/80 backdrop-blur-md border-b border-border">
        <div className="font-heading text-3xl font-black tracking-tight flex items-center gap-2">
          <Zap className="w-6 h-6 text-primary fill-primary" />
          MOMENTUM
        </div>
        <div className="hidden md:flex gap-8 font-semibold text-sm uppercase tracking-wide">
          <a href="#method" className="hover:text-primary transition-colors">The Method</a>
          <a href="#results" className="hover:text-primary transition-colors">Results</a>
          <a href="#coaches" className="hover:text-primary transition-colors">Coaches</a>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-white font-bold rounded-none px-8 py-6 text-lg uppercase tracking-wider hidden sm:flex">
          Apply Now
        </Button>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-bg.png" 
            alt="Athletic motivation background" 
            className="w-full h-full object-cover object-center opacity-90 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent w-full lg:w-3/4"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
        </div>

        <div className="container relative z-10 px-6 md:px-12 mx-auto">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <motion.div variants={fadeIn} className="flex items-center gap-3 mb-6">
              <div className="h-1 w-12 bg-secondary"></div>
              <span className="font-bold uppercase tracking-widest text-secondary">Elite Performance Coaching</span>
            </motion.div>
            
            <motion.h1 
              variants={fadeIn}
              className="font-heading text-7xl sm:text-8xl md:text-9xl font-black uppercase leading-[0.85] tracking-tighter mb-8 text-foreground"
            >
              Stop <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Waiting.</span><br />
              Start <br />
              Winning.
            </motion.h1>
            
            <motion.p 
              variants={fadeIn}
              className="text-xl md:text-2xl font-medium text-muted-foreground mb-12 max-w-2xl leading-relaxed"
            >
              You're not here to be average. Our coaching protocol is designed for ambitious performers ready to force multiply their career, mindset, and physical momentum.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-none px-12 py-8 text-xl font-bold uppercase tracking-wider group flex items-center justify-center gap-3">
                Start The Protocol
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-none px-12 py-8 text-xl font-bold uppercase tracking-wider border-2 border-foreground/10 hover:bg-foreground hover:text-white transition-colors">
                Watch Video
                <PlayCircle className="w-6 h-6 ml-2" />
              </Button>
            </motion.div>
            
            <motion.div variants={fadeIn} className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-white bg-muted overflow-hidden flex items-center justify-center">
                    <Users className="w-5 h-5 text-muted-foreground" />
                  </div>
                ))}
              </div>
              <div className="text-sm font-semibold">
                <span className="text-primary font-bold">500+</span> professionals leveled up
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Agitation / Reality Check */}
      <section className="py-24 bg-foreground text-background">
        <div className="container px-6 md:px-12 mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeIn} className="font-heading text-5xl md:text-7xl font-black uppercase tracking-tight leading-none mb-6">
                You're Capable <br/> Of More. <br/> <span className="text-primary">You Know It.</span>
              </motion.h2>
              <motion.p variants={fadeIn} className="text-xl text-muted/80 leading-relaxed font-medium">
                Most people spend their 20s and 30s waiting for permission. They read the books, listen to the podcasts, and still feel stuck in second gear. It's not a knowledge problem. It's an execution problem.
              </motion.p>
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid gap-6"
            >
              {[
                { icon: Activity, title: "Mental Friction", desc: "Overthinking decisions instead of executing with ruthless precision." },
                { icon: Target, title: "Misaligned Action", desc: "Working hard on the wrong things. Moving fast in the wrong direction." },
                { icon: Zap, title: "Low Energy State", desc: "Burning out by 3 PM. Relying on caffeine instead of actual vitality." }
              ].map((item, i) => (
                <motion.div key={i} variants={fadeIn} className="bg-card/10 p-6 border-l-4 border-primary flex gap-4">
                  <div className="bg-primary/20 p-3 shrink-0 flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-bold uppercase tracking-wide mb-2">{item.title}</h3>
                    <p className="text-muted/70">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Method Section */}
      <section id="method" className="py-32 bg-white relative overflow-hidden">
        <div className="container px-6 md:px-12 mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-heading text-6xl md:text-8xl font-black uppercase tracking-tighter mb-6">
              The <span className="text-secondary">Method</span>
            </h2>
            <p className="text-xl font-medium text-muted-foreground">
              A ruthless, systematic approach to breaking plateaus. We don't do "woo-woo". We do frameworks, data, and accountability.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: "01", title: "Audit & Baseline", color: "bg-primary", text: "text-primary", desc: "We strip away the noise and find exactly where you're losing momentum. We establish your baseline metrics across career, health, and focus." },
              { num: "02", title: "The Architecture", color: "bg-secondary", text: "text-secondary", desc: "We build a custom operating system for your life. Daily protocols, non-negotiables, and high-leverage activities designed for your specific goals." },
              { num: "03", title: "Aggressive Execution", color: "bg-foreground", text: "text-foreground", desc: "Weekly sprints. High-frequency check-ins. We hold the standard so high you have no choice but to rise to it." }
            ].map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group relative"
              >
                <div className={`absolute -inset-4 ${step.color}/5 transform scale-95 group-hover:scale-100 transition-transform duration-300 -z-10`}></div>
                <div className={`text-8xl font-heading font-black opacity-10 mb-4 ${step.text}`}>{step.num}</div>
                <h3 className="font-heading text-3xl font-black uppercase tracking-wide mb-4">{step.title}</h3>
                <p className="text-lg text-muted-foreground font-medium leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats/Ticker */}
      <section className="py-12 bg-primary text-white border-y-4 border-foreground overflow-hidden flex whitespace-nowrap">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex gap-16 items-center font-heading text-4xl sm:text-6xl font-black uppercase tracking-widest"
        >
          <span>Level Up</span> <Zap className="w-12 h-12 fill-white" />
          <span>Stop Waiting</span> <Zap className="w-12 h-12 fill-white" />
          <span>Force Multiply</span> <Zap className="w-12 h-12 fill-white" />
          <span>Build Momentum</span> <Zap className="w-12 h-12 fill-white" />
          <span>Level Up</span> <Zap className="w-12 h-12 fill-white" />
          <span>Stop Waiting</span> <Zap className="w-12 h-12 fill-white" />
        </motion.div>
      </section>

      {/* Results / Trophy Case */}
      <section id="results" className="py-32 bg-muted relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/50 to-transparent pointer-events-none"></div>
        <div className="container px-6 md:px-12 mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-1 w-12 bg-secondary"></div>
                <span className="font-bold uppercase tracking-widest text-secondary">The Trophy Case</span>
              </div>
              <h2 className="font-heading text-5xl md:text-7xl font-black uppercase tracking-tighter">
                Unreasonable <br/> Results.
              </h2>
            </div>
            <Button variant="outline" className="rounded-none border-2 border-foreground uppercase font-bold tracking-widest px-8">
              View All Wins
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                quote: "I was stuck at a director level for 3 years. Six months into the protocol, I secured a VP role and added $60k to my base. The mindset shift was violent.",
                name: "Marcus T.",
                role: "VP of Sales",
                metric: "+$60k Salary",
                highlight: "bg-primary"
              },
              {
                quote: "It's like someone upgraded my brain's RAM. The brain fog is gone. I'm building my startup on the side while crushing my day job without burning out.",
                name: "Sarah L.",
                role: "Founder / Engineer",
                metric: "2x Output",
                highlight: "bg-secondary"
              }
            ].map((test, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-white p-8 md:p-12 border-2 border-border relative group hover:border-foreground transition-colors"
              >
                <div className={`absolute top-0 left-0 w-full h-2 ${test.highlight} transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
                <Quote className="w-12 h-12 text-muted-foreground/20 mb-6" />
                <p className="text-xl md:text-2xl font-medium leading-relaxed mb-8">"{test.quote}"</p>
                <div className="flex justify-between items-end">
                  <div>
                    <h4 className="font-heading text-2xl font-bold uppercase">{test.name}</h4>
                    <p className="text-muted-foreground font-semibold">{test.role}</p>
                  </div>
                  <div className="bg-foreground text-background px-4 py-2 font-bold uppercase tracking-wider text-sm">
                    {test.metric}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent opacity-50"></div>
          {/* Abstract geometric shapes could go here */}
        </div>
        
        <div className="container px-6 md:px-12 mx-auto relative z-10 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-6xl md:text-9xl font-black uppercase tracking-tighter mb-8 leading-[0.9]">
              Time To <br/> <span className="text-primary">Pull The Trigger.</span>
            </h2>
            <p className="text-2xl font-medium mb-12 text-white/90">
              We only take 10 new clients per month. If you're ready to stop making excuses and start building momentum, apply below.
            </p>
            <Button size="lg" className="bg-foreground hover:bg-white text-white hover:text-foreground rounded-none px-16 py-10 text-2xl font-black uppercase tracking-widest group transition-all">
              Apply For The Protocol
              <ArrowUpRight className="w-8 h-8 ml-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
            <p className="mt-6 text-sm font-semibold tracking-wide text-white/70 uppercase">
              Free 30-Minute Discovery Call. Zero Pressure.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-16 border-t-8 border-primary">
        <div className="container px-6 md:px-12 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="font-heading text-4xl font-black tracking-tight flex items-center gap-2">
              <Zap className="w-8 h-8 text-primary fill-primary" />
              MOMENTUM
            </div>
            <div className="flex gap-8 font-bold uppercase tracking-widest text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Instagram</a>
              <a href="#" className="hover:text-primary transition-colors">Twitter</a>
              <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/10 pt-8 text-sm font-medium text-white/40">
            <p>© 2024 Momentum Coaching. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}