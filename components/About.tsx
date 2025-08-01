"use client";

import { motion } from "framer-motion";
import { Code2, Palette, Globe } from "lucide-react";

export default function About() {
  const skills = [
    {
      icon: Code2,
      title: "Development",
      desc: "Expert in modern web technologies",
    },
    {
      icon: Palette,
      title: "Design",
      desc: "Creating beautiful user interfaces",
    },
    {
      icon: Globe,
      title: "Full-Stack",
      desc: "End-to-end application development",
    },
  ];

  return (
    <section className="section-padding bg-gray-50" id="about">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            I'm a passionate full-stack developer with expertise in creating
            powerfull web applications using Modern technologies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((Skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card text-center"
            >
              <Skill.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">{Skill.title}</h3>
              <p className="text-gray-600">{Skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
