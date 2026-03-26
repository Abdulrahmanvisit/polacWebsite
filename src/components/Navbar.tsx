import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Shield,
  Menu,
  X,
  Globe,
  User,
  ArrowRight,
  Info,
  GraduationCap,
  FileText,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { cn } from "../lib/utils";

type NavChild = {
  name: string;
  href: string;
  external?: boolean;
};

type NavLink = {
  name: string;
  href?: string;
  external?: boolean;
  icon?: React.ElementType;
  children?: NavChild[];
};

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(
    null,
  );

  const location = useLocation();

  /* Detect scroll */
  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Lock body scroll for mobile */
  React.useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  /* Close mobile menu when route changes */
  React.useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks: NavLink[] = [
    { name: "Home", href: "/", icon: Shield },
    { name: "About", href: "/about", icon: Info },
    {
      name: "Wings",
      icon: Shield,
      children: [
        { name: "Academic Wing", href: "/academic" },
        { name: "Police Wing", href: "/police" },
      ],
    },
    { name: "Admission", href: "/admissions/13th-rc", icon: GraduationCap },
    {
      name: "Portals",
      icon: Globe,
      children: [
        {
          name: "E-Learning",
          href: "https://elearning.polac.edu.ng",
          external: true,
        },
        { name: "TERAS", href: "https://teras.ng/", external: true },
        { name: "Library", href: "/academic" },
      ],
    },
    { name: "News", href: "/news", icon: FileText },
  ];

  return (
    <nav
      className={cn(
        "sticky top-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-police-blue/95 backdrop-blur-md shadow-2xl h-20"
          : "bg-police-blue h-24",
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <Shield className="w-10 h-10 text-police-gold group-hover:rotate-12 transition-transform" />
            <div className="flex flex-col">
              <span className="font-black text-lg text-white">POLAC</span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-police-gold">
                Nigeria Police Academy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() =>
                  link.children && setActiveDropdown(link.name)
                }
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {/* Normal Link */}
                {link.href ? (
                  link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 text-[11px] font-black uppercase text-white/70 hover:text-white"
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className={cn(
                        "px-3 py-2 text-[11px] font-black uppercase",
                        location.pathname === link.href
                          ? "text-police-gold"
                          : "text-white/70 hover:text-white",
                      )}
                    >
                      {link.name}
                    </Link>
                  )
                ) : (
                  <button className="px-3 py-2 text-[11px] font-black uppercase text-white/70 hover:text-white flex items-center gap-1">
                    {link.name}
                    <Globe className="w-3 h-3" />
                  </button>
                )}

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {link.children && activeDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 mt-2 w-56 bg-police-blue border border-white/10 rounded-xl p-2"
                    >
                      {link.children.map((child) =>
                        child.external ? (
                          <a
                            key={child.name}
                            href={child.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-3 text-xs text-white/70 hover:text-police-gold"
                          >
                            <Globe className="w-4 h-4" />
                            {child.name}
                          </a>
                        ) : (
                          <Link
                            key={child.name}
                            to={child.href}
                            className="flex items-center gap-2 px-4 py-3 text-xs text-white/70 hover:text-police-gold"
                          >
                            <Shield className="w-4 h-4" />
                            {child.name}
                          </Link>
                        ),
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}

            {/* Portal Login Button */}
            <Link
              to="/portal/login"
              className="flex items-center gap-2 px-5 py-2 bg-police-gold text-police-blue font-black text-xs rounded-full"
            >
              <User className="w-4 h-4" />
              Portal Login
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            aria-label="Toggle menu"
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-3 text-white"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="fixed top-0 right-0 bottom-0 w-full `md:w-[400px]`bg-police-blue z-50 p-8 overflow-y-auto"
          >
            <div className="space-y-6">
              {navLinks.map((link) =>
                link.href ? (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="flex items-center justify-between p-4 text-white"
                  >
                    {link.name}
                    <ArrowRight />
                  </Link>
                ) : (
                  <div key={link.name}>
                    <p className="text-police-gold text-xs uppercase mb-2">
                      {link.name}
                    </p>

                    {link.children?.map((child) =>
                      child.external ? (
                        <a
                          key={child.name}
                          href={child.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block p-3 text-white/70"
                        >
                          {child.name}
                        </a>
                      ) : (
                        <Link
                          key={child.name}
                          to={child.href}
                          className="block p-3 text-white/70"
                        >
                          {child.name}
                        </Link>
                      ),
                    )}
                  </div>
                ),
              )}
            </div>

            {/* Nigeria Police Academy Social Media Links */}
            <div className="flex gap-6 mt-12">
              <a
                href="https://www.facebook.com/NigeriaPoliceAcademyWudil/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebook />
              </a>

              <a
                href="https://twitter.com/POLAC_Wudil"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaXTwitter />
              </a>

              <a
                href="https://www.instagram.com/polac_official/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
