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
      {/* Glow Effects */}
      <div className="absolute top-0 left-0 w-[250px] h-[250px] bg-cyan-500/10 blur-[60px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-[250px] h-[250px] bg-purple-500/10 blur-[60px] rounded-full" />

      <div className="max-w-6xl mx-auto w-full px-5 md:px-8 pt-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* LEFT SECTION */}
          <div>
            <p className="text-cyan-400 text-base md:text-lg mb-4">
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

            <div className="mt-5 text-purple-400 text-xl md:text-2xl font-semibold min-h-[50px]">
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

            <p className="mt-5 text-gray-300 text-base max-w-xl leading-8">
              Building scalable backend systems, secure APIs,
              microservices and AI-powered applications using
              Spring Boot, React, RabbitMQ, Docker and modern
              cloud technologies.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="#projects"
                className="border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black px-6 py-3 rounded-xl transition-all duration-300"
              >
                View Projects
              </a>

              <a
                href="/Abhishek_Chaudhari_Resume.pdf"
                download
                className="border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black px-6 py-3 rounded-xl transition-all duration-300"
              >
                Download Resume
              </a>
            </div>

            {/* SOCIAL ICONS */}
            <div className="flex gap-4 mt-8">

              <a
                href="https://github.com/chaudhariabhishek537-pixel"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-xl hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/abhishek-chaudhari-039741354"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-xl hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="mailto:chaudhariabhishek537@gmail.com"
                className="w-12 h-12 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-xl text-red-500 hover:border-red-500 transition-all duration-300"
              >
                <SiGmail />
              </a>

              <a
                href="https://wa.me/918999964541"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-xl text-green-500 hover:border-green-500 transition-all duration-300"
              >
                <FaWhatsapp />
              </a>

            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="relative flex justify-center items-center mt-10 lg:mt-0">

            <img
              src="/Abhishek.webp"
              alt="Abhishek"
              className="hero-image"
              loading="eager"
            />

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;