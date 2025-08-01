'use client';

import { motion } from 'framer-motion';
import { Smartphone, Globe2, Backpack } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      icon: Globe2,
      title: 'B2B E-commerce Agrifood',
      description: 'A B2B e-commerce platform for the agrifood sector, connecting professionals through efficient, scalable, and role-based digital trade.',
    },
    {
      icon: Backpack,
      title: 'Travel Agency platform',
      description: 'Built TunisieSafari, a user-friendly travel platform offering tours, flights, hotels, and restaurants, showcasing web design and business intelligence skills.',
    },
    {
      icon: Smartphone,
      title: 'Mobile Application Development',
      description: 'Systeme Etoile Tunisienne (SET): A centralized mobile platform streamlining Tunisian administration for enhanced efficiency, transparency, and citizen experience.',
    },
  ];

  return (
    <section className="section-padding" id="projects">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">My Projects</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From idea to execution, I build projects that are impactful, scalable, and tailored to your goals.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card"
            >
              <service.icon className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}