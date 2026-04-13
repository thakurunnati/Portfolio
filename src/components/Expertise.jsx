import React from 'react';
import { SKILLS } from '../data';

const Expertise = () => {
  return (
    <section id="expertise" className="bg-surface-low py-32 px-8">
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-4">
          <h2 className="text-5xl italic mb-8">Expertise</h2>
          <p className="text-on-surface-variant leading-relaxed max-w-md">
           I'm an Aspiring Full stack developer, driven by structured problem-solving and system thinking. Currently specializing in MERN stack development. <br />I specialize in React and modern JavaScript frameworks, always staying updated with the 
              latest industry trends and best practices.
          </p>
        </div>
        
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Frontend */}
          <div className="space-y-8">
            <h3 className="text-[10px] tracking-[0.3em] uppercase text-primary border-b border-outline-variant pb-4">Frontend</h3>
            <div className="flex flex-wrap gap-3">
              {SKILLS.frontend.map(skill => (
                <span key={skill} className="px-5 py-2.5 bg-surface-high rounded-full text-xs font-medium tracking-wide border border-outline-variant/10">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
          {/* Backend */}
          <div className="space-y-8">
            <h3 className="text-[10px] tracking-[0.3em] uppercase text-primary border-b border-outline-variant pb-4">Backend</h3>
            <div className="flex flex-wrap gap-3">
              {SKILLS.backend.map(skill => (
                <span key={skill} className="px-5 py-2.5 bg-surface-high rounded-full text-xs font-medium tracking-wide border border-outline-variant/10">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Expertise;
