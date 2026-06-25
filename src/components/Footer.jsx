import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20 backdrop-blur-md">

      <div className="max-w-5xl mx-auto px-4 md:px-6 py-8">

        {/* Main Footer */}
        <div className="flex flex-col items-center text-center">

          <h3 className="text-xl md:text-2xl font-bold text-cyan-400">
            Abhishek Chaudhari
          </h3>

          <p className="text-gray-400 text-sm mt-2">
            Java Full Stack Developer
          </p>

          <p className="text-gray-500 text-sm mt-3 max-w-md leading-6">
            Passionate about building scalable backend systems,
            modern web applications and cloud-ready solutions.
          </p>

          {/* Social Icons */}
          <div className="flex gap-3 mt-5">

            <a
              href="https://github.com/chaudhariabhishek537-pixel"
              target="_blank"
              rel="noreferrer"
              className="
                w-10 h-10
                rounded-full
                bg-slate-900
                border border-white/10
                flex items-center justify-center
                hover:border-cyan-400
                hover:text-cyan-400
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
                w-10 h-10
                rounded-full
                bg-slate-900
                border border-white/10
                flex items-center justify-center
                hover:border-cyan-400
                hover:text-cyan-400
                transition-all duration-300
              "
            >
              <FaLinkedinIn />
            </a>

            <a
              href="mailto:chaudhariabhishek537@gmail.com"
              className="
                w-10 h-10
                rounded-full
                bg-slate-900
                border border-white/10
                flex items-center justify-center
                hover:border-red-500
                hover:text-red-500
                transition-all duration-300
              "
            >
              <FaEnvelope />
            </a>

          </div>

        </div>

        {/* Bottom */}
        <div className="mt-6 pt-5 border-t border-white/10 text-center">

          <p className="text-gray-400 text-sm">
            © 2026 Abhishek Chaudhari. All Rights Reserved.
          </p>

          <p className="text-xs text-gray-500 mt-2">
            Built with React.js • Tailwind CSS • Spring Boot
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;