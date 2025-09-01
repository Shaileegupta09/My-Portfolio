import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer
      className="relative text-gray-200 py-10 mt-24"
      style={{
        backgroundImage: "url('/assets/space.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black opacity-80"></div>

      <div className="relative max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <h3 className="text-2xl font-bold text-indigo-400">Shailee Gupta</h3>
          <p className="text-gray-400 mt-2">&copy; {new Date().getFullYear()} All rights reserved.</p>
        </div>

        <div className="flex space-x-6 text-2xl">
          <a
            href="https://github.com/shaileegupta2912"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-400 transition-colors duration-300"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/shaileegupta2912/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-400 transition-colors duration-300"
          >
            <FaLinkedin />
          </a>
          <a
            href="mailto:shaileegupta2912@gmail.com"
            className="hover:text-indigo-400 transition-colors duration-300"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
