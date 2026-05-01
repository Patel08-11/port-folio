import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Folder } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'Malware Detection in Android Apps',
      description: 'Built a machine learning model to classify malicious applications effectively. Developed with a team of 3 to enhance mobile security.',
      tech: ['Python', 'Pandas', 'NumPy', 'Machine Learning'],
      github: '#',
      live: '#'
    },
    {
      title: 'AI-Based Institution Ranking System',
      description: 'Developed a robust model to analyze and rank institutions based on various performance metrics, focusing on data visualization and ML techniques.',
      tech: ['Data Visualization', 'Machine Learning', 'Python'],
      github: '#',
      live: '#'
    },
    {
      title: 'Crop Health Management using ML',
      description: 'Implemented machine learning and computer vision algorithms to predict and manage crop health, aiding in precision agriculture.',
      tech: ['Computer Vision', 'Machine Learning', 'Python'],
      github: '#',
      live: '#'
    },
    {
      title: 'Bulk Email Sender',
      description: 'Created a reliable web application for sending bulk emails efficiently, designed with a clean user interface.',
      tech: ['ReactJS', 'JavaScript', 'Node.js'],
      github: '#',
      live: '#'
    },
    {
      title: 'Temperature Converter',
      description: 'A fast and simple utility program to convert temperatures between different scales accurately.',
      tech: ['C++'],
      github: '#',
      live: '#'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-slate-800/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100 whitespace-nowrap">
              Featured Projects
            </h2>
            <div className="h-[1px] w-full bg-slate-700"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card group flex flex-col h-full"
              >
                <div className="flex justify-between items-center mb-6">
                  <Folder size={40} className="text-cyan-400" />
                  <div className="flex gap-4">
                    <a href={project.github} className="text-slate-400 hover:text-cyan-400 transition-colors">
                      <FaGithub size={20} />
                    </a>
                    <a href={project.live} className="text-slate-400 hover:text-cyan-400 transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-slate-200 mb-3 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-400 mb-6 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs font-mono text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
