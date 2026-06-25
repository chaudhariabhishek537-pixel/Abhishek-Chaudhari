function About() {
  return (
    <section
      id="about"
      className="py-16 md:py-20 px-4 md:px-6"
    >
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">

          <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-2">
            Get To Know Me
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">
            About
            <span className="text-cyan-400"> Me</span>
          </h2>

          <div className="w-16 h-1 bg-cyan-400 mx-auto mt-4 rounded-full" />

        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-5 items-center">

          {/* Left Side */}
          <div
            className="
              bg-white/5
              backdrop-blur-lg
              border border-white/10
              rounded-2xl
              p-5
            "
          >

            <h3 className="text-xl font-bold mb-4 text-cyan-400">
              Java Full Stack Developer
            </h3>

            <p className="text-gray-300 text-sm leading-7 mb-4">
              I'm a passionate Java Full Stack Developer focused on
              building scalable backend systems, secure REST APIs
              and modern web applications.
            </p>

            <p className="text-gray-300 text-sm leading-7">
              I work with Spring Boot, React, RabbitMQ,
              Docker, MySQL, MongoDB and cloud technologies
              to create efficient and high-performance applications.
            </p>

          </div>

          {/* Right Side */}
          <div className="grid grid-cols-2 gap-3">

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-4 text-center hover:border-cyan-400 transition">
              <h3 className="text-2xl md:text-3xl font-bold text-cyan-400">
                10+
              </h3>
              <p className="text-gray-400 text-sm mt-2">
                Projects
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-4 text-center hover:border-purple-400 transition">
              <h3 className="text-2xl md:text-3xl font-bold text-purple-400">
                1+
              </h3>
              <p className="text-gray-400 text-sm mt-2">
                Years Learning
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-4 text-center hover:border-green-400 transition">
              <h3 className="text-2xl md:text-3xl font-bold text-green-400">
                15+
              </h3>
              <p className="text-gray-400 text-sm mt-2">
                Technologies
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-4 text-center hover:border-yellow-400 transition">
              <h3 className="text-2xl md:text-3xl font-bold text-yellow-400">
                100%
              </h3>
              <p className="text-gray-400 text-sm mt-2">
                Passionate
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;