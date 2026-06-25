import {
  FaBriefcase,
  FaJava,
  FaDatabase,
  FaCode,
  FaReact,
} from "react-icons/fa";

function Experience() {
  return (
    <section
      id="experience"
      className="py-16 md:py-20 px-4 md:px-6"
    >
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">

          <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-2">
            Career Journey
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">
            Work
            <span className="text-cyan-400"> Experience</span>
          </h2>

          <div className="w-16 h-1 bg-cyan-400 mx-auto mt-4 rounded-full" />

        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Line */}
          <div className="absolute left-4 top-0 h-full w-[2px] bg-cyan-500/20" />

          <div className="relative pl-12">

            {/* Timeline Icon */}
            <div className="absolute left-0 top-5 w-8 h-8 rounded-full bg-cyan-400 flex items-center justify-center shadow-[0_0_12px_#22d3ee] z-10">
              <FaBriefcase className="text-black text-sm" />
            </div>

            {/* Card */}
            <div
              className="
                bg-white/5
                backdrop-blur-lg
                border border-white/10
                rounded-2xl
                p-5
                hover:border-cyan-400
                transition-all
                duration-300
              "
            >

              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-cyan-400">
                    Java Full Stack Developer Intern
                  </h3>

                  <p className="text-purple-400 text-sm mt-1">
                    Kiran Academy
                  </p>
                </div>

                <div
                  className="
                    inline-flex
                    items-center
                    justify-center
                    px-3 py-1.5
                    rounded-full
                    bg-cyan-500/10
                    border border-cyan-400/30
                    text-cyan-300
                    text-xs md:text-sm
                    whitespace-nowrap
                    self-start
                  "
                >
                  6 Months Internship
                </div>

              </div>

              {/* Description */}
              <p className="mt-4 text-gray-300 text-sm leading-6">
                Worked on enterprise-level full-stack applications
                using Java, Spring Boot, React and MySQL.
                Developed REST APIs, integrated databases,
                built responsive user interfaces and collaborated
                on real-world projects following industry best practices.
              </p>

              {/* Tech Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">

                <div className="bg-slate-900/50 rounded-xl p-3 border border-white/10">
                  <FaJava className="text-orange-400 text-2xl mb-2" />
                  <h4 className="font-semibold text-sm">
                    Core Java
                  </h4>
                  <p className="text-xs text-gray-400 mt-1">
                    OOP, Collections
                  </p>
                </div>

                <div className="bg-slate-900/50 rounded-xl p-3 border border-white/10">
                  <FaCode className="text-cyan-400 text-2xl mb-2" />
                  <h4 className="font-semibold text-sm">
                    Spring Boot
                  </h4>
                  <p className="text-xs text-gray-400 mt-1">
                    REST APIs
                  </p>
                </div>

                <div className="bg-slate-900/50 rounded-xl p-3 border border-white/10">
                  <FaReact className="text-cyan-400 text-2xl mb-2" />
                  <h4 className="font-semibold text-sm">
                    React
                  </h4>
                  <p className="text-xs text-gray-400 mt-1">
                    Responsive UI
                  </p>
                </div>

                <div className="bg-slate-900/50 rounded-xl p-3 border border-white/10">
                  <FaDatabase className="text-green-400 text-2xl mb-2" />
                  <h4 className="font-semibold text-sm">
                    MySQL
                  </h4>
                  <p className="text-xs text-gray-400 mt-1">
                    Database Design
                  </p>
                </div>

              </div>

              {/* Responsibilities */}
              <div className="mt-6">

                <h4 className="text-base font-semibold mb-3">
                  Key Responsibilities
                </h4>

                <ul className="space-y-2 text-sm text-gray-300">

                  <li>✅ Developed scalable backend applications using Spring Boot.</li>

                  <li>✅ Designed and tested RESTful APIs.</li>

                  <li>✅ Built responsive interfaces using React.js.</li>

                  <li>✅ Integrated MySQL databases with backend services.</li>

                  <li>✅ Debugged and optimized application performance.</li>

                  <li>✅ Participated in code reviews and Agile practices.</li>

                  <li>✅ Collaborated on full-stack projects from development to deployment.</li>

                </ul>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Experience;