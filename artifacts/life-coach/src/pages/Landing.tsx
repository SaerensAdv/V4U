import React, { useState } from "react";
import { motion } from "framer-motion";
import { Coffee, Leaf, Sun, Heart, ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// Reusable animated container for soft reveals
const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

// Organic blob SVG
const Blob1 = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path fill="currentColor" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,81.4,-46.3C91,-33.5,97.2,-18,97,-2.4C96.8,13.2,90.2,28.6,81.5,43.2C72.8,57.8,61.9,71.6,48.3,81.2C34.7,90.8,18.4,96.2,2.3,92.5C-13.8,88.8,-27.6,76,-40.4,65.2C-53.2,54.4,-65,46.5,-73.2,35.3C-81.4,24.1,-86,9.6,-86.3,-5.1C-86.6,-19.8,-82.6,-34.7,-74,-46.1C-65.4,-57.5,-52.2,-65.4,-39,-73.2C-25.8,-81,-12.9,-88.7,1.4,-91.1C15.7,-93.5,30.6,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
  </svg>
);

const Blob2 = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path fill="currentColor" d="M39.9,-65.7C54.1,-58.5,69.6,-51.7,78.7,-39.9C87.8,-28.1,90.5,-11.3,88.3,4.9C86.1,21.1,79.1,36.7,69.5,49.8C59.9,62.9,47.8,73.5,33.8,80.1C19.8,86.7,3.9,89.3,-10.8,85.6C-25.5,81.9,-38.9,71.9,-51.4,60.8C-63.9,49.7,-75.5,37.5,-81.9,23.1C-88.3,8.7,-89.5,-7.9,-84.4,-22.4C-79.3,-36.9,-67.9,-49.3,-54.6,-56.9C-41.3,-64.5,-26.1,-67.3,-12.2,-69.1C1.7,-70.9,15.6,-71.7,28,-69C40.4,-66.3,51.3,-60.1,39.9,-65.7Z" transform="translate(100 100)" />
  </svg>
);

export default function Landing() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="bg-background min-h-screen text-foreground font-sans overflow-x-hidden selection:bg-primary/20">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="font-serif text-2xl font-medium tracking-tight text-primary">Sarah Miller</a>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#philosophy" className="hover:text-primary transition-colors">Philosophy</a>
            <a href="#services" className="hover:text-primary transition-colors">Services</a>
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>
          <Button variant="default" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium shadow-sm transition-all" asChild>
            <a href="#contact">Book a Session</a>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
          <Blob1 className="text-secondary w-full h-full scale-150 transform translate-x-1/4 -translate-y-1/4" />
        </div>
        
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary-foreground text-sm font-medium mb-6">
              <Sun className="w-4 h-4" />
              <span>Find your clarity</span>
            </div>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] mb-6 text-foreground font-medium">
              Navigate life's <span className="text-primary italic">transitions</span> with grace.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-md font-light">
              A warm space to explore career pivots, shifting relationships, and finding your purpose. You don't have to figure it out alone.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-base h-14 px-8 shadow-md" asChild>
                <a href="#contact">Start the Conversation</a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full bg-transparent border-primary/20 text-foreground hover:bg-primary/5 text-base h-14 px-8" asChild>
                <a href="#philosophy">Learn More</a>
              </Button>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2} className="relative">
            <div className="relative aspect-[4/5] md:aspect-square w-full max-w-[500px] mx-auto">
              <div className="absolute inset-0 bg-secondary/20 rounded-[3rem] transform rotate-3 scale-105 transition-transform duration-700 hover:rotate-6"></div>
              <img 
                src="/hero.png" 
                alt="A warm, inviting kitchen table setting with morning light, tea, and botanical elements" 
                className="w-full h-full object-cover rounded-[3rem] shadow-xl relative z-10"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="philosophy" className="py-24 px-6 bg-card relative">
        <div className="absolute top-1/2 left-0 w-64 h-64 opacity-5 pointer-events-none">
          <Blob2 className="text-primary w-full h-full transform -translate-x-1/2 -translate-y-1/2" />
        </div>
        
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="font-serif text-3xl md:text-5xl font-medium mb-8 text-foreground">The Kitchen Table Approach</h2>
            <div className="w-12 h-1 bg-secondary mx-auto mb-10 rounded-full"></div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <p className="text-lg md:text-2xl text-muted-foreground leading-relaxed font-light">
              I believe the best conversations happen over a cup of tea in the morning light. My coaching practice is built on that same energy—warm, grounded, and deeply human. No corporate jargon, no rigid frameworks. Just an intimate space to untangle your thoughts and gently find your way forward.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Who I Help (Transitions) */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <FadeIn>
              <h2 className="font-serif text-3xl md:text-4xl font-medium mb-4">When to reach out</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Life is rarely a straight line. I help people navigate the messy, beautiful spaces in between.</p>
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FadeIn delay={0.1}>
              <div className="bg-card p-10 rounded-[2rem] border border-border/50 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col items-center text-center group">
                <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Leaf className="w-8 h-8 text-secondary-foreground" />
                </div>
                <h3 className="font-serif text-xl font-medium mb-4">Career Pivots</h3>
                <p className="text-muted-foreground leading-relaxed font-light">When what you do no longer aligns with who you are. We'll unearth your core values and map a transition that feels authentic and safe.</p>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="bg-card p-10 rounded-[2rem] border border-border/50 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col items-center text-center group">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-medium mb-4">Shifting Relationships</h3>
                <p className="text-muted-foreground leading-relaxed font-light">Navigating changing dynamics with partners, family, or friends. Learning to set boundaries with kindness and communicate your needs.</p>
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="bg-card p-10 rounded-[2rem] border border-border/50 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col items-center text-center group">
                <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Coffee className="w-8 h-8 text-secondary-foreground" />
                </div>
                <h3 className="font-serif text-xl font-medium mb-4">Finding Purpose</h3>
                <p className="text-muted-foreground leading-relaxed font-light">When life looks good on paper but feels empty in practice. We'll reconnect you with the quiet voice inside that knows exactly what you need.</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Meet Your Coach */}
      <section id="about" className="py-24 px-6 bg-secondary/5 relative">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <FadeIn className="order-2 md:order-1">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/10 rounded-[3rem] transform -rotate-3 scale-105"></div>
              <img 
                src="/coach.png" 
                alt="Sarah Miller, Life Coach" 
                className="w-full max-w-[400px] mx-auto aspect-[3/4] object-cover rounded-[3rem] shadow-lg relative z-10"
              />
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2} className="order-1 md:order-2">
            <h2 className="font-serif text-4xl md:text-5xl font-medium mb-6">Hello, I'm Sarah.</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6 font-light">
              I spent my 20s and 30s climbing a ladder that was leaning against the wrong wall. Even with a PhD in Psychology, it took me years to realize that true fulfillment isn't about achievement—it's about alignment.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8 font-light">
              Now, I help people in their 30s, 40s, and 50s navigate the beautiful, terrifying liminal spaces of life. My approach blends evidence-based psychology with deep intuition. I'm here to listen, challenge you gently, and help you find your way back to yourself.
            </p>
            <Button variant="outline" className="rounded-full border-primary/20 text-foreground hover:bg-primary/5 h-12 px-6" asChild>
              <a href="#contact">Reach out <ArrowRight className="w-4 h-4 ml-2" /></a>
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* Services / Offerings */}
      <section id="services" className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl md:text-4xl font-medium mb-4">Ways we can work together</h2>
              <p className="text-lg text-muted-foreground">Tailored support for wherever you are in your journey.</p>
            </div>
          </FadeIn>

          <div className="space-y-8">
            <FadeIn delay={0.1}>
              <div className="bg-card p-8 md:p-12 rounded-[2rem] border border-border shadow-sm flex flex-col md:flex-row gap-8 items-center">
                <div className="md:w-1/3 flex-shrink-0 text-center md:text-left">
                  <h3 className="font-serif text-2xl font-medium mb-2">The Reset</h3>
                  <div className="text-primary font-medium mb-2">4 Sessions</div>
                  <div className="text-sm text-muted-foreground">Over 1 Month</div>
                </div>
                <div className="md:w-2/3">
                  <p className="text-muted-foreground font-light mb-6">A focused intensive for when you're facing a specific, immediate transition. We'll clarify the decision in front of you and build a concrete plan to move forward.</p>
                  <Button variant="link" className="text-primary p-0 h-auto hover:no-underline hover:opacity-80 font-medium" asChild>
                    <a href="#contact">Inquire about The Reset <ArrowRight className="w-4 h-4 ml-1" /></a>
                  </Button>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="bg-card p-8 md:p-12 rounded-[2rem] border border-primary/20 shadow-md flex flex-col md:flex-row gap-8 items-center relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-bl-xl uppercase tracking-wider">
                  Most Popular
                </div>
                <div className="md:w-1/3 flex-shrink-0 text-center md:text-left">
                  <h3 className="font-serif text-2xl font-medium mb-2">The Deep Dive</h3>
                  <div className="text-primary font-medium mb-2">12 Sessions</div>
                  <div className="text-sm text-muted-foreground">Over 3 Months</div>
                </div>
                <div className="md:w-2/3">
                  <p className="text-muted-foreground font-light mb-6">A transformative container to explore your deeper patterns, unearth core desires, and slowly pivot your life's direction. We go deep, gently.</p>
                  <Button variant="link" className="text-primary p-0 h-auto hover:no-underline hover:opacity-80 font-medium" asChild>
                    <a href="#contact">Inquire about The Deep Dive <ArrowRight className="w-4 h-4 ml-1" /></a>
                  </Button>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-card relative">
        <div className="absolute bottom-0 right-0 w-1/3 h-1/2 opacity-5 pointer-events-none">
          <Blob1 className="text-secondary w-full h-full transform translate-x-1/4 translate-y-1/4" />
        </div>
        
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Heart className="w-8 h-8 text-primary mx-auto mb-8 opacity-50" />
            <h2 className="font-serif text-2xl md:text-4xl font-medium leading-relaxed mb-8">
              "Working with Sarah felt like taking a deep breath after holding it for years. She helped me find the courage to leave a career that was draining me, without ever making me feel rushed."
            </h2>
            <div className="text-muted-foreground font-medium">— Elena M., 42</div>
            <div className="text-sm text-muted-foreground font-light">Navigated a major career pivot</div>
          </FadeIn>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <FadeIn>
            <h2 className="font-serif text-4xl font-medium mb-6">Let's put the kettle on.</h2>
            <p className="text-lg text-muted-foreground leading-relaxed font-light mb-8">
              Choosing a coach is a deeply personal decision. Send me a message below, and we can set up a complimentary 30-minute chat to see if we're a good fit.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-secondary-foreground" />
                </div>
                <div>
                  <div className="font-medium text-foreground">Email</div>
                  <div className="font-light">hello@sarahmiller.coach</div>
                </div>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-medium text-foreground">Phone</div>
                  <div className="font-light">+1 (555) 123-4567</div>
                </div>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-secondary-foreground" />
                </div>
                <div>
                  <div className="font-medium text-foreground">Location</div>
                  <div className="font-light">Sessions held virtually worldwide</div>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="bg-card p-8 md:p-10 rounded-[2rem] border border-border shadow-sm">
              {isSuccess ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Heart className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-serif text-2xl font-medium mb-4">Message sent</h3>
                  <p className="text-muted-foreground font-light mb-8">Thank you for reaching out. I'll get back to you within 48 hours to schedule our intro chat.</p>
                  <Button variant="outline" className="rounded-full" onClick={() => setIsSuccess(false)}>
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">Your Name</label>
                    <Input id="name" required placeholder="Jane Doe" className="rounded-xl bg-background/50 border-border h-12" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">Your Email</label>
                    <Input id="email" type="email" required placeholder="jane@example.com" className="rounded-xl bg-background/50 border-border h-12" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">What's on your mind?</label>
                    <Textarea 
                      id="message" 
                      required 
                      placeholder="I'm feeling a bit stuck in my career and..." 
                      className="rounded-xl bg-background/50 border-border min-h-[120px] resize-y" 
                    />
                  </div>
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground h-14 text-base font-medium shadow-md transition-all"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border/50 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-serif text-xl font-medium text-primary">Sarah Miller</div>
          <div className="text-sm text-muted-foreground font-light">
            © {new Date().getFullYear()} Sarah Miller Coaching. All rights reserved.
          </div>
          <div className="flex gap-4 text-sm font-light text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
