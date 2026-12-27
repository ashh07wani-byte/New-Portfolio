import React from "react";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React.js",
  "Tailwind CSS",
  "Bootstrap",
  "DaisyUI",
  "Vite",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Mongoose",
  "MySQL",
  "Python",
  "Socket.io",
  "Git",
  "GitHub",
  "Cloudinary",
  "Resend",
  "REST APIs",
  "Postman",
];

const Skills = () => {
  return (
    <div className="mt-20 animate-fade-in animation-delay-500">
      <h1 className="sm:text-3xl md:4xl lg:5xl font-semibold text-white mb-10 text-center">
        Technologies I work with
      </h1>
      <div className="relative overflow-hidden">
        <div className="flex animate-marque">
          {[...skills, ...skills].map((skill, idx) => (
            <div key={idx} className=" flex shrink-0 px-8 py-4 mb-5">
              <span className="text-xl font-semibold text-white hover:text-gray-600 hover:cursor-pointer">
                {skill}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
