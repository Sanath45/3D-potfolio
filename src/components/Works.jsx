import { motion } from "framer-motion";
import { styles } from "../styles";
import { FaGithub } from "react-icons/fa"; // ✅ GitHub Icon

// Import project images
import ragImg from "../assets/rag.png";
import ecommerceImg from "../assets/123.png";
import panchayatiImg from "../assets/panchayth1.png";

const projects = [
  {
    title: "Retrieval-Augmented Generation (RAG) using LLMs",
    tech: "Python, LangChain, Hugging Face, FAISS, Streamlit",
    description:
      "Developed an AI-powered Q&A chatbot using Retrieval-Augmented Generation (RAG). Retrieves relevant documents and generates context-aware answers through Hugging Face LLMs with a Streamlit UI.",
    image: ragImg,
    link: "https://github.com/Sanath45/RAG-using-LLM-for-Study-AI",
  },
  {
    title: "E-commerce Recommendation System",
    tech: "Python, Flask, Pandas, Scikit-learn",
    description:
      "Built a recommendation engine that suggests products based on user preferences using collaborative and content-based filtering, deployed via Flask.",
    image: ecommerceImg,
    link: "https://github.com/Sanath45/e-commerce-recommedation-system",
  },
  {
    title: "Digital Panchayati Management System",
    tech: "PHP, HTML, CSS, JavaScript, SQL",
    description:
      "Designed a full-stack web app to digitalize rural administration processes like citizen registration, record management, and grievance tracking.",
    image: panchayatiImg,
    link: "https://github.com/Sanath45/Digital-Panchayati-Management-System-",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative w-full py-20 bg-gradient-to-b from-[#0d0d1a] via-[#1a1a2e] to-[#111122] text-white"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`${styles.sectionHeadText} mb-10 text-[#915EFF]`}
        >
          Projects
        </motion.h2>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-[#1e1e2f] border border-[#915EFF]/40 rounded-xl overflow-hidden shadow-lg hover:shadow-[#915EFF]/30 transition-all duration-300 relative"
            >
              {/* Project Image with Overlay */}
              <div className="relative group">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:opacity-85 transition-all duration-300"
                />

                {/* GitHub Icon (top-right corner) */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-3 right-3 bg-[#1e1e2f]/80 p-2 rounded-full text-white hover:text-[#915EFF] hover:bg-[#2b2b44] transition-all duration-300"
                  title="View on GitHub"
                >
                  <FaGithub size={22} />
                </a>

                {/* Hover Overlay with 'View Project' */}
                <div className="absolute inset-0 flex justify-center items-center opacity-0 group-hover:opacity-100 bg-[#00000090] transition-all duration-300">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#915EFF] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#7b47e0] transition-all duration-300"
                  >
                    View Project
                  </a>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6 text-left">
                <h3 className="text-[20px] font-semibold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-[#915EFF] text-[14px] mb-3">{project.tech}</p>
                <p className="text-gray-300 text-[15px] leading-7">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
