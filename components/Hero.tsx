'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center section-padding overflow-hidden">
      <div className="absolute inset-0 hero-pattern" />
      <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Welcome to my
            <span className="text-blue-600"> Portfolio</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Full-stack developer specializing in creating beautiful and functional web applications
          </p>
          <button className="btn-primary flex items-center gap-2">
            Get in touch <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative"
        >
          <div className="relative w-full aspect-square">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-orange-500 rounded-full" />
            <div className="absolute top-1/4 right-1/4 w-24 h-24 bg-blue-600 rounded-lg transform rotate-45" />
            <Image
              src="/Hassen.jpg"
              alt="Developer"
              className="rounded-2xl object-cover relative z-20"
              width={500}
              height={500}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}