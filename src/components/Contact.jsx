import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="py-32 px-8">
      <div className="max-w-5xl mx-auto">

        <h2 className="text-5xl font-bold mb-12">
          Contact Me
        </h2>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

          <div className="flex flex-col gap-6 text-lg">

            <div className="flex items-center gap-4">
              <FaEnvelope />
              <span>
                chaudhariabhishek537@gmail.com
              </span>
            </div>

            <div className="flex items-center gap-4">
              <FaLinkedin />
              <span>
                LinkedIn Profile
              </span>
            </div>

            <div className="flex items-center gap-4">
              <FaGithub />
              <span>
                GitHub Profile
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;