import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award } from 'lucide-react';

const ExperienceEducation = () => {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Experience & Certifications Column */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <div className="flex items-center gap-4 mb-10">
              <h2 className="text-3xl font-bold text-slate-100 whitespace-nowrap">Experience</h2>
              <div className="h-[1px] w-full bg-slate-700"></div>
            </div>

            <div className="relative border-l border-slate-700 ml-3 pl-8 pb-12">
              <div className="absolute w-6 h-6 bg-slate-900 border-2 border-cyan-400 rounded-full -left-[13px] top-0 flex items-center justify-center">
                <Briefcase size={12} className="text-cyan-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-200">Secretary of Coding Club</h3>
              <p className="text-cyan-400 text-sm font-medium mb-3">Present</p>
              <p className="text-slate-400">
                Managed tech events and coordinated coding activities. Fostered a collaborative environment to help peers enhance their programming skills.
              </p>
            </div>

            <div className="flex items-center gap-4 mt-8 mb-10">
              <h2 className="text-3xl font-bold text-slate-100 whitespace-nowrap">Certifications</h2>
              <div className="h-[1px] w-full bg-slate-700"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['Python Programming (100%)', 'Data Structures (C++)', 'OOP (Java)', 'DBMS', 'Pandas & Data Visualization'].map((cert, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-cyan-500/50 transition-colors">
                  <Award className="text-cyan-400 flex-shrink-0" size={20} />
                  <span className="text-slate-300 text-sm">{cert}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education Column */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <div className="flex items-center gap-4 mb-10">
              <h2 className="text-3xl font-bold text-slate-100 whitespace-nowrap">Education</h2>
              <div className="h-[1px] w-full bg-slate-700"></div>
            </div>

            <div className="space-y-12">
              <div className="relative border-l border-slate-700 ml-3 pl-8">
                <div className="absolute w-6 h-6 bg-slate-900 border-2 border-cyan-400 rounded-full -left-[13px] top-0 flex items-center justify-center">
                  <GraduationCap size={12} className="text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-200">B.Tech Artificial Intelligence & ML</h3>
                <h4 className="text-lg text-slate-300 mb-1">Sreenidhi University</h4>
                <p className="text-cyan-400 text-sm font-medium mb-3">2024 - 2028</p>
                <p className="text-slate-400">Current CGPA: 9.0</p>
              </div>

              <div className="relative border-l border-slate-700 ml-3 pl-8">
                <div className="absolute w-6 h-6 bg-slate-900 border-2 border-slate-500 rounded-full -left-[13px] top-0 flex items-center justify-center">
                  <div className="w-2 h-2 bg-slate-500 rounded-full"></div>
                </div>
                <h3 className="text-xl font-bold text-slate-200">Intermediate</h3>
                <p className="text-slate-500 text-sm font-medium mb-3">Completed</p>
                <p className="text-slate-400">Percentage: 97.8%</p>
              </div>

              <div className="relative border-l border-slate-700 ml-3 pl-8">
                <div className="absolute w-6 h-6 bg-slate-900 border-2 border-slate-500 rounded-full -left-[13px] top-0 flex items-center justify-center">
                  <div className="w-2 h-2 bg-slate-500 rounded-full"></div>
                </div>
                <h3 className="text-xl font-bold text-slate-200">Secondary School Certificate (SSC)</h3>
                <p className="text-slate-500 text-sm font-medium mb-3">Completed</p>
                <p className="text-slate-400">CGPA: 9.7</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ExperienceEducation;
