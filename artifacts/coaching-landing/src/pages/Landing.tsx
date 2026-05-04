import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowRight, ChevronRight, Shield, Award, Users } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Landing() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Inquiry received.",
        description: "Our office will reach out within 24 hours to schedule your strategy session.",
      });
    }, 1500);
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { staggerChildren: 0.2 }
  };

  return (
    <div className="min-h-[100dvh] bg-background text-foreground selection:bg-primary/20 font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center backdrop-blur-md bg-background/80 border-b border-border/50">
        <div className="text-xl font-serif tracking-widest text-primary">MONTGOMERY & CO.</div>
        <Button variant="outline" className="hidden md:flex border-primary/20 text-primary hover:bg-primary/10 transition-colors" onClick={() => document.getElementById('inquiry')?.scrollIntoView({ behavior: 'smooth' })}>
          Inquire
        </Button>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center pt-24 pb-12 px-6 lg:px-24">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/30 z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background z-10" />
          <img 
            src="/hero.png" 
            alt="Luxurious private advisory office" 
            className="w-full h-full object-cover object-center opacity-40 grayscale-[0.2]"
          />
        </div>
        
        <div className="relative z-20 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[1px] w-12 bg-primary" />
              <span className="uppercase tracking-widest text-sm text-primary font-medium">Confidential Advisory</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif leading-[1.1] mb-8 text-foreground">
              Where power <br />
              <span className="text-primary italic">goes to think.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed mb-12 font-light">
              World-class executive coaching for C-suite leaders navigating pivotal moments. When the stakes are highest, silence is your greatest asset.
            </p>
            
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-7 rounded-none transition-all group"
              onClick={() => document.getElementById('inquiry')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Book a Strategy Session
              <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* The Dilemma Section */}
      <section className="py-32 px-6 lg:px-24 bg-background border-t border-border/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 lg:gap-32 items-center">
            <motion.div {...fadeInUp}>
              <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
                The air is thinnest <br /> at the summit.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                You've built companies, navigated boardrooms, and driven unprecedented growth. But the challenges you face now have no playbook. IPOs, hostile acquisitions, leadership transitions—these are not problems you solve alone, nor are they problems you can discuss with your team.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                You need a sounding board that matches your intellect and respects your confidentiality. A quiet room where strategy is forged without judgment.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative p-12 bg-secondary/30 border border-border/50 rounded-sm"
            >
              <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-primary/50" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-primary/50" />
              
              <blockquote className="text-2xl font-serif leading-snug italic text-foreground mb-6">
                "Montgomery provided the clarity I needed during our Series C transition. The ROI on those private conversations is incalculable."
              </blockquote>
              <div className="flex flex-col">
                <span className="font-medium text-primary">Elena Rostova</span>
                <span className="text-sm text-muted-foreground">CEO, Horizon Tech</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expertise / Services */}
      <section className="py-32 px-6 lg:px-24 bg-secondary/10">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="mb-20">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] w-12 bg-primary" />
              <span className="uppercase tracking-widest text-sm text-primary font-medium">Areas of Counsel</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-serif">Pivotal moments.</h2>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: <Award className="h-8 w-8 text-primary mb-6" />,
                title: "Scale & Transition",
                desc: "Navigating the shift from founder to public company CEO, managing board dynamics, and maintaining culture during hyper-growth."
              },
              {
                icon: <Shield className="h-8 w-8 text-primary mb-6" />,
                title: "Crisis Navigation",
                desc: "Strategic counsel during periods of extreme volatility, hostile actions, reputation management, and executive team restructuring."
              },
              {
                icon: <Users className="h-8 w-8 text-primary mb-6" />,
                title: "Legacy & Succession",
                desc: "Planning deliberate exits, grooming the next generation of leadership, and defining post-executive purpose."
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                variants={fadeInUp}
                className="group p-8 border border-border/40 hover:border-primary/30 transition-colors bg-background/50"
              >
                {service.icon}
                <h3 className="text-2xl font-serif mb-4">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lead Generation Form */}
      <section id="inquiry" className="py-32 px-6 lg:px-24 bg-background relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none" />
        
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Request an Audience.</h2>
            <p className="text-lg text-muted-foreground">
              Our practice is strictly limited to 12 active clients. <br className="hidden md:block"/>
              Please submit a brief inquiry below to begin the conversation.
            </p>
          </motion.div>

          <motion.div {...fadeInUp}>
            <form onSubmit={handleSubmit} className="bg-secondary/20 p-8 md:p-12 border border-border/50 backdrop-blur-sm">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="space-y-3">
                  <Label htmlFor="name" className="text-xs uppercase tracking-wider text-muted-foreground">Full Name</Label>
                  <Input id="name" required className="bg-transparent border-0 border-b border-border/50 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary text-lg h-12" placeholder="Jane Doe" />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="email" className="text-xs uppercase tracking-wider text-muted-foreground">Private Email</Label>
                  <Input id="email" type="email" required className="bg-transparent border-0 border-b border-border/50 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary text-lg h-12" placeholder="jane@company.com" />
                </div>
              </div>

              <div className="space-y-3 mb-8">
                <Label htmlFor="company" className="text-xs uppercase tracking-wider text-muted-foreground">Company & Role</Label>
                <Input id="company" required className="bg-transparent border-0 border-b border-border/50 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary text-lg h-12" placeholder="CEO, Acme Corp" />
              </div>

              <div className="space-y-3 mb-12">
                <Label htmlFor="message" className="text-xs uppercase tracking-wider text-muted-foreground">Current Objective</Label>
                <Textarea 
                  id="message" 
                  required 
                  className="bg-transparent border-0 border-b border-border/50 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary text-lg min-h-[100px] resize-none" 
                  placeholder="Briefly describe the nature of your inquiry..." 
                />
              </div>

              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-8 rounded-none transition-all"
              >
                {isSubmitting ? "Submitting Inquiry..." : "Book a Strategy Session"}
              </Button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border/20 text-center">
        <div className="text-xl font-serif tracking-widest text-primary/50 mb-4">MONTGOMERY & CO.</div>
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Montgomery & Co. Advisory. All rights reserved. Strict Confidentiality Assured.</p>
      </footer>
    </div>
  );
}
