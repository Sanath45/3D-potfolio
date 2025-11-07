import { motion } from "framer-motion";
import { styles } from "../styles";

const About = () => {
  return (
    <section
      id="about"
      className="relative w-full py-20 bg-gradient-to-b from-[#111122] to-[#0d0d1a] text-white"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`${styles.sectionHeadText} mb-10 text-center text-[#915EFF]`}
        >
          About Me
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Left - Summary */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[17px] leading-8 text-gray-300"
          >
            <p>
              I’m <span className="text-white font-semibold">Sanath Patil</span>,
              a passionate <span className="text-[#915EFF]">Software Developer</span> 
              and <span className="text-[#915EFF]">Python enthusiast</span> currently pursuing MCA.  
              I love designing and developing efficient, user-focused applications
              that bring ideas to life through clean and scalable code.
            </p>

            <p className="mt-5">
              I have hands-on experience in <b>Python, React.js, Flask, and SQL</b>, 
              with a strong interest in building modern web solutions and exploring
              <b> AI-powered applications</b>.  
              I’m constantly learning, experimenting, and improving — driven by a goal
              to grow as a full-stack software engineer.
            </p>
          </motion.div>

          {/* Right - Education */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-[#1e1e2f] border border-[#915EFF]/50 rounded-xl p-6 shadow-lg"
          >
            <h3 className="text-[22px] font-semibold text-[#915EFF] mb-4">
              Education
            </h3>

            <div className="space-y-6 text-left">
              <div>
                <h4 className="text-[18px] font-semibold text-white">
                  Master of Computer Applications (MCA)
                </h4>
                <p className="text-gray-400 text-[15px]">
                  Cambridge Institute of Technology, Bengaluru
                </p>
                <p className="text-gray-500 text-[14px] mt-1">2023 – 2025</p>
              </div>

              <div>
                <h4 className="text-[18px] font-semibold text-white">
                  Bachelor of Computer Applications (BCA)
                </h4>
                <p className="text-gray-400 text-[15px]">
                  C.L.E Degree College , Chikodi
                </p>
                <p className="text-gray-500 text-[14px] mt-1">2019 – 2022</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
