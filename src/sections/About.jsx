import { Code2, Rocket, Users, Target } from 'lucide-react'
import React from 'react'

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, scalable code that stands the test of time.",
  },
  {
  icon: Rocket,
  title: "Performance",
  description:
    "Optimizing maintainable, scalable code that stands the test of time.",
},
{
  icon: Users,
  title: "Team Collaboration",
  description:
    "Working effectively with others to share ideas, solve problems, and build better solutions.",
},
{
  icon: Target,
  title: "Attention to Detail",
  description:
    "Focusing on performance, responsiveness, and user experience to deliver polished applications.",
},
]


const About = () => {
  return (
    <section id='about' className='py-20 relative '>
      <div className='container mx-auto px-6 relative z-10'>
        <div className='flex flex-col lg:grid lg:grid-cols-2 gap-16 items-center'>

         {/* left Column */}
         
          <div className='animate-fade-in  gap-5'>
            <div className='space-y-8'>
              <span className='text-white text-sm font-medium tracking-wider    uppercase'>
              About Me</span>
            </div>

            <h2 className='text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-gray-500'>
            Building the future, 
              <span className='italic font-normal text-white'>
               {" "}one component at a time.
              </span>
            </h2>
            <div className='sm:text-lg md:xl  space-y-4 text-white animate-fade-in  animation-delay-200'>
            <p>
              I'm a passionate Software Developer and BCA graduate who enjoys building modern, responsive, and user-friendly web applications. I work with technologies like React, JavaScript, Tailwind CSS, Node.js, Express.js, and MongoDB to transform ideas into functional digital experiences. I enjoy solving problems, exploring new technologies, and creating projects that combine creativity with practical solutions.
            </p>
            <p>
              I have hands-on experience developing projects such as a real-time chat application and personal portfolio website, which have helped me strengthen my development skills and understand how different technologies work together. I believe in writing clean, maintainable code and paying attention to the details that make an application better.
            </p>
            <p>
              My goal is to continuously improve my technical skills, learn emerging technologies, and build applications that solve real-world problems. I'm always eager to take on new challenges, learn from experience, and step outside my comfort zone. I look forward to collaborating with talented people, gaining industry experience, and growing into a skilled Software Engineer who creates meaningful digital solutions.
            </p>
          </div>

          <div className='glass text-white rounded-2xl p-5 animate-fade-in animation-delay-300 mt-2'>
            <p className='text-md md:text-lg font-medium italic text-vlack'>
              "My mission is to build innovative and user-friendly web applications that solve real-world problems. I strive to continuously learn, embrace new technologies, and turn creative ideas into impactful digital experiences."
            </p>
          </div>
          </div>

          {/* Right Column - Highlights */}
          <div className='grid md:grid-cols-2 gap-6'>
            {highlights.map((item, idx)=>(
              <div 
              key={idx} 
              className='glass text-white text-lg font-semibold px-3 py-6 rounded-2xl'
              style={{animationDelay: `${(idx + 1) * 100}ms`}}
              >
                  <div className=' w-12 h-12 flex items-center justify-center bg-[#20b2a6]/10 rounded-xl mb-2'>
                    <item.icon size={28} className='w-6 h-12'/>
                  </div>
                  <h3 className='text-md md:text-lg font-semibold mb-2'>
                    {item.title}
                  </h3>
                  <p className='text-sm md: text-md'>
                    {item.description}
                  </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
