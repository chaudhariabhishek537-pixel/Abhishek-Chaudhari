function About() {
  return (
    <section
      id="about"
      className="py-32 px-8"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold mb-8">
          About Me
        </h2>

        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
          <p className="text-lg text-gray-300">
            Java Backend Developer specializing in
            Spring Boot, Microservices, React,
            RabbitMQ, Keycloak and AI integrations.
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;