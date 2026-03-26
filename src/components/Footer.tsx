import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export const Footer = () => {
  return (
    <footer className="bg-police-blue text-white/70 pt-24 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-4">
              <img
                src="https://res.cloudinary.com/dvzlkdfxn/image/upload/v1773217976/polac_logo_szzitm.jpg"
                alt="Nigeria Police Academy Badge"
                className="w-16 h-16 rounded-full object-cover border-4 border-police-gold shadow-xl shadow-police-gold/30"
              />
              <div className="flex flex-col">
                <span className="font-display font-black text-xl text-white">
                  POLAC
                </span>
                <span className="text-[9px] uppercase tracking-widest text-police-gold">
                  Nigeria Police Academy
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed font-medium">
              The Nigeria Police Academy, Wudil, is a premier degree-awarding
              institution dedicated to producing high-quality police officers
              with sound academic backgrounds.
            </p>
            <div className="space-y-4">
              <h4 className="text-white font-black text-[10px] uppercase tracking-[0.3em]">
                Connect with us
              </h4>
              <div className="flex flex-col gap-3">
                {/* Facebook */}
                <a
                  href="https://www.facebook.com/NigeriaPoliceAcademyWudil/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-police-gold group-hover:text-police-blue transition-all">
                    <FaFacebook className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">
                      Facebook
                    </span>
                    <span className="text-[10px] text-white/50">
                      @NigeriaPoliceAcademy
                    </span>
                  </div>
                </a>

                {/* Twitter / X */}
                <a
                  href="https://twitter.com/POLAC_Wudil"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-police-gold group-hover:text-police-blue transition-all">
                    <FaXTwitter className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">
                      Twitter / X
                    </span>
                    <span className="text-[10px] text-white/50">
                      @POLAC_Wudil
                    </span>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/polac_official/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-police-gold group-hover:text-police-blue transition-all">
                    <FaInstagram className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">
                      Instagram
                    </span>
                    <span className="text-[10px] text-white/50">
                      @polac_official
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-10">
              Quick Navigation
            </h4>
            <ul className="space-y-5 text-sm font-bold">
              {[
                { name: "About POLAC", href: "/about" },
                { name: "Academic Wing", href: "/academic" },
                { name: "Police Wing", href: "/police" },
                {
                  name: "E-Learning",
                  href: "https://elearning.polac.edu.ng",
                  external: true,
                },
                {
                  name: "TERAS Portal",
                  href: "https://teras.ng/",
                  external: true,
                },
                { name: "Latest News", href: "/news" },
                { name: "Admissions", href: "/portal/login" },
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
                    <Link
                      to={item.href}
                      className="hover:text-police-gold flex items-center gap-2 group transition-all"
                    >
                      <div className="w-1.5 h-1.5 bg-police-gold rounded-full scale-0 group-hover:scale-100 transition-transform"></div>
                      {item.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Academic Links */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-10">
              Academic Links
            </h4>
            <ul className="space-y-5 text-sm font-bold">
              {[
                "Faculty of Science",
                "Faculty of Law",
                "Faculty of Humanities",
                "Social & Management Sciences",
                "Postgraduate School",
                "Academy Library",
              ].map((item) => (
                <li key={item}>
                  <Link
                    to="/academic"
                    className="hover:text-police-gold flex items-center gap-2 group transition-all"
                  >
                    <div className="w-1.5 h-1.5 bg-police-gold rounded-full scale-0 group-hover:scale-100 transition-transform"></div>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-10">
              Contact Details
            </h4>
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

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-widest">
          <div className="flex flex-col gap-2">
            <p>
              &copy; {new Date().getFullYear()} Nigeria Police Academy, Wudil.
              All rights reserved.
            </p>
            <p className="text-police-gold/80">
              Contributors: Cadet Abdurrahman Muhammad Bello and Cadet Yakubu Samuel
            </p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
