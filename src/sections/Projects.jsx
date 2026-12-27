
import React from "react";
import { ArrowUpRight } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";


const projects = [
  {
    title: "Real-Time Chat Application",
    description:
      "A real-time messaging platform with user authentication, instant messaging, image sharing, and cloud-based media storage.",
    image: "/projects/project1.png",
    tags: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "Cloudinary"],
    link: "#",
    github: "https://github.com/ashh07wani-byte/chatify-application",
  },
  {
  title: "Weather Forecast Application",
  description:
    "A responsive weather application that provides real-time weather updates, city-based weather search, hourly forecasts, and 7-day weather predictions with detailed weather information.",
  image: "/projects/project2.png",
  tags: ["React", "Tailwind CSS", "Node.js", "Express", "WeatherAPI"],
  link: "#",
  github: "https://github.com/ashh07wani-byte/Weather-Application",
},,
  // {
  //   title: "Personal Portfolio Website",
  //   description:
  //     "A responsive portfolio website showcasing my skills, projects, and technical journey with a modern design and smooth navigation.",
  //   image: "/projects/project3.png",
  //   tags: ["React", "JavaScript", "Tailwind CSS", "Vite"],
  //   link: "#",
  //   github: "#",
  // },
  {
    title: "File-Based Attendance System",
    description:
      "A Python-based attendance management system that records, stores, and retrieves attendance data using file handling and serialization.",
    image: "/projects/project3.png",
    tags: ["Python", "Pickle", "File Handling"],
    link: "#",
    github: "https://github.com/ashh07wani-byte/File-Based-Attendance-Management-System-Python",
  },
  {
    title: "CLI Weather Application",
    description:
      "A command-line weather application that fetches current weather information for different locations using a weather API.",
    image: "/projects/project4.png",
    tags: ["Python", "REST API", "OpenWeatherMap"],
    link: "#",
    github: "https://github.com/ashh07wani-byte/CLI-Based-Weather-application",
  },
  // {
  //   title: "Bank Management System",
  //   description:
  //     "A banking application that simulates essential operations such as account management, deposits, withdrawals, and balance inquiries.",
  //   image: "/projects/bank-management.jpg",
  //   tags: ["Python", "OOP", "File Handling"],
  //   link: "#",
  //   github: "#",
  // },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center mx-auto max-w-3xl mb-16 text-white px-">
          <span className="text-[#20b2a6] text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-[#20b2a6]">
            Projects that
            <span className="italic font-serif font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>
          <p className=" text-[#7a8491] animate-fade-in animate-delay-200">
            A selection of my recent work, from complex web application to
            innovate tools that solve real-world problems.
          </p>
        </div>

        {/* project grid */}
          <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project,idx)=> (
                  <div key={idx} 
                    className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1 text-white">
                      
                    {/* Image */}
                    <div className="relative overflow-hidden aspect-video"
                    style={{animationDelay: `${(idx+1) * 100}ms`}}>
                      <img className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-110"
                      src={project.image} alt="Project image" 
                      />
                      
                      <div className="absolute inset-0 bg-linear-to-t form-card via-card/50 to-transparent opacity-60"/>

                      {/* overlay links */}
                      
                      <div className="aboslute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-75 ">
                        <a href={project.link} className="p-3 rounded-full glass hover:bg-[#20b2a6] hover:text-[#ffffff] transition-all -mt-80">
                          <ArrowUpRight className="w-5 h-5 "/ >
                        </a>
                        <a href={project.github} className="p-3 rounded-full glass hover:bg-[#20b2a6] hover:text-[#ffffff] transition-all -mt-80">
                          <SiGithub className="w-5 h-5"/>
                        </a>
                      </div>
                    </div>

                    {/* content */}
                    <div className="p-6 space-y-4">
                      <div className="flex items-start justify-between">
                        <h3 className="text-xl font-semibold group-hover:text-[#20b2a6] transition-colors">
                          {project.title}</h3>
                        <ArrowUpRight
                        className="w-5 h-5 text-[#7a8491] group-hover:text-[#20b2a6] group-hover:translate-x-1 group-hover:translate-y-1 transition-all"/>
                      </div>
                      <p className="text-[#7a8491] text-sm">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag,tagId) => (
                            <span key={tagId} 
                            className="px-4 py-1.5 rounded-full bg-[ #1a2329] text-xs font-medium border border-[#242b32]/50 text-[#7a8491] hover:border-[#20b2a6]/50 hover:text-[#20b2a6] transition-all duration-300">
                            {tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
              ))}
          </div>
          {/* view all project button */}
          <div className="flex text-center mt-12 animate-fade-in animation-delay-500 text-white items-center justify-center">
            <button className="py-3 px-4 gap-2 flex items-center justify-center glass rounded-full hover:text-[#20b2a6] hover:scale-102"
            onClick={()=> window.open("https://github.com/ashh07wani-byte", "_blank")}
            >
              View all Projects
              <ArrowUpRight size={20}/>
            </button>
          </div>
      </div>
    </section>
  );
};

export default Projects;

