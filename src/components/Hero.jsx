import { motion } from "framer-motion";
import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";

// ✅ Correct import for your image
import sanathImage from "../assets/sanathpatil.jpg";

const Hero = () => {
  return (
    <section className={`relative w-full h-screen mx-auto`}>
      {/* ===== Navbar ===== */}
      <nav className="fixed top-0 left-0 w-full bg-[#050816]/60 backdrop-blur-md z-50 flex justify-between items-center px-10 py-4 border-b border-[#1a1a2e]">
        <h1 className="text-white text-[22px] font-bold">
          Sanath<span className="text-[#915EFF]">.</span>
        </h1>

        <ul className="flex gap-8 text-[16px] font-medium text-white">
          <li>
            <a href="#about" className="hover:text-[#915EFF] transition-all">
              About
            </a>
          </li>
          <li>
            <a
              href="#experience"
              className="hover:text-[#915EFF] transition-all"
            >
              Experience
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-[#915EFF] transition-all">
              Projects
            </a>
          </li>
          <li>
            <a href="#skills" className="hover:text-[#915EFF] transition-all">
              Skills
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-[#915EFF] transition-all">
              Contact
            </a>
          </li>
          <li>
            <a
              href="https://drive.google.com/file/d/1l6bW4Dlqt3a6rGufJ3d94Mwo426lFfNw/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#915EFF] hover:text-white transition-all border border-[#915EFF] px-4 py-1 rounded-md hover:bg-[#915EFF]"
            >
              Resume
            </a>
          </li>
        </ul>
      </nav>

      {/* ===== Hero Section ===== */}
      <div
        className={`absolute inset-0 top-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-10`}
      >
        {/* Left Accent Line */}
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915EFF]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>

        {/* ===== Left Text Content + Image ===== */}
        <div className="flex flex-col sm:flex-row items-center gap-10">
          {/* Text Section */}
          <div>
            <h1 className={`${styles.heroHeadText} text-white`}>
              Hi, I'm <span className="text-[#915EFF]">Patil Sanath</span>
            </h1>
            <p className={`${styles.heroSubText} mt-2 text-white-100`}>
              Associate Software Developer <br className="sm:block hidden" />
              Passionate About Turning Ideas into Reliable Software Solutions
            </p>
          </div>

          {/* ===== Your Image Section ===== */}
          <div className="flex-shrink-0">
            <img
              src={sanathImage}
              alt="Sanath Patil"
              className="w-[220px] h-[220px] rounded-full object-cover shadow-lg border-2 border-[#915EFF]"
            />
          </div>
        </div>
      </div>

      {/* ===== 3D Canvas ===== */}
      <ComputersCanvas />

      {/* ===== Scroll Down Indicator ===== */}
      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
