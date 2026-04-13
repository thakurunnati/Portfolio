import React from 'react';
import { motion } from 'motion/react';

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center px-8 max-w-screen-2xl mx-auto pt-20">
      <div className="max-w-4xl">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-[clamp(4rem,12vw,10rem)] leading-[0.85] tracking-tighter italic mb-12"
        >
          Unnati Thakur.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-3xl md:text-5xl text-on-surface-variant leading-[1.1] font-serif"
        >
          Full Stack Developer <span className="text-primary italic">—</span> Building scalable and high-performance MERN applications with a focus on user experience.
        </motion.p>
      </div>
    </section>
  );
};

export default Hero;
