import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data';

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group flex flex-col h-full bg-surface-lowest rounded-2xl overflow-hidden border border-outline-variant/5"
    >
      <div className="aspect-video overflow-hidden bg-surface-low relative">
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-background/80 backdrop-blur-md rounded-full text-[9px] uppercase tracking-widest text-primary font-bold">
            {project.type}
          </span>
        </div>
      </div>
      
      <div className="p-8 flex flex-col grow">
        <h3 className="text-3xl italic mb-3">{project.title}</h3>
        <p className="text-on-surface-variant text-sm leading-relaxed mb-8 grow">
          {project.description}
        </p>
        
        <div className="flex gap-8">
          <a href={project.github} className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] hover:text-primary transition-colors">
            GITHUB <ArrowUpRight size={14} />
          </a>
          <a href={project.live} className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] hover:text-primary transition-colors">
            LIVE <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const Portfolio = () => {
  return (
    <section id="projects" className="py-32 px-8 max-w-screen-2xl mx-auto">
      <div className="mb-20">
        <span className="text-[10px] tracking-[0.4em] text-on-surface-variant uppercase mb-4 block">Selected Works</span>
        <h2 className="text-7xl">Projects</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
