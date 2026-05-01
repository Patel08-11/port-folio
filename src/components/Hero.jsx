import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ChevronDown } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-10 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-12 z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center lg:text-left"
        >
          <p className="text-cyan-400 font-medium mb-4 tracking-wide">Hi, my name is</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-slate-100">
            Keshavpatel Enjapuri.
          </h1>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-400 mb-6">
            AI & Machine Learning Engineer <br className="hidden md:block" /> | Gen Ai and LLM Enthusiast
          </h2>
          <p className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto lg:mx-0">
            I am a B.Tech student specializing in Artificial Intelligence and Machine Learning with a strong interest in building real-world AI solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
            <Link to="projects" smooth={true} duration={500}>
              <button className="btn-primary w-full sm:w-auto">View Projects</button>
            </Link>
            <Link to="contact" smooth={true} duration={500}>
              <button className="btn-secondary w-full sm:w-auto">Contact Me</button>
            </Link>
          </div>

          <div className="flex items-center gap-6 justify-center lg:justify-start">
            <a href="https://github.com/Patel08-11" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
              <FaGithub size={24} />
            </a>
            <a href="https://www.linkedin.com/in/keshavpatel-enjapuri-98309b37b/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
              <FaLinkedin size={24} />
            </a>
            <a href="mailto:ekeshavpatel@gmail.com" className="text-slate-400 hover:text-cyan-400 transition-colors">
              <Mail size={24} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 flex justify-center"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 border-2 border-cyan-400 rounded-2xl translate-x-4 translate-y-4 -z-10"></div>
            <img
              src="/profile.jpg"
              alt="Keshavpatel Enjapuri"
              className="w-full h-full object-cover rounded-2xl shadow-2xl filter grayscale hover:grayscale-0 transition-all duration-500"
              onError={(e) => {
                e.target.src = 'https://ui-avatars.com/api/?name=Keshavsai+Patel&background=0D8ABC&color=fff&size=512';
              }}
            />
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400"
      >
        <Link to="about" smooth={true} duration={500} className="cursor-pointer">
          <ChevronDown size={32} />
        </Link>
      </motion.div>
    </section>
  );
};

export default Hero;
