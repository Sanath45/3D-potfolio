import { motion } from "framer-motion";
import { styles } from "../styles";
import {
  FaPython, FaPhp, FaJava, FaCuttlefish, FaJsSquare, FaDatabase,
  FaHtml5, FaCss3Alt, FaReact, FaGitAlt, FaDocker, FaAws, FaChartBar,
  FaBrain, FaRobot, FaNetworkWired, FaBug, FaUsers, FaClock, FaLightbulb,
} from "react-icons/fa";
import {
  SiCplusplus, SiFlask, SiFastapi, SiStreamlit, SiLangchain, SiHuggingface,
  SiScikitlearn, SiMysql, SiMongodb, SiPandas, SiNumpy,
} from "react-icons/si";
import { GiArtificialIntelligence } from "react-icons/gi";
import { BiBarChartAlt2 } from "react-icons/bi";


const technicalSkills = [
  {
    category: "Programming Languages",
    items: [
      { icon: <FaPython />, name: "Python" },
      { icon: <FaPhp />, name: "PHP" },
      { icon: <FaJava />, name: "Java" },
      { icon: <FaCuttlefish />, name: "C" },
      { icon: <SiCplusplus />, name: "C++" },
      { icon: <FaJsSquare />, name: "JavaScript" },
      { icon: <FaDatabase />, name: "SQL" },
      { icon: <FaHtml5 />, name: "HTML" },
      { icon: <FaCss3Alt />, name: "CSS" },
    ],
  },
  {
    category: "Core Concepts",
    items: [
      { icon: <FaBrain />, name: "OOP" },
      { icon: <FaDatabase />, name: "DBMS" },
      { icon: <FaNetworkWired />, name: "Computer Networks" },
      { icon: <FaBug />, name: "Operating Systems" },
      { icon: <GiArtificialIntelligence />, name: "Artificial Intelligence" },
      { icon: <FaRobot />, name: "Machine Learning (Basics)" },
      { icon: <FaRobot />, name: "NLP" },
      { icon: <SiLangchain />, name: "RAG" },
      { icon: <FaLightbulb />, name: "DSA" },
    ],
  },
  {
    category: "Frameworks & Tools",
    items: [
      { icon: <SiFlask />, name: "Flask" },
      { icon: <SiFastapi />, name: "FastAPI" },
      { icon: <FaReact />, name: "React" },
      { icon: <SiStreamlit />, name: "Streamlit" },
      { icon: <SiLangchain />, name: "LangChain" },
      { icon: <SiHuggingface />, name: "Hugging Face" },
      { icon: <SiScikitlearn />, name: "Scikit-learn" },
      { icon: <FaGitAlt />, name: "Git / GitHub" },
      { icon: <FaDocker />, name: "Docker" },
      { icon: <FaAws />, name: "AWS (Basics)" },
    ],
  },
  {
    category: "Databases",
    items: [
      { icon: <SiMysql />, name: "MySQL" },
      { icon: <SiMongodb />, name: "MongoDB" },
      { icon: <FaDatabase />, name: "FAISS (Vector DB)" },
    ],
  },
  {
    category: "Data Analysis & Visualization",
    items: [
      { icon: <SiPandas />, name: "Pandas" },
      { icon: <SiNumpy />, name: "NumPy" },
      { icon: <FaChartBar />, name: "Matplotlib" },
      { icon: <BiBarChartAlt2 />, name: "Power BI (Basics)" },
    ],
  },
  {
    category: "Development Practices",
    items: [
      { icon: <FaNetworkWired />, name: "API Integration" },
      { icon: <FaReact />, name: "Full Stack Development" },
      { icon: <FaGitAlt />, name: "Version Control" },
      { icon: <FaLightbulb />, name: "Agile Methodology" },
      { icon: <FaBug />, name: "Debugging" },
      { icon: <FaBrain />, name: "Problem Solving" },
    ],
  },
];

const softSkills = [
  { icon: <FaBrain />, name: "Analytical Thinking" },
  { icon: <FaLightbulb />, name: "Problem Solving" },
  { icon: <FaUsers />, name: "Team Collaboration" },
  { icon: <FaClock />, name: "Time Management" },
  { icon: <FaGitAlt />, name: "Adaptability" },
  { icon: <FaBug />, name: "Attention to Detail" },
  { icon: <FaLightbulb />, name: "Continuous Learning" },
  { icon: <FaReact />, name: "Creativity" },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative w-full py-20 bg-gradient-to-b from-[#111122] to-[#0d0d1a] text-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`${styles.sectionHeadText} mb-8 text-[#915EFF]`}
        >
          Technical & Soft Skills
        </motion.h2>

        {/* TECHNICAL SKILLS */}
        <div className="space-y-12">
          {technicalSkills.map((section, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="text-left"
            >
              <h3 className="text-2xl font-semibold text-[#915EFF] mb-6">
                {section.category}
              </h3>
              <div className="flex flex-wrap justify-center gap-8 text-[#a3a3c2] text-4xl">
                {section.items.map((skill, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center gap-2 hover:scale-110 transition-transform"
                  >
                    {skill.icon}
                    <p className="text-sm text-gray-300">{skill.name}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* SOFT SKILLS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-16"
        >
          <h3 className="text-2xl font-semibold text-[#915EFF] mb-6">
            Soft Skills
          </h3>
          <div className="flex flex-wrap justify-center gap-8 text-[#a3a3c2] text-4xl">
            {softSkills.map((skill, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-2 hover:scale-110 transition-transform"
              >
                {skill.icon}
                <p className="text-sm text-gray-300">{skill.name}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

