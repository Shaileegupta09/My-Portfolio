import React, { useRef } from 'react';
import Card from '../components/Card';
import { Globe } from '../components/globe';
import CopyEmailButton from '../components/CopyEmailButton';
import { Frameworks } from '../components/Frameworks';
import { FaMusic, FaGamepad, FaBook, FaPlane, FaCamera } from 'react-icons/fa';

const About = () => {
  const grid2Container = useRef();

  return (
    <section className="c-space section-spacing">
      <h2 className="text-heading">About Me</h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">

        {/* Grid 1 – Bio */}
        <div className="relative flex items-end grid-default-color grid-1 rounded-2xl overflow-hidden">
          <img
            src="/assets/coding-pov.png"
            alt="Coding POV"
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative z-10 p-6 sm:p-10">
            <p className="headtext text-white">Hi, I'm Shailee Gupta</p>
            <p className="subtext text-gray-200 mt-2">
              I'm a passionate Computer Science student from Rajpur, India. I love building real-world applications,
              solving challenging problems, and exploring emerging technologies like AI and Generative AI.
              Currently, I’m diving deep into Java, Spring Boot, and full-stack development, aiming to create impactful
              and scalable software solutions.
            </p>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-indigo-900/90 to-transparent"></div>
        </div>

        {/* Grid 2 – Philosophy / Coding Mantra */}
        <div className="grid-default-color grid-2">
          <div
            ref={grid2Container}
            className="flex items-center justify-center w-full h-full"
          >
            <p className="flex items-end text-5xl text-gray-500">
              CODE IS CRAFT
            </p>
            <Card style={{ rotate: "75deg", top: "30%", left: "20%" }} text="Clean Code" ContainerRef={grid2Container} />
            <Card style={{ rotate: "-30deg", top: "60%", left: "45%" }} text="Problem Solving" ContainerRef={grid2Container} />
            <Card style={{ rotate: "90deg", bottom: "30%", left: "70%" }} text="Design Patterns" ContainerRef={grid2Container} />
            <Card style={{ rotate: "-45deg", top: "55%", left: "0%" }} text="Design Principles" ContainerRef={grid2Container} />
            <Card style={{ rotate: "20deg", top: "10%", left: "30%" }} text="Continuous Learning" ContainerRef={grid2Container} />
            <Card style={{ rotate: "30deg", top: "70%", left: "30%" }} image="/assets/logos/java.svg" ContainerRef={grid2Container}/>
            <Card style={{ rotate: "45deg", top: "70%", left: "25%" }} image="/assets/logos/python.png" ContainerRef={grid2Container} />
            <Card style={{ rotate: "45deg", top: "5%", left: "10%" }} image="/assets/logos/react.png" ContainerRef={grid2Container} />
          </div>
        </div>

        {/* Grid 3 – Exploration / Hobbies */}
        <div className="relative grid-default-color grid-3 overflow-hidden">
          <div className="absolute top-0 right-0 w-[30rem] h-[30rem] opacity-70 pointer-events-none">
            <Globe />
          </div>
          <div className="relative z-10 p-6 max-w-xl">
            <p className="headtext">Exploring New Horizons</p>
            <p className="subtext">
              Beyond coding, I enjoy experimenting with new technologies, participating in hackathons,
              and learning about AI, machine learning, and cloud platforms. I’m always curious, constantly exploring,
              and eager to take on new challenges.
            </p>
          </div>
        </div>

        {/* Grid 4 – Call to Action */}
        <div className="grid-special-color grid-4">
          <div className="flex flex-col items-center justify-center gap-6 p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl shadow-xl hover:shadow-indigo-500/50 transition-shadow duration-300 text-center">
            <p className="text-2xl md:text-3xl font-bold text-indigo-400 headtext">
              🚀 Want to collaborate on a project?
            </p>
            <CopyEmailButton className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 px-6 rounded-xl shadow-md transition-all duration-300 hover:scale-105" />
          </div>
        </div>

        {/* Grid 5 – Tech Stack */}
        <div className="grid-default-color grid-5 relative">
          <div className="z-10 w-[50%]">
            <p className="headtext">Tech Stack & Tools</p>
            <p className="subtext">
              I specialize in building robust and scalable applications using a variety of languages and frameworks:
              Java, Python, React, Spring Boot, SQL, and more. I’m constantly learning new tools to stay at the
              cutting edge of technology.
            </p>
          </div>
          <div className="absolute inset-y-0 md:inset-y-9 w-full h-full left-[50%] md:scale-125">
            <Frameworks />
          </div>
        </div>

      {/* Grid 6 – Hobbies / Fun Facts (Full horizontal box) */}
<div className="grid-default-color grid-6 col-span-full p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl shadow-xl text-center">
  {/* Heading */}
  <p className="headtext text-indigo-400 mb-6">Hobbies</p>

  {/* Hobbies Icons Row */}
  <div className="flex items-center justify-evenly gap-10">
    <div className="flex flex-col items-center">
      <FaMusic className="text-indigo-400 mb-2 text-4xl" />
      <span className="text-gray-300">Music</span>
    </div>
    <div className="flex flex-col items-center">
      <FaGamepad className="text-indigo-400 mb-2 text-4xl" />
      <span className="text-gray-300">Gaming</span>
    </div>
    <div className="flex flex-col items-center">
      <FaBook className="text-indigo-400 mb-2 text-4xl" />
      <span className="text-gray-300">Reading</span>
    </div>
    <div className="flex flex-col items-center">
      <FaPlane className="text-indigo-400 mb-2 text-4xl" />
      <span className="text-gray-300">Travel</span>
    </div>
    <div className="flex flex-col items-center">
      <FaCamera className="text-indigo-400 mb-2 text-4xl" />
      <span className="text-gray-300">Photography</span>
    </div>
  </div>
</div>





      </div>
    </section>
  );
};

export default About;
