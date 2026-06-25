const projects = [
  {
    title: "Fitness Activity Tracker",
    description:
      "Microservices platform built using Spring Boot, React, RabbitMQ, Keycloak, Eureka, API Gateway and Gemini AI.",
    tech: "Spring Boot • React • RabbitMQ • MySQL • MongoDB",
  },
  {
    title: "Shopping Website",
    description:
      "Full-stack e-commerce platform with authentication, cart management and order processing.",
    tech: "Spring Boot • MySQL • HTML • CSS • JavaScript",
  },
];

function Projects() {
  return (
    <section id="projects" className="py-32 px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold mb-12">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:scale-105 transition duration-300"
            >
              <h3 className="text-2xl font-semibold text-cyan-400">
                {project.title}
              </h3>

              <p className="mt-4 text-gray-300">
                {project.description}
              </p>

              <p className="mt-4 text-sm text-purple-400">
                {project.tech}
              </p>

              <button className="mt-6 px-5 py-2 rounded-lg bg-cyan-500">
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;