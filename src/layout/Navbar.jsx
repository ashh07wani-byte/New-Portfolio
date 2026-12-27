import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#project", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const socialLinks = [
  {
    href: "https://x.com/login",
    label: "X",
    image: "./social_links/twitter-x.png",
  },
  {
    href: "https://github.com/your-username",
    label: "GitHub",
    image: "./social_links/github.png",
  },
  {
    href: "https://linkedin.com/in/your-username",
    label: "LinkedIn",
    image: "./social_links/linkedin.png",
  },
  // {
  //   href: "https://instagram.com/your-username",
  //   label: "Instagram",
  //   image: "./social_links/instagram.png",
  // },
];

const Navbar = () => {
  const [isMenuOpen, setisMenuOpen] = useState(false);

  return (
    <header className="relative z-50 shrink-0 overflow-hidden">
      <nav className="flex w-full md:px-15 items-center justify-between py-5 px-6 animate-fade-in">
        {/* Menu bar */}
        <div className="flex items-center">
          <div className="text-xl hidden md:flex items-center gap-15 font-semibold left-0">
            {navLinks.map((link) => (
              <a href={link.href} className="hover:underline text-white">
                {link.label}
              </a>
            ))}
          </div>

          
          {/* Hamburger: left side on mobile */}
          <button
            onClick={() => setisMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 item-start justify-start text-3xl md:hidden " 
          >
            {isMenuOpen ? <X size="24" color="white"/> : <Menu size={24 } color="white" className="flex justify-start item-start"/>}
          </button>
        </div>
        {/* Right side: Social links + AK logo */}
          <div className="flex items-center justify-end gap-6">
          {/* Social links: desktop */}
          <div className="hidden items-center gap-6 md:flex">
            {socialLinks.map((link) => (
            <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            >
          <img
            src={link.image}
            alt={link.label}
            className="h-10 w-10 object-contain"
          />
        </a>
      ))}
    </div>

    {/* AK logo: right side */}
    <a href="#home" className=" flex items-center justify-center text-lg font-bold text-black">
      <span className="rounded-full bg-white p-2">AK</span>
    </a>
    
  </div>
      </nav>
      {/* mobile menu */}
          {isMenuOpen && (
            <div className="md:hidden w-full flex animate-fade-in">
              
            <div className="container mx-auto px-6 py-2 flex flex-col gap-2 glass text-white font-semibold text-lg rounded-md">
              
              {navLinks.map((link) => (
                <a href={link.href} className="hover:underline px-2 py-2 ">
                  {link.label}
                  
                </a>
                
              ))}
            
                <hr className="my-6 w-full border-gray-300 -mt-0.5"/>
                <h1 className="-mt-4">
                  CONNECT WITH ME
                </h1>
                <div className="flex items-center gap-5">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                
              >
                <img
                  src={link.image}
                  alt={link.label}
                  className="h-10 w-10 object-contain m-2"
                  
                />
              </a>
            ))}
            </div>
          </div>
          </div>
          )}
        
    </header>
  );
};

export default Navbar;
