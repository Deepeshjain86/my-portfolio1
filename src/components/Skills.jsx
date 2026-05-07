import { motion } from "framer-motion";
import { FaReact, FaServer, FaDatabase } from "react-icons/fa";

const skills = [
  {
    icon: <FaReact />,
    title: "Frontend Development",
    desc: "Building responsive and interactive user interfaces with modern frameworks.",
    tags: ["React", "HTML", "CSS", "JavaScript"],
  },
  {
    icon: <FaServer />,
    title: "Backend Development",
    desc: "Creating robust server-side applications and RESTful APIs.",
    tags: ["Node.js", "Express", "Django"],
  },
  {
    icon: <FaDatabase />,
    title: "Database Management",
    desc: "Designing and optimizing databases for performance and scalability.",
    tags: ["MySQL", "PostgreSQL", "MongoDB"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20" >
      <div className="container mx-auto px-6 pt-20">
        <h2 className="text-4xl font-bold text-center mb-4" text-gray-600>
          My<span className="text-purple-600">Skills</span>
        </h2>

        <p className="text-gray-800 text-center mb-16">
          Technologies I work with to bring ideas to life
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-400 p-8 rounded-2xl shadow-lg"
            >
              <div className="text-purple-600 text-6xl mb-6">{skill.icon}</div>

              <h3 className="text-2xl  font-bold mb-6 text-white">
                {skill.title}
              </h3>

              <p className="text-gray-100 text-lg mb-6">{skill.desc}</p>

              <div className="flex flex-wrap gap-3">
                {skill.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-purple-600 px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
