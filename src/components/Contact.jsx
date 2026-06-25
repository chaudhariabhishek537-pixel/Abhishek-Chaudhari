import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaWhatsapp,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="py-16 md:py-20 px-4 md:px-6"
    >
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">

          <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-2">
            Get In Touch
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">
            Contact
            <span className="text-cyan-400"> Me</span>
          </h2>

          <div className="w-16 h-1 bg-cyan-400 mx-auto mt-4 rounded-full" />

          <p className="text-gray-400 mt-4 text-sm md:text-base max-w-xl mx-auto">
            Open to internships, freelance work and full-time
            opportunities. Let's build something amazing together.
          </p>

        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-5">

          {/* Left Card */}
          <div
            className="
              bg-white/5
              backdrop-blur-lg
              border border-white/10
              rounded-2xl
              p-5
            "
          >

            <h3 className="text-xl font-semibold text-cyan-400 mb-5">
              Contact Information
            </h3>

            <div className="space-y-3">

              <a
                href="mailto:chaudhariabhishek537@gmail.com"
                className="flex items-center gap-4 p-3 rounded-xl bg-slate-900/50 border border-white/10 hover:border-red-500 transition"
              >
                <FaEnvelope className="text-red-500 text-xl" />

                <div>
                  <p className="text-xs text-gray-400">
                    Email
                  </p>

                  <p className="text-sm">
                    chaudhariabhishek537@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/abhishek-chaudhari-039741354"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-3 rounded-xl bg-slate-900/50 border border-white/10 hover:border-cyan-400 transition"
              >
                <FaLinkedinIn className="text-cyan-400 text-xl" />

                <div>
                  <p className="text-xs text-gray-400">
                    LinkedIn
                  </p>

                  <p className="text-sm">
                    Connect With Me
                  </p>
                </div>
              </a>

              <a
                href="https://github.com/chaudhariabhishek537-pixel"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-3 rounded-xl bg-slate-900/50 border border-white/10 hover:border-purple-400 transition"
              >
                <FaGithub className="text-purple-400 text-xl" />

                <div>
                  <p className="text-xs text-gray-400">
                    GitHub
                  </p>

                  <p className="text-sm">
                    View My Projects
                  </p>
                </div>
              </a>

              <a
                href="https://wa.me/918999964541"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-3 rounded-xl bg-slate-900/50 border border-white/10 hover:border-green-400 transition"
              >
                <FaWhatsapp className="text-green-400 text-xl" />

                <div>
                  <p className="text-xs text-gray-400">
                    WhatsApp
                  </p>

                  <p className="text-sm">
                    Chat Directly
                  </p>
                </div>
              </a>

            </div>

          </div>

          {/* Right Card */}
          <div
            className="
              bg-white/5
              backdrop-blur-lg
              border border-white/10
              rounded-2xl
              p-5
              flex flex-col justify-center
            "
          >

            <h3 className="text-xl font-semibold text-cyan-400 mb-4">
              Let's Work Together
            </h3>

            <p className="text-gray-300 text-sm leading-7">
              Passionate Java Full Stack Developer with
              experience in Spring Boot, React, MySQL,
              RabbitMQ, Docker and Microservices.
              I enjoy building scalable applications
              and solving real-world problems through code.
            </p>

            <a
              href="mailto:chaudhariabhishek537@gmail.com"
              className="
                inline-flex
                items-center
                justify-center
                mt-6
                w-fit
                bg-cyan-400
                text-black
                font-semibold
                px-5
                py-2.5
                rounded-lg
                hover:bg-cyan-300
                shadow-[0_0_15px_#22d3ee]
                transition-all
                duration-300
              "
            >
              Send Message
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;