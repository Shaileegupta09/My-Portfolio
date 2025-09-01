import { OrbitingCircles } from "./Orbitingcircles";

export function Frameworks() {
  // Map each skill to a clean filename (make sure these exist in public/assets/logos/)
  const skills = [
    { name: "Java", file: "java.svg" },
    { name: "Python", file: "python.png" },
    { name: "HTML", file: "html.png" },
    { name: "CSS", file: "css.png" },
    { name: "MySQL", file: "mysql.png" },
    { name: "React", file: "react.png" },
    { name: "Spring Boot", file: "springboot.png" },
    { name: "GitHub", file: "github.png" },
  ];

  return (
    <div className="relative flex h-[15rem] w-full flex-col items-center justify-center">
      {/* Outer orbit */}
      <OrbitingCircles iconSize={40}>
        {skills.map((skill, index) => (
          <Icons
            key={index}
            src={`/assets/logos/${skill.file}`}
            alt={skill.name}
          />
        ))}
      </OrbitingCircles>

      {/* Inner orbit */}
      <OrbitingCircles iconSize={25} radius={100} reverse speed={2}>
        {[...skills].reverse().map((skill, index) => (
          <Icons
            key={index}
            src={`/assets/logos/${skill.file}`}
            alt={skill.name}
          />
        ))}
      </OrbitingCircles>
    </div>
  );
}

const Icons = ({ src, alt }) => (
  <img
    src={src}
    alt={alt}
    className="duration-200 rounded-sm hover:scale-110"
  />
);
