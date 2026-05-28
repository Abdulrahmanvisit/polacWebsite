import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Shield, Menu, X, Facebook, Twitter, Instagram, Mail, Phone, Search, Globe, User, MapPin, ArrowRight, Info, GraduationCap, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { BackToTop } from '../components/BackToTop';
import { ScrollToTop } from '../components/ScrollToTop';

const TopBar = () => (
  <div className="hidden lg:block bg-police-blue text-white/80 py-2 border-b border-white/10 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center items-center text-[10px] font-black uppercase tracking-widest">
      {/* News Ticker */}
      <div className="flex items-center gap-4 w-full">
        <div className="flex items-center gap-2 bg-police-gold text-police-blue px-3 py-1 rounded-full text-[9px] font-black shrink-0 animate-pulse">
          <img
            src="https://res.cloudinary.com/dvzlkdfxn/image/upload/v1773217976/polac_logo_szzitm.jpg"
            alt="POLAC Badge"
            className="w-4 h-4 rounded-full object-cover border border-police-blue"
          />
          <span>LATEST UPDATES</span>
        </div>
        <div className="relative grow overflow-hidden">
          <div className="flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused] cursor-default">
            <span className="mx-8 text-red-500 font-black">ADMISSIONS CLOSED: The 2024/2025 Admission portal is now closed. Beware of scammers!</span>
            <span className="mx-8 text-white font-bold">Academy Convocation Ceremony scheduled for next month. Check details.</span>
            <span className="mx-8 text-white font-bold">New Faculty of Engineering building commissioned by the IGP.</span>
            <span className="mx-8 text-red-500 font-black">SCAM ALERT: POLAC does not use third-party agents for admissions.</span>
            {/* Duplicate for seamless loop */}
            <span className="mx-8 text-red-500 font-black">ADMISSIONS CLOSED: The 2024/2025 Admission portal is now closed. Beware of scammers!</span>
            <span className="mx-8 text-white font-bold">Academy Convocation Ceremony scheduled for next month. Check details.</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null);
  const [mobileDropdowns, setMobileDropdowns] = React.useState<{[key: string]: boolean}>({});
  const location = useLocation();

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const toggleMobileDropdown = (name: string) => {
    setMobileDropdowns(prev => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  const navLinks: { name: string; href?: string; external?: boolean; children?: { name: string; href: string; external?: boolean }[] }[] = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { 
      name: 'Wings', 
      children: [
        { name: 'Academic Wing', href: '/academic' },
        { name: 'Police Wing', href: '/police' },
      ]
    },
    { name: 'Admission', href: '/admissions/13th-rc' },
    { 
      name: 'Portals', 
      children: [
        { name: 'E-Learning', href: 'https://elearning.polac.edu.ng', external: true },
        { name: 'TERAS', href: 'https://teras.ng/', external: true },
        { name: 'Library', href: '/academic' },
      ]
    },
    { name: 'News', href: '/news' },
  ];

  return (
    <nav className={cn(
      "sticky top-0 z-50 transition-all duration-500",
      isScrolled ? "bg-police-blue/95 backdrop-blur-md shadow-2xl h-20" : "bg-police-blue h-24"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 md:gap-4 group">
            <div className="relative">
              <img
                src="https://res.cloudinary.com/dvzlkdfxn/image/upload/v1773217976/polac_logo_szzitm.jpg"
                alt="Nigeria Police Academy Badge"
                className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-4 border-police-gold shadow-2xl shadow-police-gold/40 group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-police-gold/20 blur-xl rounded-full scale-0 group-hover:scale-150 transition-transform duration-700"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-lg md:text-xl leading-none tracking-tighter text-white">POLAC</span>
              <span className="text-[7px] md:text-[9px] uppercase tracking-[0.2em] text-police-gold mt-1 font-black whitespace-nowrap">Nigeria Police Academy</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <div 
                key={link.name} 
                className="relative"
                onMouseEnter={() => link.children && setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {link.href ? (
                  link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 text-[10px] font-black uppercase tracking-[0.15em] text-white/70 hover:text-white transition-all rounded-xl relative group"
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className={cn(
                        "px-3 py-2 text-[10px] font-black uppercase tracking-[0.15em] transition-all rounded-xl relative group",
                        location.pathname === link.href ? "text-police-gold" : "text-white/70 hover:text-white"
                      )}
                    >
                      {link.name}
                      <motion.div 
                        className={cn(
                          "absolute bottom-0 left-3 right-3 h-0.5 bg-police-gold origin-left",
                          location.pathname === link.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        )}
                        transition={{ duration: 0.3 }}
                      />
                    </Link>
                  )
                ) : (
                  <button
                    className={cn(
                      "px-3 py-2 text-[10px] font-black uppercase tracking-[0.15em] transition-all rounded-xl flex items-center gap-1.5 group",
                      activeDropdown === link.name ? "text-police-gold" : "text-white/70 hover:text-white"
                    )}
                  >
                    {link.name}
                    <Globe className={cn("w-3 h-3 transition-transform duration-300", activeDropdown === link.name && "rotate-180")} />
                  </button>
                )}

                {/* Dropdown */}
                <AnimatePresence>
                  {link.children && activeDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full left-0 mt-2 w-56 bg-police-blue border border-white/10 rounded-2xl shadow-2xl p-2 overflow-hidden"
                    >
                      {link.children.map((child) => (
                        child.external ? (
                          <a
                            key={child.name}
                            href={child.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 px-4 py-3 text-[10px] font-black uppercase tracking-widest text-white/60 hover:text-police-gold hover:bg-white/5 rounded-xl transition-all"
                          >
                            <Globe className="w-3.5 h-3.5" />
                            {child.name}
                          </a>
                        ) : (
                          <Link
                            key={child.name}
                            to={child.href}
                            className="flex items-center gap-3 px-4 py-3 text-[10px] font-black uppercase tracking-widest text-white/60 hover:text-police-gold hover:bg-white/5 rounded-xl transition-all"
                          >
                            <Shield className="w-3.5 h-3.5" />
                            {child.name}
                          </Link>
                        )
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            
            <div className="w-px h-6 bg-white/10 mx-4"></div>
            
            <Link 
              to="/portal/login" 
              className="flex items-center gap-2 px-6 py-3 bg-police-gold text-police-blue font-black text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-yellow-500 hover:scale-105 transition-all shadow-xl shadow-police-gold/20"
            >
              <User className="w-4 h-4" />
              Portal Login
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3">
            <Link to="/portal/login" className="p-2.5 bg-white/5 rounded-full text-police-gold border border-white/5">
              <User className="w-5 h-5" />
            </Link>
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="p-2.5 bg-white/5 rounded-full text-white hover:bg-white/10 transition-colors border border-white/5"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

          {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute top-full left-0 right-0 w-full bg-police-blue z-70 lg:hidden shadow-2xl border-t border-white/10 overflow-hidden"
          >
              <div className="px-4 py-4 flex items-center justify-between border-b border-white/10">
                <div>
                  <span className="font-display font-black text-lg text-white tracking-tighter">Menu</span>
                  <p className="text-[10px] text-white/50 uppercase tracking-[0.35em]">Navigation</p>
                </div>
                <button 
                  onClick={() => setIsOpen(false)} 
                  className="w-11 h-11 bg-white/5 rounded-2xl text-white flex items-center justify-center hover:bg-white/10 transition-all border border-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="px-4 py-4 space-y-2">
                {navLinks.map((link) => {
                  const isDropdownOpen = mobileDropdowns[link.name];

                  return (
                    <div key={link.name} className="space-y-1">
                      {link.href ? (
                        link.external ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center justify-between w-full px-4 py-4 text-sm font-black uppercase tracking-[0.18em] rounded-2xl text-white/80 hover:text-white hover:bg-white/5 transition-all"
                          >
                            <span>{link.name}</span>
                            <Globe className="w-4 h-4 opacity-60" />
                          </a>
                        ) : (
                          <Link
                            to={link.href}
                            onClick={() => setIsOpen(false)}
                            className={cn(
                              "flex items-center justify-between w-full px-4 py-4 text-sm font-black uppercase tracking-[0.18em] rounded-2xl transition-all",
                              location.pathname === link.href 
                                ? "bg-police-gold text-police-blue" 
                                : "text-white/80 hover:text-white hover:bg-white/5"
                            )}
                          >
                            <span>{link.name}</span>
                            <ArrowRight className="w-4 h-4 opacity-60" />
                          </Link>
                        )
                      ) : (
                        <div className="space-y-1">
                          <button
                            onClick={() => toggleMobileDropdown(link.name)}
                            className="flex items-center justify-between w-full px-4 py-4 text-sm font-black uppercase tracking-[0.18em] rounded-2xl text-white/80 hover:text-white hover:bg-white/5 transition-all"
                          >
                            <span>{link.name}</span>
                            <ArrowRight className={cn("w-4 h-4 transition-transform duration-200", isDropdownOpen ? "rotate-90" : "opacity-60")} />
                          </button>

                          {isDropdownOpen && (
                            <div className="space-y-1 pl-4">
                              {link.children?.map((child) => (
                                child.external ? (
                                  <a
                                    key={child.name}
                                    href={child.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setIsOpen(false)}
                                    className="block w-full px-4 py-3 text-xs font-black uppercase tracking-[0.15em] rounded-2xl text-white/70 hover:text-white hover:bg-white/5 transition-all"
                                  >
                                    {child.name}
                                  </a>
                                ) : (
                                  <Link
                                    key={child.name}
                                    to={child.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block w-full px-4 py-3 text-xs font-black uppercase tracking-[0.15em] rounded-2xl text-white/70 hover:text-white hover:bg-white/5 transition-all"
                                  >
                                    {child.name}
                                  </Link>
                                )
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="px-4 py-4 border-t border-white/10">
                <Link
                  to="/portal/login"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center w-full py-4 bg-police-gold text-police-blue font-black rounded-2xl text-sm uppercase tracking-[0.18em] shadow-xl shadow-police-gold/20 hover:bg-yellow-500 transition-all"
                >
                  Access Portal
                </Link>
              </div>
            </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-police-blue text-white/70 pt-24 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-4">
              <Shield className="w-10 h-10 text-police-gold" />
              <div className="flex flex-col">
                <span className="font-display font-black text-xl text-white">POLAC</span>
                <span className="text-[9px] uppercase tracking-widest text-police-gold">Nigeria Police Academy</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed font-medium">
              The Nigeria Police Academy, Wudil, is a premier degree-awarding institution dedicated to producing high-quality police officers with sound academic backgrounds.
            </p>
            <div className="space-y-4">
              <h4 className="text-white font-black text-[10px] uppercase tracking-[0.3em]">Connect with us</h4>
              <div className="flex flex-col gap-3">
                <a href="https://www.facebook.com/NigeriaPoliceAcademyWudil/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-police-gold group-hover:text-police-blue transition-all">
                    <Facebook className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">Facebook</span>
                    <span className="text-[10px] text-white/50">@NigeriaPoliceAcademy</span>
                  </div>
                </a>
                <a href="https://twitter.com/POLAC_Wudil" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-police-gold group-hover:text-police-blue transition-all">
                    <Twitter className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">Twitter / X</span>
                    <span className="text-[10px] text-white/50">@POLAC_Wudil</span>
                  </div>
                </a>
                <a href="https://www.instagram.com/polac_official/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-police-gold group-hover:text-police-blue transition-all">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">Instagram</span>
                    <span className="text-[10px] text-white/50">@polac_official</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-10">Quick Navigation</h4>
            <ul className="space-y-5 text-sm font-bold">
              {[
                { name: 'About POLAC', href: '/about' },
                { name: 'Academic Wing', href: '/academic' },
                { name: 'Police Wing', href: '/police' },
                { name: 'E-Learning', href: 'https://elearning.polac.edu.ng', external: true },
                { name: 'TERAS Portal', href: 'https://teras.ng/', external: true },
                { name: 'Latest News', href: '/news' },
                { name: 'Admissions', href: '/portal/login' }
              ].map((item) => (
                <li key={item.name}>
                  {item.external ? (
                    <a 
                      href={item.href} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="hover:text-police-gold flex items-center gap-2 group transition-all"
                    >
                      <div className="w-1.5 h-1.5 bg-police-gold rounded-full scale-0 group-hover:scale-100 transition-transform"></div>
                      {item.name}
                    </a>
                  ) : (
                    <Link to={item.href} className="hover:text-police-gold flex items-center gap-2 group transition-all">
                      <div className="w-1.5 h-1.5 bg-police-gold rounded-full scale-0 group-hover:scale-100 transition-transform"></div>
                      {item.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-10">Academic Links</h4>
            <ul className="space-y-5 text-sm font-bold">
              {[
                'Faculty of Science',
                'Faculty of Law',
                'Faculty of Humanities',
                'Social & Management Sciences',
                'Postgraduate School',
                'Academy Library'
              ].map((item) => (
                <li key={item}>
                  <Link to="/academic" className="hover:text-police-gold flex items-center gap-2 group transition-all">
                    <div className="w-1.5 h-1.5 bg-police-gold rounded-full scale-0 group-hover:scale-100 transition-transform"></div>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-10">Contact Details</h4>
            <ul className="space-y-6 text-sm">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-police-gold" />
                </div>
                <div>
                  <p className="text-white font-bold mb-1">Email Address</p>
                  <p className="text-xs">info@polac.edu.ng</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-police-gold" />
                </div>
                <div>
                  <p className="text-white font-bold mb-1">Phone Number</p>
                  <p className="text-xs">+234 800 POLAC HELP</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-police-gold" />
                </div>
                <div>
                  <p className="text-white font-bold mb-1">Location</p>
                  <p className="text-xs">Wudil, Kano State, Nigeria</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-widest">
          <div className="flex flex-col gap-2">
            <p>&copy; {new Date().getFullYear()} Nigeria Police Academy, Wudil. All rights reserved.</p>
            <p className="text-police-gold/80">Contributors: Cadet Abdurrahman Muhammad Bello and Cadet Yakubu Samuel</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const PublicLayout = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-police-gold selection:text-police-blue">
      <ScrollToTop />
      <header>
        <TopBar />
        <Navbar />
      </header>
      <main className="grow">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};
