import type { ElementType } from "react";
import { useState, useEffect } from "react";
import {
  Shield,
  BookOpen,
  Users,
  Award,
  ArrowRight,
  GraduationCap,
  Building2,
  Globe2,
  Trophy,
  CheckCircle2,
  Calendar,
  MapPin,
  Target,
  Eye,
  Mail,
  AlertTriangle,
  X,
  FileText,
  UserCheck,
  Stethoscope,
  MessageSquare,
} from "lucide-react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";

const FeatureCard = ({
  icon: Icon,
  title,
  description,
  link,
  color,
}: {
  icon: ElementType;
  title: string;
  description: string;
  link: string;
  color: string;
}) => (
  <motion.div
    whileHover={{ y: -10 }}
    className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 relative overflow-hidden group"
  >
    <div
      className={cn(
        "absolute top-0 right-0 w-24 h-24 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700",
        color === "police-blue"
          ? "bg-police-blue/5"
          : color === "police-red"
            ? "bg-police-red/5"
            : "bg-emerald-600/5",
      )}
    ></div>
    <div
      className={cn(
        "w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:text-white transition-all duration-500",
        color === "police-blue"
          ? "bg-police-blue/10 text-police-blue group-hover:bg-police-blue"
          : color === "police-red"
            ? "bg-police-red/10 text-police-red group-hover:bg-police-red"
            : "bg-emerald-600/10 text-emerald-600 group-hover:bg-emerald-600",
      )}
    >
      <Icon className="w-7 h-7" />
    </div>
    <h3
      className={cn(
        "text-xl font-display font-bold mb-3",
        color === "police-blue"
          ? "text-police-blue"
          : color === "police-red"
            ? "text-police-red"
            : "text-emerald-600",
      )}
    >
      {title}
    </h3>
    <p className="text-slate-600 text-xs leading-relaxed mb-6">{description}</p>
    <Link
      to={link}
      className={cn(
        "inline-flex items-center text-[10px] font-black uppercase tracking-widest hover:gap-3 transition-all",
        color === "police-blue"
          ? "text-police-blue"
          : color === "police-red"
            ? "text-police-red"
            : "text-emerald-600",
      )}
    >
      Learn More <ArrowRight className="ml-2 w-4 h-4" />
    </Link>
  </motion.div>
);

const LatestNews = () => (
  <section className="py-24 bg-blue-50/30">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-4xl font-display font-bold text-police-blue">
          Academy News
        </h2>
        <Link to="/news" className="text-police-blue font-bold hover:underline">
          View All News
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            id: 1,
            image: "https://res.cloudinary.com/dvzlkdfxn/image/upload/v1774512457/news1_gku92b.jpg",
            category: "PRESS RELEASE",
            date: "Oct 6, 2025",
            location: "Wudil, Kano",
            title: "PSC SENDS STRONG DELEGATION TO POLAC AS SCREENING COMMENCES TODAY",
            excerpt: "Justice Galumje, DIG Lakanu Already in Wudil to Put Commission's Whistle Blowing Policy on Recruitment to Test. The Police Service Commission has sent a strong delegation to Kano to supervise the screening and processes for the 2025 Police Academy admission.",
          },
          {
            id: 2,
            image: "https://res.cloudinary.com/dvzlkdfxn/image/upload/v1773152153/hero1_tbn2u4.jpg",
            category: "ACADEMIC",
            date: "Oct 24, 2026",
            location: "Wudil, Kano",
            title: "Academy Welcomes New Intake for the 2026/2027 Session",
            excerpt: "The Commandant of the Nigeria Police Academy, Wudil, has officially welcomed the new cadets for the upcoming academic session. The intake ceremony marks the beginning of rigorous training.",
          },
          {
            id: 3,
            image: "https://res.cloudinary.com/dvzlkdfxn/image/upload/v1773152153/hero1_tbn2u4.jpg",
            category: "GRADUATION",
            date: "Nov 15, 2026",
            location: "Wudil, Knpm ano",
            title: "7th Regular Course Graduation Ceremony Announced",
            excerpt: "The Nigeria Police Academy announces the upcoming graduation ceremony for the 7th Regular Course cadets. Family members and dignitaries are invited to witness the historic event.",
          },
        ].map((news, i) => (
          <motion.article
            key={news.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group cursor-pointer bg-white rounded-4xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500"
          >
            <div className="relative h-80 overflow-hidden">
              <img
                src={news.image}
                alt={news.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute top-4 left-4 bg-police-blue text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                {news.category}
              </div>
            </div>
            <div className="p-8">
              <div className="flex items-center space-x-4 text-slate-400 text-[10px] font-black uppercase tracking-widest mb-3">
                <span className="flex items-center">
                  <Calendar className="w-3 h-3 mr-2 text-police-gold" /> {news.date}
                </span>
                <span className="flex items-center">
                  <MapPin className="w-3 h-3 mr-2 text-police-gold" /> {news.location}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-police-blue transition-colors leading-tight">
                {news.title}
              </h3>
              <p className="text-slate-500 text-sm line-clamp-2 leading-relaxed">
                {news.excerpt}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

const PPROSection = () => (
  <section className="py-16 bg-slate-50 border-y border-slate-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-sm border border-slate-100 flex flex-col md:flex-row items-center gap-10">
          <div className="w-80 h-80 md:w-96 md:h-96 rounded-4xl overflow-hidden shrink-0 border-4 border-slate-50 shadow-inner">
          <img
            src="https://res.cloudinary.com/dvzlkdfxn/image/upload/v1773219822/badge1_jlhebb.jpg"
            alt="PPRO"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="grow text-center md:text-left">
          <span className="text-police-blue font-black text-[10px] uppercase tracking-[0.4em] mb-4 block">
            Public Relations Desk
          </span>
          <h3 className="text-2xl md:text-3xl font-display font-bold text-police-blue mb-4">
            DSP Umar Musa Isa
          </h3>
          <p className="text-slate-500 font-medium text-xs uppercase tracking-widest mb-6">
            Police Public Relations Officer (PPRO)
          </p>
          <div className="prose prose-slate max-w-none text-slate-600 text-sm leading-relaxed mb-8">
            <p className="mb-4">
              A native of Borno State, DSP Isah boasts an impressive academic
              and professional background. He earned a B.Sc. in Physics from the
              Nigeria Police Academy and a Master's in Law Enforcement and
              Criminal Justice from ABU, Zaria.
            </p>
            <p className="mb-6">
              With experience spanning operational and administrative units
              across Kaduna, Yobe, and Edo states, he brings a deep
              understanding of law enforcement practices and strategic
              communication to the Academy.
            </p>

            <div className="bg-red-50 border border-red-100 rounded-2xl p-6 flex items-start gap-4 text-left">
              <AlertTriangle className="w-6 h-6 text-red-500 shrink-0 mt-1" />
              <div>
                <h4 className="text-red-600 font-black text-[10px] uppercase tracking-widest mb-2">
                  Admission Scam Warning
                </h4>
                <p className="text-red-700/80 text-xs leading-relaxed font-medium">
                  The public is hereby warned to beware of scammers claiming to
                  facilitate admission. The Academy does not authorize any
                  individual or agent to collect money for admission. Report any
                  such acts immediately to the PPRO's office.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-8">
            <a
              href="mailto:ppro@polac.edu.ng"
              className="flex items-center px-6 py-3 bg-police-blue text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-police-blue/90 transition-all"
            >
              <Mail className="w-4 h-4 mr-3" />
              Report Scam / Contact PPRO
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const HomePage = () => {
  const [showAnnouncement, setShowAnnouncement] = useState(false);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const [currentImage, setCurrentImage] = useState(0);

  const slides = [
    {
      url: "https://res.cloudinary.com/dvzlkdfxn/image/upload/v1773152453/hero6_jdf6wv.jpg",
      caption: "Rigorous Training Ground",
    },
    {
      url: "https://res.cloudinary.com/dvzlkdfxn/image/upload/v1773156696/commandant2_bstxob.jpg",
      caption: "Glorious Passout Parade",
    },
    {
      url: "https://res.cloudinary.com/dvzlkdfxn/image/upload/v1773150803/hero3_kuwzv8.jpg",
      caption: "Advanced Tactical Field",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const isAdmissionOpen = false; // change to true when admissions are open

  const admissionBanner = isAdmissionOpen
    ? {
        label: "Admissions Open: 13th Regular Course",
        wrapper: "bg-emerald-500/10 border border-emerald-500/20",
        text: "text-emerald-500",
        dot: "bg-emerald-500",
      }
    : {
        label: "Admission Closed",
        wrapper: "bg-red-50 border border-red-200",
        text: "text-red-600",
        dot: "bg-red-500",
      };

  return (
    <div className="bg-white">
      <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-police-blue">
        {/* Dynamic Background Slider */}
        <motion.div
          style={{ y: y1, opacity, willChange: "transform, opacity" }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-linear-to-b from-police-blue/40 via-police-blue/30 to-police-blue/70 z-20"></div>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImage}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <img
                src={slides[currentImage].url}
                alt={slides[currentImage].caption}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-30">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-police-gold/60 text-[10px] font-black uppercase tracking-[0.5em] whitespace-nowrap"
                >
                  {slides[currentImage].caption}
                </motion.p>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Hero Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-30 py-20">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={`inline-flex items-center gap-3 px-6 py-2 rounded-full mb-8 backdrop-blur-md ${admissionBanner.wrapper}`}
            >
              <span className={`relative flex h-3 w-3 ${admissionBanner.dot}`}>
                <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"></span>
              </span>
              <span className={`text-[10px] font-black uppercase tracking-[0.3em] ${admissionBanner.text}`}>
                {admissionBanner.label}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-display font-black text-white mb-8 leading-[0.8] tracking-tighter"
            >
              KNOWLEDGE <br /> <span className="text-police-gold">FOR</span>{" "}
              <br /> SERVICE
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-2xl text-blue-100/80 max-w-3xl mx-auto mb-12 font-medium leading-relaxed"
            >
              The Nigeria Police Academy Wudil, Kano State. <br />
              The premier degree-awarding institution for the next generation of
              law enforcement leaders.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
            >
              <Link
                to="/admissions/13th-rc"
                className="w-full sm:w-auto px-10 py-5 bg-police-gold text-police-blue font-black rounded-full hover:bg-yellow-500 hover:scale-105 transition-all shadow-2xl shadow-police-gold/20 text-sm uppercase tracking-widest"
              >
                Apply for 13th RC
              </Link>
              <button
                onClick={() => setShowAnnouncement(true)}
                className="w-full sm:w-auto px-10 py-5 bg-white/5 backdrop-blur-md text-white border border-white/10 font-black rounded-full hover:bg-white/10 transition-all text-sm uppercase tracking-widest"
              >
                See Announcement
              </button>
            </motion.div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-12 right-12 flex flex-col gap-3 z-40">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentImage(i)}
              className={cn(
                "w-1.5 transition-all duration-500 rounded-full",
                currentImage === i
                  ? "h-8 bg-police-gold"
                  : "h-3 bg-white/20 hover:bg-white/40",
              )}
            />
          ))}
        </div>
      </section>

      {/* Announcement Modal */}
      <AnimatePresence>
        {showAnnouncement && (
          <div className="fixed inset-0 z-100 flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAnnouncement(false)}
              className="absolute inset-0 bg-police-blue/90 backdrop-blur-xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-8 md:p-10 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-police-blue rounded-2xl flex items-center justify-center text-white">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold text-police-blue">
                      Screening Invitation
                    </h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      13th Regular Course
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowAnnouncement(false)}
                  className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-slate-400 hover:text-police-blue hover:border-police-blue transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="grow overflow-y-auto p-8 md:p-12">
                <div className="prose prose-slate max-w-none">
                  <h2 className="text-2xl font-display font-bold text-police-blue mb-6 text-center">
                    INVITATION OF CANDIDATES FOR THE 13th REGULAR COURSE
                    SCREENING EXERCISE
                  </h2>

                  <p className="text-slate-600 leading-relaxed mb-8">
                    All applicants for the 13th Regular Course are invited to a
                    comprehensive screening exercise, at the Nigeria Police
                    Academy, Wudil, Kano, commencing on{" "}
                    <strong>6th October, 2026</strong>.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                    {[
                      { icon: FileText, title: "CBT Examination" },
                      { icon: UserCheck, title: "Physical Features Screening" },
                      { icon: Stethoscope, title: "Medical Screening" },
                      {
                        icon: MessageSquare,
                        title: "Selection Board Interview",
                      },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100"
                      >
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-police-blue shadow-sm">
                          <item.icon className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-slate-700">
                          {item.title}
                        </span>
                      </div>
                    ))}
                  </div>

                  <h3 className="text-lg font-display font-bold text-police-blue mb-6 uppercase tracking-widest border-l-4 border-police-gold pl-4">
                    Screening Schedule
                  </h3>

                  <div className="space-y-4 mb-12">
                    {[
                      {
                        batch: "BATCH 1",
                        date: "6th Oct, 2026",
                        states:
                          "Abia, Adamawa, Akwa Ibom, Anambra, and Bauchi (Batch A) States.",
                      },
                      {
                        batch: "BATCH 2",
                        date: "7th Oct, 2026",
                        states:
                          "Bauchi (Batch B), Bayelsa, Benue, and Borno (Batch A) States.",
                      },
                      {
                        batch: "BATCH 3",
                        date: "8th Oct, 2026",
                        states:
                          "Borno (Batch B), Cross River, Delta, Ebonyi, and Edo (Batch A) States.",
                      },
                      {
                        batch: "BATCH 4",
                        date: "9th Oct, 2026",
                        states:
                          "Edo (Batch B), Ekiti, Enugu, FCT-Abuja, Gombe, Imo, and Jigawa (Batch A) States.",
                      },
                      {
                        batch: "BATCH 5",
                        date: "10th Oct, 2026",
                        states:
                          "Jigawa (Batch B), Kaduna, and Kano (Batch A) States.",
                      },
                      {
                        batch: "BATCH 6",
                        date: "11th Oct, 2026",
                        states:
                          "Kano (Batch B), Katsina, Kebbi, and Kogi (Batch A) States.",
                      },
                      {
                        batch: "BATCH 7",
                        date: "12th Oct, 2026",
                        states:
                          "Kogi (Batch B), Kwara, Lagos, Nasarawa, Niger, and Ogun (Batch A) States.",
                      },
                      {
                        batch: "BATCH 8",
                        date: "13th Oct, 2026",
                        states:
                          "Ogun (Batch B), Ondo, Osun, Oyo, and Plateau (Batch B) States.",
                      },
                      {
                        batch: "BATCH 9",
                        date: "14th Oct, 2026",
                        states:
                          "Plateau (Batch B), Rivers, Sokoto, Taraba, and Yobe (Batch A) States.",
                      },
                      {
                        batch: "BATCH 10",
                        date: "15th Oct, 2026",
                        states: "Yobe (Batch B) and Zamfara States.",
                      },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 p-4 border-b border-slate-50"
                      >
                        <span className="text-police-gold font-black text-[10px] uppercase tracking-widest w-20">
                          {item.batch}
                        </span>
                        <span className="font-bold text-police-blue w-32">
                          {item.date}
                        </span>
                        <span className="text-slate-600 text-sm grow">
                          {item.states}
                        </span>
                      </div>
                    ))}
                  </div>

                  <h3 className="text-lg font-display font-bold text-police-blue mb-6 uppercase tracking-widest border-l-4 border-police-gold pl-4">
                    Requirements for Screening
                  </h3>

                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 text-sm text-slate-600 mb-12">
                    {[
                      "Primary School Leaving Certificate",
                      "SSCE Results (WAEC, NECO, or NABTEB)",
                      "JAMB Result Slip",
                      "Birth Certificate or Declaration of Age",
                      "L.G.A. Indigene Certificate",
                      "Letter of Identification",
                      "Guarantor's Form (properly filled and signed)",
                      "Medical Certification of Fitness (from Government Hospital)",
                      "NIN Slip (National Identification Number)",
                      "Four (4) passport photographs",
                      "Application Acknowledgment Slip (from Polac Portal)",
                    ].map((req, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="bg-slate-900 rounded-3xl p-8 text-white mb-12">
                    <h4 className="text-police-gold font-black text-[10px] uppercase tracking-widest mb-4">
                      Mode of Dressing
                    </h4>
                    <p className="text-blue-100 text-lg font-medium">
                      White T-shirt on white shorts, white socks and white
                      canvass shoes.
                    </p>
                  </div>

                  <div className="bg-red-50 border border-red-100 rounded-3xl p-8">
                    <h4 className="text-red-600 font-black text-[10px] uppercase tracking-widest mb-4">
                      Important Notice
                    </h4>
                    <ul className="space-y-4 text-sm text-red-900/70">
                      <li className="flex gap-3">
                        <span className="font-black text-red-600">•</span>
                        Candidates will not be attended to before or after the
                        dates indicated against their states.
                      </li>
                      <li className="flex gap-3">
                        <span className="font-black text-red-600">•</span>
                        Refer to the Polac Admission Portal for further
                        information.
                      </li>
                      <li className="flex gap-3">
                        <span className="font-black text-red-600">•</span>
                        Beware of fake social media accounts impersonating the
                        Nigeria Police Academy.
                      </li>
                    </ul>
                  </div>

                  <div className="mt-12 text-center border-t border-slate-100 pt-12">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
                      Signed
                    </p>
                    <p className="font-display font-bold text-police-blue text-lg">
                      BARR. EKPERE FIDELIS EZEUGWU
                    </p>
                    <p className="text-slate-500 text-xs font-medium uppercase tracking-widest">
                      Registrar, Nigeria Police Academy
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Stats Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Active Cadets", value: "5,000+", icon: Users },
              { label: "Degree Programs", value: "15+", icon: GraduationCap },
              { label: "Faculties", value: "4", icon: Building2 },
              {
                label: "Accreditation",
                value: "100%",
                icon: Trophy,
                gold: true,
              },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div
                  className={cn(
                    "w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 shadow-lg",
                    stat.gold
                      ? "bg-police-gold text-police-blue"
                      : "bg-white text-police-blue border border-slate-100",
                  )}
                >
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-3xl md:text-4xl font-display font-black text-police-blue mb-1">
                  {stat.value}
                </div>
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Commandant's Message */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-police-gold/10 rounded-full blur-3xl"></div>
              <div className="relative p-2 bg-linear-to-br from-police-gold via-emerald-600 to-police-blue rounded-2xl shadow-2xl">
                <div className="bg-white p-4 rounded-xl">
                  <div className="relative aspect-3/4 overflow-hidden rounded-lg border-4 border-police-blue/10">
                    <img
                      src="https://res.cloudinary.com/dvzlkdfxn/image/upload/v1773152750/commandant_pic_jjrosi.jpg"
                      alt="AIG P.A. Atayero"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="mt-6 text-center space-y-2">
                    <h3 className="text-2xl font-display font-black text-police-blue tracking-tighter uppercase">
                      AIG P.A. Atayero,{" "}
                      <span className="text-sm font-bold lowercase">
                        MSc, MBA, psc
                      </span>
                    </h3>
                    <div className="h-px w-12 bg-police-gold mx-auto"></div>
                    <p className="text-emerald-700 font-black text-[10px] uppercase tracking-[0.2em]">
                      Commandant Nigeria Police Academy
                    </p>
                    <p className="text-slate-400 font-bold text-[9px] uppercase tracking-widest">
                      Wudil, Kano
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-police-blue font-black text-xs uppercase tracking-[0.4em] mb-6 block">
                Leadership Profile
              </span>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-police-blue mb-8 leading-tight">
                Institutional{" "}
                <span className="text-police-gold">Leadership</span>
              </h2>
              <div className="space-y-6 text-slate-700 text-lg leading-relaxed">
                <p>
                  AIG Patrick Adedeji Atayero, the 24th Commandant of the
                  Nigeria Police Academy, is a distinguished officer and a
                  dedicated scholar. He holds a Bachelor's Degree in
                  Biochemistry from the prestigious Obafemi Awolowo University,
                  Ile-Ife.
                </p>
                <p>
                  Furthering his academic excellence, he acquired a Master's
                  degree in Business Administration from the University of
                  Phoenix, Arizona, USA. His leadership is marked by a
                  commitment to academic rigor and professional integrity.
                </p>
              </div>
              <div className="mt-12 flex flex-wrap gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-police-blue/5 rounded-2xl flex items-center justify-center text-police-blue">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                      Training
                    </p>
                    <p className="text-sm font-bold text-police-blue">
                      Excellence
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-police-blue/5 rounded-2xl flex items-center justify-center text-police-blue">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                      National
                    </p>
                    <p className="text-sm font-bold text-police-blue">
                      Service
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-24 bg-police-blue relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full `bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))]` from-white via-transparent to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-xl p-10 rounded-4xl border border-white/10"
            >
              <div className="w-14 h-14 bg-police-gold/20 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-police-gold" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-4">
                Our Mission
              </h3>
              <p className="text-blue-100/70 text-sm leading-relaxed">
                To produce the ideal superior Police officer who is equipped
                with knowledge and skills to face challenges of policing in an
                increasingly complex Nigerian society.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white/5 backdrop-blur-xl p-10 rounded-4xl border border-white/10"
            >
              <div className="w-14 h-14 bg-police-gold/20 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-police-gold" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-4">
                Our Vision
              </h3>
              <p className="text-blue-100/70 text-sm leading-relaxed">
                A model security training institution, internationally respected
                for the quality and efficiency of its training and the
                excellence of its academic standards.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white/5 backdrop-blur-xl p-10 rounded-4xl border border-white/10"
            >
              <div className="w-14 h-14 bg-police-gold/20 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-police-gold" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-4">
                Our Philosophy
              </h3>
              <p className="text-blue-100/70 text-sm leading-relaxed italic">
                A highly Reformed, Mobile, Innovative, Efficient and Civil
                Police.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-police-blue font-black text-xs uppercase tracking-[0.4em] mb-4 block"
            >
              Core Pillars
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-display font-bold text-slate-900"
            >
              Excellence in <span className="text-police-gold">Training</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <FeatureCard
              icon={BookOpen}
              title="Academic Wing"
              description="Rigorous degree programs across Sciences, Law, and Social Sciences designed to build intellectual capacity."
              link="/academic"
              color="police-blue"
            />
            <FeatureCard
              icon={Shield}
              title="Police Wing"
              description="Comprehensive police training focused on discipline, tactical skills, and modern law enforcement ethics."
              link="/police"
              color="police-red"
            />
            <FeatureCard
              icon={Globe2}
              title="Global Standards"
              description="Our curriculum and training methods are aligned with international best practices in policing and education."
              link="/about"
              color="emerald-600"
            />
          </div>
        </div>
      </section>

      <LatestNews />
      <PPROSection />
    </div>
  );
};
