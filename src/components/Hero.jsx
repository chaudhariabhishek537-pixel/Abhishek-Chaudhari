import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";
import { SiGmail } from "react-icons/si";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[250px] h-[250px] bg-cyan-500/10 blur-[80px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-[250px] h-[250px] bg-purple-500/10 blur-[80px] rounded-full" />

      <div className="max-w-6xl mx-auto w-full px-5 md:px-8 pt-20 relative z-10">

        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* LEFT */}
          <div>

            <p className="text-cyan-400 text-sm md:text-base mb-3">
              👋 Hi, I'm
            </p>

            <h1 className="font-bold leading-none">

              <span className="block text-white text-4xl md:text-5xl lg:text-6xl">
                Abhishek
              </span>

              <span className="block text-cyan-400 text-4xl md:text-5xl lg:text-6xl mt-2">
                Chaudhari
              </span>

            </h1>

            {/* Type Animation */}
            <div className="mt-5 text-lg md:text-xl lg:text-2xl font-semibold text-purple-400 min-h-[40px]">

              <TypeAnimation
                sequence={[
                  "Java Backend Developer",
                  2000,
                  "Spring Boot Developer",
                  2000,
                  "Microservices Developer",
                  2000,
                  "React Developer",
                  2000,
                ]}
                speed={50}
                repeat={Infinity}
              />

            </div>

            <p className="mt-5 text-gray-300 text-sm md:text-base leading-7 max-w-xl">
              Building scalable backend systems, secure APIs,
              microservices and AI-powered applications using
              Spring Boot, React, RabbitMQ, Docker and modern
              cloud technologies.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">

              <a
                href="#projects"
                className="
                  px-6 py-3
                  rounded-xl
                  border-2 border-cyan-400
                  text-cyan-400
                  hover:bg-cyan-400
                  hover:text-black
                  transition-all duration-300
                "
              >
                View Projects
              </a>

              <a
                href="/Abhishek_Chaudhari_Resume.pdf"
                download
                className="
                  px-6 py-3
                  rounded-xl
                  border-2 border-cyan-400
                  text-cyan-400
                  hover:bg-cyan-400
                  hover:text-black
                  transition-all duration-300
                "
              >
                Download Resume
              </a>

            </div>

            {/* Social Icons */}
            <div className="flex gap-4 mt-8">

              <a
                href="https://github.com/chaudhariabhishek537-pixel"
                target="_blank"
                rel="noreferrer"
                className="
                  w-11 h-11
                  rounded-full
                  bg-slate-900
                  border border-slate-700
                  flex items-center justify-center
                  hover:bg-emerald-500
                  hover:text-black
                  transition-all duration-300
                "
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/abhishek-chaudhari-039741354"
                target="_blank"
                rel="noreferrer"
                className="
                  w-11 h-11
                  rounded-full
                  bg-slate-900
                  border border-slate-700
                  flex items-center justify-center
                  hover:bg-cyan-500
                  hover:text-black
                  transition-all duration-300
                "
              >
                <FaLinkedinIn />
              </a>

              <a
                href="mailto:chaudhariabhishek537@gmail.com"
                className="
                  w-11 h-11
                  rounded-full
                  bg-slate-900
                  border border-slate-700
                  flex items-center justify-center
                  text-red-500
                  hover:bg-red-500
                  hover:text-white
                  transition-all duration-300
                "
              >
                <SiGmail />
              </a>

              <a
                href="https://wa.me/918999964541"
                target="_blank"
                rel="noreferrer"
                className="
                  w-11 h-11
                  rounded-full
                  bg-slate-900
                  border border-slate-700
                  flex items-center justify-center
                  text-green-500
                  hover:bg-green-500
                  hover:text-white
                  transition-all duration-300
                "
              >
                <FaWhatsapp />
              </a>

            </div>

          </div>

          {/* RIGHT */}
          <div className="flex justify-center lg:justify-end">

            <img
              src="/Abhishek.webp"
              alt="Abhishek"
              loading="eager"
              className="relative z-10 w-[280px] md:w-[420px] lg:w-[550px] object-contain drop-shadow-[0_0_40px_rgba(34,211,238,0.7)]"
            />

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;