const skills = [
  "Java",
  "Spring Boot",
  "React",
  "RabbitMQ",
  "Docker",
  "MySQL",
  "MongoDB",
  "Git",
];

function Skills() {
  return (
    <section id="skills" className="py-32 px-8">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold mb-10">
          Skills
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:scale-105 transition"
            >
              {skill}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;