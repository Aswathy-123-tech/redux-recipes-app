import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-green-950 text-white py-6 pt-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        
        {/* Left side */}
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <h2 className="text-xl font-bold">🍲 Recipe Finder</h2>
          <p className="text-sm text-gray-400">
            Discover tasty recipes for you & your family.
          </p>
        </div>

        {/* Social Media */}
        <div className="flex space-x-4">
          <a href="#" className="hover:text-yellow-400">
            <FaFacebook size={20} />
          </a>
          <a href="#" className="hover:text-yellow-400">
            <FaInstagram size={20} />
          </a>
          <a href="#" className="hover:text-yellow-400">
            <FaTwitter size={20} />
          </a>
          <a href="#" className="hover:text-yellow-400">
            <FaLinkedin size={20} />
          </a>
        </div>
      </div>

      <div className="text-center text-gray-500 text-sm mt-4">
        © {new Date().getFullYear()} Recipe Finder. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
