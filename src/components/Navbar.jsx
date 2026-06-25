import { useState } from "react";
import { Link } from "react-scroll";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "About", to: "about" },
    { name: "Skills", to: "skills" },
    { name: "Projects", to: "projects" },
    { name: "Experience", to: "experience" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/30 border-b border-white/10">

      <div className="max-w-6xl mx-auto px-4 md:px-6">

        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            to="home"
            smooth={true}
            duration={500}
            className="cursor-pointer"
          >
            <h3 className="text-xl md:text-2xl font-bold">
              <span className="text-white">
                Abhishek
              </span>
              <span className="text-cyan-400">
                {" "}Chaudhari
              </span>
            </h3>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">

            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                smooth={true}
                duration={500}
                offset={-70}
                spy={true}
                activeClass="text-cyan-400"
                className="
                  cursor-pointer
                  text-gray-300
                  hover:text-cyan-400
                  transition-all
                  duration-300
                  font-medium
                "
              >
                {link.name}
              </Link>
            ))}

          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="
              md:hidden
              text-white
              text-xl
            "
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}
      <div
        className={`
          md:hidden
          bg-black/95
          backdrop-blur-xl
          border-t border-white/10
          overflow-hidden
          transition-all duration-300
          ${isOpen ? "max-h-96" : "max-h-0"}
        `}
      >
        <div className="flex flex-col py-4">

          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth={true}
              duration={500}
              offset={-70}
              onClick={() => setIsOpen(false)}
              className="
                py-3
                text-center
                text-gray-300
                hover:text-cyan-400
                cursor-pointer
                transition
              "
            >
              {link.name}
            </Link>
          ))}

        </div>
      </div>

    </nav>
  );
}

export default Navbar;