import React from "react";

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
    href: "https://github.com/ashh07wani-byte",
    label: "GitHub",
    image: "./social_links/github.png",
  },
  {
    href: "https://www.linkedin.com/in/ashwani-kumar-b92012376/",
    label: "LinkedIn",
    image: "./social_links/linkedin.png",
  },
  {
    href: "https://instagram.com/your-username",
    label: "Instagram",
    image: "./social_links/instagram.png",
  },
];

const Footer = () => {
  return (
    <footer className="glass shrink-0 flex justify-center overflow-hidden h-20 ">
      {/* <div className="flex sm:flex-col md:flex-row md:justify-between py-5 px-15 mb-10 animate-fade-in">
  
        {/* Menu bar *}
        <div className="flex items-center gap-1 mt-1">
          <div className="text-lg flex sm:flex-col md:flex-row items-start gap-6 font-semibold left-0">
            {navLinks.map((link) => (
              <a href={link.href} className="hover:underline text-white">
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Right side: Social links *}
        <div className="flex  items-center gap-6">
          {/* Social links: desktop *}
          <div className=" flex items-center gap-6 mt-5">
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
                  className="h-8 w-8 object-contain"
                />
              </a>
            ))}
          </div>
        </div>
      </div> */}
      <div className="flex flex-col text-sm justify-center items-center gap-6">
          
          <h4 className="text-white text-md md:xl text-center">
            {"\u00A9 "}{new Date().getFullYear()} Ashwani Kumar. All Rights reserved.
          </h4>
        </div>
    </footer>
  );
};

export default Footer;
