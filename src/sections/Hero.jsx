import React from "react";
import {SquareArrowOutUpRight} from "lucide-react";

const Hero = () => {
  return (
    <section className="w-full min-h-[calc(100svh-80px)] flex items-center">
      <div className="flex w-full flex-col items-center gap-6 px-5 py-6 md:flex-row md:justify-between md:gap-0 md:px-0 md:py-0">
        {/* Left side */}
        <div className="flex w-full items-center justify-center md:w-1/2 animate-fade-in sm:animation-delay-100">
          <img
            src="/profile-photo.png"
            alt="Profile image"
            className = "h-full w-full max-w-full object-contain sm:w-[80%] md:w-full lg:p-20"
          />
        </div>

        {/* Right side */}
        <div id="home" className="flex w-full items-center justify-center px-2 md:w-1/2 md:px-6 sm:text-center md:text-left text-white">
          <div className="flex w-full max-w-xl flex-col gap-5 md:-mt-10 lg:-mt-20 animate-fade-in sm:animation-delay-200">
            <h1 className="text-3xl font-semibold leading-tight sm:text-4xl md:text-[47px] lg:text-5xl">
              Building Digital<br className="hidden md:block" />
              Experiences with<br className="hidden md:block" />
              Code and Creativity
            </h1>

            <p className="w-full text-sm font-semibold leading-relaxed sm:text-base md:w-3/4 md:text-lg lg:text-xl lg:leading-8 animate-fade-in sm:animation-delay-300">
              I'm a passionate Full-Stack Developer who enjoys turning ideas into functional, responsive, and user-friendly web applications. I work with React, Node.js, Express, and MongoDB to build modern web experiences while continuously learning and exploring new technologies.
            </p>

          {/* Buttons */}
            <div className="flex flex-wrap gap-3 sm:justify-center sm:gap-10 md:justify-start animate-fade-in sm:animation-delay-400">
              <a
                href="/Ashwani_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm text-black sm:text-base font-semibold"
              >
                Resume <SquareArrowOutUpRight size={18} />
              </a>


          {/* Contact button */}
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm text-black sm:text-base font-semibold"
              >
                Contact Me <SquareArrowOutUpRight size={18} />
              </a>
            </div>
          </div>
          </div>
          
        </div>
    </section>
  );
};

export default Hero;
