import { motion } from "framer-motion";
import { FaBars } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";
import { useState } from "react";

const Navbar = () => {
  const [show, setShow] = useState(false);

  const handleScroll = (sectionId) => {
    setShow(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav className="fixed w-full z-50 bg-purplr-700 backdrop-blur-sm py-8 px-9 shadow-lg">
      <div className="container flex items-center justify-between">
        <div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleScroll("home");
            }}
            className="text-black text-3xl font-bold"
          >
            Deepesh
            <span className="text-purple-600"> Jain</span>
          </a>
        </div>

        <div className="hidden md:flex space-x-10">
          <button
            onClick={() => handleScroll("home")}
            className="relative text-black transition duration-300 hover:text-purple-600 group"
          >
            <span>About</span>
          </button>

          <button
            onClick={() => handleScroll("skills")}
            className="relative text-black transition duration-300 hover:text-purple-600 group"
          >
            <span>Skills</span>
          </button>
          <button
            onClick={() => handleScroll("projects")}
            className="relative text-black transition duration-300 hover:text-purple-600 group"
          >
            <span>Projects</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          {show ? (
            <FaXmark
              onClick={() => setShow(false)}
              className="text-2xl cursor-pointer text-white"
            />
          ) : (
            <FaBars
              onClick={() => setShow(true)}
              className="text-2xl cursor-pointer text-white"
            />
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-sm py-4 px-9 flex flex-col space-y-4"
        >
          <button
            onClick={() => handleScroll("home")}
            className="text-white/80 hover:text-purple transition text-left"
          >
            Home
          </button>

          <button
            onClick={() => handleScroll("skills")}
            className="text-white/80 hover:text-purple transition text-left"
          >
            Skills
          </button>
          <button
            onClick={() => handleScroll("projects")}
            className="text-white/80 hover:text-purple transition text-left"
          >
            Projects
          </button>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
