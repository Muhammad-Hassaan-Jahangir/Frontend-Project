import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="text-center p-6 py-20 lg:px-32 w-full overflow-hidden bg-blue-900" id="Contact">
      {/* Logo */}
      {/* Footer Links */}
      <ul className="flex flex-col md:flex-row justify-center gap-6 md:gap-12 mb-10 text-white">
        <li>
          <a href="#home" className="hover:text-indigo-600 transition-colors duration-300">Home</a>
        </li>
        <li>
          <a href="#About" className="hover:text-indigo-600 transition-colors duration-300">About</a>
        </li>
        <li>
          <a href="#Projects" className="hover:text-indigo-600 transition-colors duration-300">Projects</a>
        </li>
        <li>
          <a href="#Testimonials" className="hover:text-indigo-600 transition-colors duration-300">Testimonials</a>
        </li>
      </ul>

      {/* Social Icons */}
      <div className="flex justify-center gap-8 mb-10 text-white">
        <a href="#" className="hover:text-indigo-600 transition-colors duration-300">
          {/* Example: Facebook Icon */}
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M22 12.07C22 6.48 17.52 2 12 2S2 6.48 2 12.07c0 5.03 3.66 9.2 8.44 9.93v-7.03H7.9v-2.9h2.54V9.79c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.9h-2.34v7.03C18.34 21.27 22 17.1 22 12.07z"/>
          </svg>
        </a>
        <a href="#" className="hover:text-indigo-600 transition-colors duration-300">
          {/* Example: Twitter Icon */}
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M22.46 6c-.77.35-1.6.59-2.46.69a4.28 4.28 0 0 0 1.88-2.36 8.52 8.52 0 0 1-2.7 1.03 4.25 4.25 0 0 0-7.26 3.88A12.07 12.07 0 0 1 3.15 4.6a4.25 4.25 0 0 0 1.31 5.68 4.2 4.2 0 0 1-1.92-.53v.05a4.25 4.25 0 0 0 3.4 4.16 4.3 4.3 0 0 1-1.91.07 4.26 4.26 0 0 0 3.98 2.96A8.52 8.52 0 0 1 2 19.54a12.06 12.06 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2l-.01-.56A8.72 8.72 0 0 0 22.46 6z"/>
          </svg>
        </a>
      </div>

      {/* Copyright */}
      <p className="text-white text-sm">
        &copy; {new Date().getFullYear()} Your Company. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
