import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const projects = [
  {
    title: "AI First CRM",
    desc: "AI-powered CRM system developed using React.js, FastAPI, and PostgreSQL to manage customer interactions, generate AI summaries, and track communication efficiently.",
    tech: ["React", "FastAPI", "PostgreSQL"],
    github: "#",
    live: "#",
  },
  {
    title: "Payment Request Management",
    desc: "Built a .NET 6 Web API application to manage vendor payment requests, approval workflows, request tracking, and status management using SQL Server.",
    tech: [".NET 6", "SQL Server", "Swagger"],
    github: "#",
    live: "#",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6 pt-20">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold">
            My <span className="text-purple-500">Projects</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Some of my recent work and development projects
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2  gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-400 rounded-2xl p-8 shadow-lg hover:shadow-purple-500/20 hover:-translate-y-2 transition duration-300 border border-transparent hover:border-purple-500"
            >
              {/* Title */}
              <h3 className="text-2xl font-bold mb-4 text-white">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-purple-100 mb-6 leading-relaxed">
                {project.desc}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-3 mb-6">
                {project.tech.map((item, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-[#334155] rounded-full text-sm text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex items-center gap-4">
                <a
                  href={project.github}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 transition duration-300"
                >
                  <FaGithub />
                  Code
                </a>

                
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
