import React, { useState } from "react";
import { Send, MapPin, Phone, Mail } from "lucide-react";
// import emailjs from "@emailjs/browser";

const information = [
  {
    icon: Mail,
    title: "Email",
    details: "ashwanikumar.techy@gmail.com",
    href: "mailto:ashwanikumar.techy@gmail.com",
  },
  {
    icon: Phone,
    title: "Phone",
    details: "+91 9027213981",
  },
  {
    icon: MapPin,
    title: "Address",
    details: "Dehradun, Uttarakhand",
  },
];

const Contact = () => {
  const [formData, setformData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [IsLoading, setIsLoading] = useState(false);
  const [submitStatus, setsubmitStatus] = useState({
    type: null, // for success or error
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
  };

  return (
    <section id="contact" className="py-32 relative">
      <div className="top-0 left-0 w-full h-full mb-">
        {/* Section header */}
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#f5a623]/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#20b2a6] text-sm font-medium tracking-wider uppercase animate-fade-in">
              Get in Touch
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-[#20b2a6] animate-fade-in animation-delay-200">
              Let's build
              <span className="italic font-serif font-normal text-white">
                {" "}
                something great.
              </span>
            </h2>
            <p className=" text-[#7a8491] animate-fade-in animate-delay-300">
              Have a project in mind? I would love to heat about it. Send me a
              message and let's discuss how we can work together.
            </p>
          </div>

          {/* form  */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-start w-full min-w-0 animate-fade-in animation-delay-400">
            <div className="glass rounded-2xl p-10 lg:w-[90%]">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm  font-medium mb-2"
                  >
                    Name
                  </label>
                  <input
                    className="w-full px-4 py-3 bg-[#1a2329] rounded-xl border border-[#242b32] focus:border-[#20b2a6] focus:ring-1 focus:ring-primary outline-none  transition-all"
                    type="text"
                    required
                    id="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) =>
                      setformData({ ...formData, name: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm  font-medium mb-2"
                  >
                    Email
                  </label>
                  <input
                    className="w-full px-4 py-3 bg-[#1a2329] rounded-xl border border-[#242b32] focus:border-[#20b2a6] focus:ring-1 focus:ring-primary outline-none transition-all"
                    id="email"
                    type="email"
                    required
                    placeholder="Your name"
                    value={formData.email}
                    onChange={(e) =>
                      setformData({ ...formData, email: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm  font-medium mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    className="w-full px-4 py-3 bg-[#1a2329] rounded-xl border border-[#242b32] focus:border-[#20b2a6] focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                    name="message"
                    id="message"
                    rows={5}
                    placeholder="Tell me about you project..."
                    value={formData.message}
                    onChange={(e) =>
                      setformData({ ...formData, message: e.target.value })
                    }
                  ></textarea>
                </div>

                <div className="flex items-center justify-center bg-[#21837b] w-full p-4 rounded-3xl mt-2">
                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2"
                  >
                    Send Message
                    <Send size={20} />
                  </button>
                </div>
              </form>
            </div>

            {/* right side of the form */}
            <div className="grid grid-rows-[auto_auto] md:grid-rows-[60%_40%] gap-5 w-full min-w-0 animate-fade-in animation-delay-400 sm:animation-delay-500">
              <div className="glass rounded-2xl p-5 md:p-6 w-full min-w-0">
                <h2 className="font-bold text-xl mb-5">Contact Information</h2>

                {information.map((item) => (
                  <div className="flex flex-row">
                    <div className=" w-10 h-10 flex items-center justify-center bg-[#20b2a6]/10 rounded-xl mb-8 gap-10">
                      <item.icon
                        size={24}
                        className="flex flex-col gap-10 w-5 h-10 "
                      />
                    </div>

                    <div>
                      <h3 className="text-md md:text-lg font-semibold ml-2">{item.title}</h3>
                      <p className="text-sm md:text-md flex ml-2">{item.details}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <div className="glass rounded-2xl p-6 lg:w-full sm:animate-fade-in sm:animation-delay-600">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 mb-4 bg-[#20b2a6] rounded-full"></div>
                  <span className="mb-3 text-lg font-bold">Currently Available</span>
                  </div>
                  <p>
                    I'm Currently available to new opportunities and exciting
                    projects. Whether you need a full-time engineer or a freelance consultant. Let's talk!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
