import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 bg-slate-800/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100 whitespace-nowrap">
              About Me
            </h2>
            <div className="h-[1px] w-full bg-slate-700"></div>
          </div>

          <div className="text-lg text-slate-400 space-y-6 leading-relaxed">
            <p>
              Hello! I'm Keshavpatel, a B.Tech student specializing in Artificial Intelligence and Machine Learning. 
              My journey in tech is driven by a strong interest in building real-world AI solutions that solve practical problems.
            </p>
            <p>
              I thrive on working with data and algorithms, focusing on machine learning, data analysis, and computer vision projects. 
              Whether it's developing predictive models for agriculture or detecting malware using ML classifiers, I enjoy the challenge of 
              translating complex data into actionable insights.
            </p>
            <p>
              Beyond coding, I actively participate in the tech community as the Secretary of the Coding Club, 
              where I organize events and foster a collaborative environment for fellow students to learn and grow.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
