import React from 'react';
import { motion } from 'framer-motion';
import { Code2, BrainCircuit, Library, Globe, Database } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming',
      icon: <Code2 size={24} className="text-cyan-400" />,
      skills: ['Python', 'C++', 'Java', 'JavaScript']
    },
    {
      title: 'Machine Learning',
      icon: <BrainCircuit size={24} className="text-cyan-400" />,
      skills: ['Regression Models', 'Data Analysis', 'Computer Vision']
    },
    {
      title: 'Libraries',
      icon: <Library size={24} className="text-cyan-400" />,
      skills: ['Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow']
    },
    {
      title: 'Web Development',
      icon: <Globe size={24} className="text-cyan-400" />,
      skills: ['ReactJS', 'HTML/CSS', 'Tailwind CSS', 'Node.js']
    },
    {
      title: 'Core Concepts',
      icon: <Database size={24} className="text-cyan-400" />,
      skills: ['Data Structures', 'DBMS', 'OOP']
    }
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100 whitespace-nowrap">
              Skills & Expertise
            </h2>
            <div className="h-[1px] w-full bg-slate-700"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card group hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-slate-700/50 rounded-lg group-hover:bg-cyan-500/10 transition-colors">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-200">{category.title}</h3>
                </div>
                <ul className="space-y-3">
                  {category.skills.map((skill, i) => (
                    <li key={i} className="flex items-center gap-2 text-slate-400">
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
