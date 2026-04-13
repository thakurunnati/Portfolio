import React from 'react';

const Footer = () => {
  return (
    <footer className="py-16 px-8 bg-surface-lowest border-t border-outline-variant/10">
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        
      <div className="flex gap-12">
  {[
    { name: 'GITHUB', href:"https://github.com/thakurunnati" },
    { name: 'LINKEDIN', href: "https://www.linkedin.com/in/unnati-thakur1/"}
  ].map((social) => (
    <a 
      key={social.name} 
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[10px] tracking-[0.2em] text-on-surface/40 hover:text-primary transition-colors"
    >
      {social.name}
    </a>
  ))}
</div>
        
        <div className="text-on-surface/20 font-serif italic text-2xl">
          Curating Logic.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
