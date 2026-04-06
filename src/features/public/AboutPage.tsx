import React from "react";
import {
  Shield,
  Target,
  Award,
  Users,
  MapPin,
  CheckCircle2,
  Eye,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../lib/utils";

const HistorySection = () => (
  <section className="mb-24">
    <div className="bg-white rounded-[48px] p-8 md:p-16 border border-blue-100 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-police-blue/5 rounded-full -mr-48 -mt-48"></div>
      <div className="relative z-10">
        <div className="inline-flex items-center gap-4 px-6 py-2 bg-police-blue text-white text-[10px] font-black uppercase tracking-[0.5em] rounded-full mb-10 shadow-xl shadow-police-blue/20">
          <Shield className="w-4 h-4 text-police-gold" />
          Our Heritage
        </div>
        <h2 className="text-4xl md:text-6xl font-display font-bold text-police-blue mb-12 leading-[0.9] tracking-tighter">
          History of the <br />{" "}
          <span className="text-police-gold">Academy</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8 text-slate-600 text-base md:text-lg leading-relaxed font-medium">
            <p className="text-xl md:text-2xl text-police-blue font-display font-bold italic border-l-4 border-police-gold pl-8">
              Welcome to Nigeria Police Academy, Wudil: A journey of excellence
              that began in the early 80s.
            </p>
            <p>
              The origin of the Nigeria Police Academy dates back to 1981 when
              the Government of Nigeria requested the British Government to
              assess the training needs of the Nigerian Police. This led to the
              Pacy Report of 1982, which became the blueprint for the future
              training needs of the Nigeria Police Force.
            </p>
            <p>
              The Academy officially took off in 1988 at two temporary campuses:
              the Police Training School Challawa, Kano (for Cadet Inspectors)
              and the Police College Kaduna (for Cadet ASPs).
            </p>
          </div>
          <div className="space-y-8 text-slate-600 text-base md:text-lg leading-relaxed">
            <p>
              On April 2nd, 1996, the two campuses were merged and relocated to
              the permanent site in Wudil, Kano. It was formally commissioned by
              the then Head of State, General Sani Abacha, with the vision of
              becoming a degree-awarding institution.
            </p>
            <div className="p-8 md:p-10 bg-police-blue rounded-[40px] text-white shadow-2xl shadow-police-blue/20">
              <h4 className="text-police-gold font-black text-xs uppercase tracking-widest mb-4">
                The Turning Point
              </h4>
              <p className="text-blue-100 leading-relaxed">
                In 2012, the Federal Government upgraded the Academy to a
                degree-awarding institution. The NUC recognized it as the 37th
                Federal University and the 124th University in Nigeria. Academic
                activities commenced in September 2012.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const AboutPage = () => {
  const [currentImage, setCurrentImage] = React.useState(0);

  const slides = [
    {
      url: "https://res.cloudinary.com/dvzlkdfxn/image/upload/v1773152153/hero1_tbn2u4.jpg",
      caption: "Academic Excellence",
    },
    {
      url: "https://res.cloudinary.com/dvzlkdfxn/image/upload/v1773157318/commandant4_urzxpx.jpg",
      caption: "Professional Discipline",
    },
    {
      url: "https://res.cloudinary.com/dvzlkdfxn/image/upload/v1773156696/commandant2_bstxob.jpg",
      caption: "Modern Policing",
    },
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="bg-blue-50/30">
      {/* Hero */}
      <div className="bg-police-blue min-h-[60vh] flex items-center text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-police-blue/60 z-10"></div>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImage}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="absolute inset-0"
              style={{ willChange: "opacity, transform" }}
            >
              <img
                src={slides[currentImage].url}
                alt={slides[currentImage].caption}
                className="w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
                decoding="async"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 0.8, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-police-gold/20 backdrop-blur-md border border-police-gold/30 rounded-full mb-8">
              <span className="w-2 h-2 bg-police-gold rounded-full animate-pulse"></span>
              <span className="text-police-gold text-[10px] font-black uppercase tracking-[0.5em]">
                Institutional Profile
              </span>
            </div>
            <h1 className="text-5xl md:text-8xl font-display font-bold mb-8 leading-[0.9] tracking-tighter">
              About the <br /> <span className="text-police-gold">Academy</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100/80 max-w-2xl leading-relaxed font-serif italic border-l-4 border-police-gold pl-8 py-2">
              A premier institution dedicated to producing high-quality police
              officers with sound academic backgrounds and professional
              discipline.
            </p>
          </motion.div>
        </div>

        {/* Slide Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-3">
          {slides.map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-1 transition-all duration-500 rounded-full",
                currentImage === i ? "w-12 bg-police-gold" : "w-4 bg-white/30",
              )}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        {/* History Section */}
        <HistorySection />

        {/* Mission, Vision & Philosophy */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-blue-100">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
              <Target className="w-6 h-6 text-police-blue" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-police-blue">
              Our Mission
            </h3>
            <p className="text-slate-600 leading-relaxed text-sm">
              To produce the ideal superior Police officer who is equipped with
              knowledge and skills to face challenges of policing in an
              increasingly complex Nigerian society and a technologically
              sophisticated world.
            </p>
          </div>
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-blue-100">
            <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center mb-6">
              <Eye className="w-6 h-6 text-police-gold" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-police-blue">
              Our Vision
            </h3>
            <p className="text-slate-600 leading-relaxed text-sm">
              A model security training institution, internationally respected
              for the quality and efficiency of its training and the excellence
              of its academic standards.
            </p>
          </div>
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-blue-100">
            <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-6">
              <Shield className="w-6 h-6 text-police-red" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-police-blue">
              Our Philosophy
            </h3>
            <p className="text-slate-600 leading-relaxed text-sm italic">
              A highly Reformed, Mobile, Innovative, Efficient and Civil
              Police.
            </p>
          </div>
        </div>

        {/* Aims & Objectives */}
        <div className="mb-24">
          <div className="bg-white rounded-[48px] p-8 md:p-16 border border-blue-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-police-blue text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-full mb-8">
                Institutional Goals
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-police-blue mb-12 tracking-tight">
                Aims & Objectives
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-police-blue">
                    <Users className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold text-police-blue">
                    Manpower Production
                  </h4>
                  <p className="text-slate-600 leading-relaxed">
                    To provide an institution capable of producing qualitative
                    manpower especially at the ASP and Inspectorate cadre, in
                    order to meet up with the middle level manpower requirements
                    of the Nigeria Police Force.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-police-blue">
                    <Award className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold text-police-blue">
                    Professional Standards
                  </h4>
                  <p className="text-slate-600 leading-relaxed">
                    To equip trainees with competences backed by sound academic
                    background, high professional and moral standards for
                    effective law enforcement and selfless service to the
                    Nation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="text-center mb-24">
          <h2 className="text-3xl font-display font-bold text-police-blue mb-12">
            Our Core Values
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: "Integrity", icon: Award },
              { name: "Discipline", icon: Shield },
              { name: "Service", icon: Users },
              { name: "Excellence", icon: Target },
            ].map((value, i) => (
              <div key={i} className="group">
                <div className="w-20 h-20 mx-auto bg-white rounded-2xl shadow-sm border border-blue-100 flex items-center justify-center mb-4 group-hover:bg-police-blue group-hover:text-white transition-all duration-300">
                  <value.icon className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-police-blue">{value.name}</h4>
              </div>
            ))}
          </div>
        </div>

        {/* Location */}
        <div className="bg-police-blue rounded-3xl p-6 md:p-12 text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-display font-bold mb-6">
                Our Campus
              </h2>
              <p className="text-blue-100/80 mb-8 text-sm md:text-base">
                Located in the serene environment of Wudil, Kano State, our
                campus provides the perfect atmosphere for both academic study
                and physical training.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4 text-sm md:text-base">
                  <MapPin className="text-police-gold w-5 h-5 shrink-0" />
                  <span>Maiduguri Road, Wudil, Kano State, Nigeria</span>
                </div>
                <div className="flex items-center space-x-4 text-sm md:text-base">
                  <CheckCircle2 className="text-police-gold w-5 h-5 shrink-0" />
                  <span>1,200+ Hectares of Land</span>
                </div>
              </div>
            </div>
            <div className="h-64 md:h-96 rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d3905.223864065086!2d8.80031837356848!3d11.819588839090098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1spolac!5e0!3m2!1sen!2sng!4v1774516269642!5m2!1sen!2sng"
    className="w-full h-full border-0"
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    title="Nigeria Police Academy Map"
  ></iframe>
</div>
          </div>
        </div>
      </div>
    </div>
  );
};
