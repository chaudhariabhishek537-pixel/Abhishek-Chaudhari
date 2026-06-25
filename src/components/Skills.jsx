import {
  FaJava,
  FaReact,
  FaDocker,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiRabbitmq,
  SiMysql,
  SiMongodb,
} from "react-icons/si";

const skills = [
  {
    name: "Java",
    icon: <FaJava />,
    level: "90%",
    color: "text-orange-400",
  },
  {
    name: "Spring Boot",
    icon: <SiSpringboot />,
    level: "88%",
    color: "text-green-400",
  },
  {
    name: "React",
    icon: <FaReact />,
    level: "85%",
    color: "text-cyan-400",
  },
  {
    name: "RabbitMQ",
    icon: <SiRabbitmq />,
    level: "80%",
    color: "text-orange-500",
  },
  {
    name: "Docker",
    icon: <FaDocker />,
    level: "82%",
    color: "text-blue-400",
  },
  {
    name: "MySQL",
    icon: <SiMysql />,
    level: "85%",
    color: "text-sky-400",
  },
  {
    name: "MongoDB",
    icon: <SiMongodb />,
    level: "78%",
    color: "text-green-500",
  },
  {
    name: "Git",
    icon: <FaGitAlt />,
    level: "88%",
    color: "text-red-400",
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="py-16 md:py-20 px-4 md:px-6"
    >
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">

          <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-2">
            Technologies
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">
            My <span className="text-cyan-400">Skills</span>
          </h2>

          <div className="w-16 h-1 bg-cyan-400 mx-auto mt-4 rounded-full" />

        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

          {skills.map((skill) => (
            <div
              key={skill.name}
              className="
                bg-white/5
                backdrop-blur-lg
                border
                border-white/10
                rounded-2xl
                p-4
                hover:border-cyan-400
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >

              <div
                className={`text-4xl mb-3 ${skill.color}`}
              >
                {skill.icon}
              </div>

              <h3 className="text-lg font-semibold mb-3">
                {skill.name}
              </h3>

              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">

                <div
                  className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
                  style={{
                    width: skill.level,
                  }}
                />

              </div>

              <p className="mt-2 text-xs text-gray-400">
                {skill.level}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;