import React from 'react';
import { Link } from 'react-scroll';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <h3 className="text-2xl font-bold text-blue-500">MyPortfolio</h3>
            <p className="text-gray-400 mt-2 max-w-xs mx-auto md:mx-0">
              Building digital experiences that matter.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8">
            <Link to="hero" smooth={true} duration={500} className="text-gray-400 hover:text-white cursor-pointer transition-colors">Home</Link>
            <Link to="projects" smooth={true} duration={500} className="text-gray-400 hover:text-white cursor-pointer transition-colors">Projects</Link>
            <Link to="clients" smooth={true} duration={500} className="text-gray-400 hover:text-white cursor-pointer transition-colors">Clients</Link>
            <Link to="contact" smooth={true} duration={500} className="text-gray-400 hover:text-white cursor-pointer transition-colors">Contact</Link>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; 2025 MyPortfolio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
