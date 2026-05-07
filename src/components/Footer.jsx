import React from "react";

import { FaGithub, FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="py-10 bg-gray-600">
      <div className="container mx-auto px-6 text-center">
        {/* Follow Me */}
        <div className=" mb-2">
          

          <div className="flex items-center justify-center gap-4">
            {/* Github */}
            <a
              href="https://github.com/Deepeshjain86"
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full flex items-center justify-center bg-gray-300 text-purple-600 hover:bg-purple-950 hover:text-white transition duration-300"
            >
              <FaGithub size={22} />
            </a>

            {/* Linkedin */}
            <a
              href="https://www.linkedin.com/in/deepesh-jain-1b5177252"
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full flex items-center justify-center bg-gray-300 text-purple-600 hover:bg-purple-950 hover:text-white transition duration-300"
            >
              <FaLinkedin size={22} />
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full flex items-center justify-center bg-gray-300 text-purple-600 hover:bg-purple-950 hover:text-white transition duration-300"
            >
              <FaInstagram size={22} />
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full flex items-center justify-center bg-gray-300 text-purple-600 hover:bg-purple-950 hover:text-white transition duration-300"
            >
              <FaFacebook size={22} />
            </a>
          </div>
        </div>

        {/* Footer Text */}
        <p className="text-black mt-6">
          © 2026 Deepesh Jain | Full Stack Developer 🚀
        </p>
      </div>
    </footer>
  );
};

export default Footer;
