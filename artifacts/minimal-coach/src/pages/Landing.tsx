import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Landing() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <main className="min-h-screen bg-white text-black selection:bg-primary selection:text-black">
      {/* Navbar Minimal */}
      <nav className="fixed top-0 left-0 right-0 p-6 md:p-12 flex justify-between items-start z-50 mix-blend-difference text-white">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-xl uppercase tracking-tighter"
        >
          K.
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm font-medium tracking-widest uppercase"
        >
          No Excuses.
        </motion.div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex flex-col justify-center items-center px-6 py-24 md:p-12 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none grid grid-cols-12 gap-4 px-6 md:px-12 opacity-5">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="col-span-1 h-full border-r border-black" />
          ))}
        </div>

        <div className="w-full max-w-[1400px] z-10 flex flex-col items-center">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[15vw] leading-[0.8] tracking-tighter uppercase text-center w-full mb-12"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Stop
            <br />
            Lying.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md"
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-4"
                >
                  <p className="text-center font-medium text-lg md:text-xl mb-6">
                    The truth hurts. But it works. Apply for 1:1 coaching.
                  </p>
                  <div className="relative group">
                    <input
                      type="email"
                      required
                      placeholder="YOUR EMAIL"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-transparent border-b-2 border-black py-4 px-2 text-xl md:text-2xl font-display uppercase tracking-wider focus:outline-none focus:border-primary transition-colors placeholder:text-gray-300"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-primary text-black font-display text-2xl uppercase py-6 px-8 hover:bg-black hover:text-white transition-colors duration-300 group overflow-hidden relative mt-4"
                  >
                    <span className="relative z-10">Commit Now</span>
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-12 border-2 border-black bg-primary"
                >
                  <h3 className="font-display text-4xl uppercase mb-4 text-black">
                    Done.
                  </h3>
                  <p className="font-medium text-lg text-black">
                    Check your inbox. We start tomorrow.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Supporting Content - Extreme Minimal */}
      <section className="py-32 px-6 md:px-12 border-t-2 border-black grid grid-cols-1 md:grid-cols-2 gap-24 max-w-[1400px] mx-auto">
        <div>
          <h2 className="font-display text-6xl md:text-8xl uppercase tracking-tighter mb-8 leading-[0.9]">
            The
            <br />
            Method
          </h2>
        </div>
        <div className="flex flex-col justify-center space-y-12">
          <div>
            <h3 className="font-display text-2xl uppercase tracking-widest text-primary mb-4">01. Strip</h3>
            <p className="text-xl md:text-2xl leading-relaxed">
              We remove every distraction, every excuse, and every comfort blanket you've built around your lack of progress.
            </p>
          </div>
          <div className="w-full h-px bg-gray-200" />
          <div>
            <h3 className="font-display text-2xl uppercase tracking-widest text-primary mb-4">02. Build</h3>
            <p className="text-xl md:text-2xl leading-relaxed">
              We construct a new foundation based entirely on compounding daily actions. No theory. Only execution.
            </p>
          </div>
        </div>
      </section>
      
      <footer className="border-t border-black p-6 md:p-12 flex flex-col md:flex-row justify-between items-center text-sm font-medium tracking-widest uppercase">
        <div>© {new Date().getFullYear()} K. Coaching</div>
        <div className="mt-4 md:mt-0 text-gray-400">All rights reserved</div>
      </footer>
    </main>
  );
}
