import {
  FaGithub,
  FaExternalLinkAlt,
  FaLaptopCode,
} from "react-icons/fa";

const projects = [
  {
    title: "Fitness Activity Tracker",
    description:
      "Microservices-based fitness platform with activity tracking, authentication, AI workout suggestions, API Gateway, Eureka Discovery Server, RabbitMQ messaging and Keycloak security.",

    tech: [
      "Spring Boot",
      "React",
      "RabbitMQ",
      "MySQL",
      "MongoDB",
      "Keycloak",
      "Gemini AI",
    ],

    github:
      "https://github.com/chaudhariabhishek537-pixel",

    demo: "#",
  },

  {
    title: "Shopping Website",
    description:
      "Full-stack e-commerce application featuring secure authentication, product management, shopping cart, order processing and responsive UI.",

    tech: [
      "Spring Boot",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
    ],

    github:
      "https://github.com/chaudhariabhishek537-pixel",

    demo: "#",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="py-16 md:py-20 px-4 md:px-6"
    >
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">

          <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-2">
            Portfolio
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">
            Featured
            <span className="text-cyan-400">
              {" "}Projects
            </span>
          </h2>

          <div className="w-16 h-1 bg-cyan-400 mx-auto mt-4 rounded-full" />

        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-5">

          {projects.map((project, index) => (
            <div
              key={index}
              className="
                bg-white/5
                backdrop-blur-lg
                border border-white/10
                rounded-2xl
                p-5
                hover:border-cyan-400
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >

              {/* Top */}
              <div className="flex items-center justify-between">

                <div className="text-cyan-400 text-3xl font-bold opacity-30">
                  0{index + 1}
                </div>

                <FaLaptopCode className="text-cyan-400 text-xl" />

              </div>

              {/* Title */}
              <h3 className="mt-3 text-xl font-bold text-white">
                {project.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-gray-300 text-sm leading-6">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mt-4">

                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="
                      px-2.5 py-1
                      rounded-full
                      bg-cyan-500/10
                      border border-cyan-500/20
                      text-cyan-300
                      text-xs
                    "
                  >
                    {tech}
                  </span>
                ))}

              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-3 mt-5">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    flex items-center gap-2
                    bg-cyan-400
                    text-black
                    font-semibold
                    px-4 py-2
                    rounded-lg
                    hover:bg-cyan-300
                    transition-all
                    duration-300
                    text-sm
                  "
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    flex items-center gap-2
                    border border-cyan-400
                    text-cyan-400
                    px-4 py-2
                    rounded-lg
                    hover:bg-cyan-400
                    hover:text-black
                    transition-all
                    duration-300
                    text-sm
                  "
                >
                  <FaExternalLinkAlt />
                  Demo
                </a>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;