import { Link } from "react-scroll";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "About", to: "about" },
    { name: "Skills", to: "skills" },
    { name: "Projects", to: "projects" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link
            to="home"
            smooth={true}
            duration={500}
            className="cursor-pointer"
          >
            <h1 className="text-2xl md:text-3xl font-bold">
              <span className="text-white">Abhi</span>
              <span className="text-cyan-400">shek</span>
            </h1>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">

            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                smooth={true}
                duration={500}
                offset={-80}
                spy={true}
                activeClass="text-cyan-400"
                className="cursor-pointer text-gray-300 hover:text-cyan-400 transition-all duration-300 font-medium"
              >
                {item.name}
              </Link>
            ))}

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-cyan-400 text-2xl"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-slate-950/95 backdrop-blur-xl overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-80 py-4" : "max-h-0"
        }`}
      >
        <div className="flex flex-col items-center gap-6">

          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              smooth={true}
              duration={500}
              offset={-80}
              onClick={() => setIsOpen(false)}
              className="cursor-pointer text-gray-300 hover:text-cyan-400 transition-all duration-300"
            >
              {item.name}
            </Link>
          ))}

        </div>
      </div>

    </nav>
  );
}

export default Navbar;