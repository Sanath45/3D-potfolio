import { motion } from "framer-motion";
import { styles } from "../styles";
import { FaCertificate, FaExternalLinkAlt } from "react-icons/fa";

const certificates = [
  {
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    link: "https://www.credly.com/go/fzatQg1K", // 🔗 Replace with actual link
  },
  {
    title: "IBM Data Analysis with Python",
    issuer: "IBM Skills Network",
    link: "https://coursera.org/share/03d48fd7f32bcf2efa59f082c344c313", // 🔗 Replace with actual link
  },
  {
    title: "Foundations: Data, Data, Everywhare- Google",
    issuer: "Google",
    link: "https://coursera.org/share/165dd3be2e9aef4f09d26c40457f7286", // 🔗 Replace with actual link
  },
  {
    title: "The Joy of Computing Using Python",
    issuer: "NPTEL ONLINE CERTIFICATION",
    link: "https://drive.google.com/file/d/1EVd60LY4Rn9ln5cKrcFsz2acTjh06mpG/view?usp=drivesdk", // 🔗 Replace with actual link
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative w-full py-20 bg-gradient-to-b from-[#0d0d1a] via-[#1a1a2e] to-[#111122] text-white"
    >
      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`${styles.sectionHeadText} mb-10 text-[#915EFF]`}
        >
          Experience
        </motion.h2>

        {/* Internship Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-[#1e1e2f] border border-[#915EFF]/50 rounded-xl p-8 text-left shadow-lg hover:shadow-[#915EFF]/20 hover:translate-y-[-4px] transition-all duration-300"
        >
          <h3 className="text-[22px] font-semibold text-white">
            Programming Intern
          </h3>
          <p className="text-gray-400 text-[15px] mb-3">
            10Seconds, Bangalore • Jan 2024 – Apr 2024
          </p>

          <p className="text-gray-300 text-[16px] leading-8">
            During my internship at <b>10Seconds</b>,
             I gained practical experience in backend development using <b>Python</b>, <b>C++</b>, and <b>SQL</b>. I worked on building APIs, optimizing databases, and debugging system components to improve performance and reliability. Collaborating in an <b>Agile</b> environment strengthened my teamwork, problem-solving, and coding efficiency. This experience enhanced my technical foundation and adaptability — preparing me to take on new challenges as a motivated and results-driven developer.
          </p>

          <motion.a
            href="https://drive.google.com/file/d/1kVqhtIl5U6GAJQA1dyrVakibsLdCq8Bc/view?usp=drivesdk"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 mt-5 text-[#915EFF] font-semibold text-[15px] border border-[#915EFF]/50 px-4 py-2 rounded-lg hover:bg-[#915EFF]/10 transition-all"
          >
            <FaCertificate className="text-[#915EFF]" />
            View Internship Certificate
            <FaExternalLinkAlt className="text-xs" />
          </motion.a>
        </motion.div>

        {/* Certificates Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16"
        >
          <h3 className="text-[22px] font-semibold text-[#915EFF] mb-8 flex items-center justify-center gap-2">
            <FaCertificate className="text-[#915EFF]" /> Certificates
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-8">
            {certificates.map((cert, index) => (
              <motion.a
                key={index}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, rotate: 1 }}
                whileTap={{ scale: 0.98 }}
                className="relative bg-[#1e1e2f] border border-[#915EFF]/40 rounded-xl p-6 text-left shadow-md hover:border-[#915EFF]/60 hover:bg-[#915EFF]/10 transition-all duration-300 group overflow-hidden"
              >
                {/* Gradient Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#915EFF]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-[17px] font-semibold text-white group-hover:text-[#915EFF] transition-colors">
                    {cert.title}
                  </h4>
                  <FaExternalLinkAlt className="text-gray-400 text-[13px]" />
                </div>
                <p className="text-gray-400 text-[14px]">{cert.issuer}</p>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
