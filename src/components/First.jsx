import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";

const First = () => {
  const handleContactClick = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleViewWorkClick = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="home"
      className="min-h-screen flex items-center pt-40 pb-16 "
    >
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        <div className="md:w-full mb-10 md:mb-10">
          <h4 className="text-2xl md:text-6xl font-bold mb-4 text-gray-500">
            Hi, I'm <span className="text-purple-600">Deepesh Jain</span>
          </h4>
          <div className="flex flex-wrap items-center gap-10 mb-8">
            {/* Location */}
            <div className="flex items-center gap-3">
              <div className="text-purple-600 text-xl">
                <FaMapMarkerAlt />
              </div>

              <p className="text-gray-500 text-sm">Bhopal, India</p>
            </div>

            {/* Email */}
            <div className="flex items-center gap-3">
              <div className="text-purple-600 text-xl">
                <FaEnvelope />
              </div>

              <p className="text-gray-500 text-sm">jaind2208@gmail.com</p>
            </div>

            {/* Mobile */}
            <div className="flex items-center gap-3">
              <div className="text-purple-600 text-xl">
                <FaPhone />
              </div>

              <p className="text-gray-500 text-sm">+91-8640083505</p>
            </div>
          </div>

          <motion.p className="text-lg text-gray-500 mb-8">
            A passionate developer skilled in React and AI/ML enthusiast from
            Bhopal, Madhya Pradesh. I recently completed my B.Tech in Computer
            Science Engineering with specialization in Artificial Intelligence &
            Machine Learning. I enjoy building modern, responsive, and
            user-friendly web applications using technologies like React.js,
            Tailwind CSS, HTML, JavaScripts, FastAPI, SQL Server, and
            PostgreSQL, Python. I love creating clean UI designs, REST APIs, and
            real-world projects that solve practical problems. Currently, I’m
            focusing on improving my full stack development and backend skills
            while exploring AI-powered applications. My goal is to become a
            skilled Software Engineer and contribute to innovative technology
            solutions.
          </motion.p>
          <div className="md:w-full rounded-2xl overflow-hidden mb-10">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: false, amount: 0.2 }}
              className="w-full bg-gray-100 rounded-2xl shadow-2xl p-8 border border-gray-700 hover:border-purple-500/50 transition-all duration-300"
            >
              <h2 className="text-3xl text-purple-600 font-bold mb-6">
                Education
              </h2>

              <div className="space-y-6">
                {/* Graduation */}
                <div className="bg-gray-600 p-5 rounded-xl border border-purple-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-semibold text-white">
                      Graduation
                    </h3>

                    <span className="text-purple-400 font-medium">
                      2021 - 2025
                    </span>
                  </div>

                  <p className="text-gray-300 leading-relaxed">
                    Bachelor of Technology (B.Tech) in Computer Science
                    Engineering with specialization in Artificial Intelligence &
                    Machine Learning from JNCT College, Bhopal.
                  </p>

                  <p className="text-purple-400 mt-2">CGPA: 7.93</p>
                </div>

                {/* 12th */}
                <div className="bg-gray-600 p-5 rounded-xl border border-purple-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-semibold text-white">
                      Higher Secondary (12th)
                    </h3>

                    <span className="text-purple-400 font-medium">
                      2020 - 2021
                    </span>
                  </div>

                  <p className="text-gray-300 leading-relaxed">
                    Completed 12th standard with Science stream.
                  </p>

                  <p className="text-purple-400 mt-2">Percentage: 84%</p>
                </div>

                {/* 10th */}
                <div className="bg-gray-600 p-5 rounded-xl border border-purple-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-semibold text-white">
                      Secondary (10th)
                    </h3>

                    <span className="text-purple-400 font-medium">
                      2018 - 2019
                    </span>
                  </div>

                  <p className="text-gray-300 leading-relaxed">
                    Completed 10th standard from Madhya Pradesh Board.
                  </p>

                  <p className="text-purple-400 mt-2">Percentage: 82%</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default First;
