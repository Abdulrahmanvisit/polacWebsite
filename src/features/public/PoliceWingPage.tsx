import React from 'react';
import { Shield, Target, Award, Users, BookOpen, Scale, Zap, Microscope, CheckCircle2, ChevronRight, Mail, Phone, MapPin, Globe, Briefcase, GraduationCap, Dumbbell, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

const DepartmentCard = ({ 
  name, 
  code, 
  hod, 
  overview, 
  goals, 
  areas, 
  achievements, 
  contributions,
  responsibilities,
  index 
}: { 
  name: string, 
  code: string, 
  hod: { name: string, rank: string, image: string, bio?: string, achievements?: string[] }, 
  overview: string, 
  goals: string[], 
  areas?: string[],
  achievements?: string[],
  contributions?: string[],
  responsibilities?: string[],
  index: number 
}) => (
  <motion.div 
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, delay: index * 0.1 }}
    className="mb-32"
  >
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      {/* Sidebar Info */}
      <div className="lg:col-span-4 space-y-8">
        <div className="sticky top-32">
          <div className="bg-police-blue rounded-[40px] p-10 text-white shadow-2xl shadow-police-blue/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
            <div className="relative z-10">
              <div className="inline-block px-4 py-1 bg-police-gold text-police-blue text-[10px] font-black uppercase tracking-[0.3em] rounded-full mb-6">
                {code}
              </div>
              <h3 className="text-4xl font-display font-bold leading-tight mb-6 tracking-tighter">
                {name}
              </h3>
              <div className="h-1.5 w-16 bg-police-gold rounded-full mb-8"></div>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-police-gold/30 flex-shrink-0">
                    <img src={hod.image} alt={hod.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" loading="lazy" decoding="async" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-police-gold uppercase tracking-widest mb-1">Head of Dept</p>
                    <p className="text-lg font-bold leading-tight">{hod.name}</p>
                    <p className="text-xs text-blue-200/70 font-medium">{hod.rank}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {goals && (
            <div className="mt-8 bg-white rounded-[40px] p-10 border border-slate-100 shadow-sm">
              <h4 className="text-[10px] font-black text-police-blue uppercase tracking-[0.4em] mb-8">Department Goals</h4>
              <div className="space-y-4">
                {goals.map((goal, i) => (
                  <div key={i} className="flex items-start gap-4 group">
                    <div className="w-6 h-6 bg-blue-50 rounded-lg flex items-center justify-center text-police-blue flex-shrink-0 group-hover:bg-police-blue group-hover:text-white transition-colors">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <p className="text-sm text-slate-600 font-medium leading-relaxed">{goal}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:col-span-8 space-y-12">
        <section className="bg-white rounded-[48px] p-10 md:p-16 border border-slate-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-6 mb-10">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-police-blue">
                <BookOpen className="w-6 h-6" />
              </div>
              <h4 className="text-3xl font-display font-bold text-police-blue tracking-tight">Department Overview</h4>
            </div>
            <p className="text-slate-600 text-lg leading-relaxed font-medium mb-12">
              {overview}
            </p>

            {areas && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {areas.map((area, i) => (
                  <div key={i} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex items-center gap-4 group hover:bg-white hover:shadow-md transition-all">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-police-gold shadow-sm group-hover:bg-police-blue group-hover:text-white transition-all">
                      <ChevronRight className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-bold text-slate-800 tracking-tight">{area}</span>
                  </div>
                ))}
              </div>
            )}

            {responsibilities && (
              <div className="mt-12">
                <h5 className="text-[10px] font-black text-police-gold uppercase tracking-[0.4em] mb-8">Titles & Responsibilities</h5>
                <div className="grid grid-cols-1 gap-4">
                  {responsibilities.map((resp, i) => (
                    <div key={i} className="flex items-center p-5 bg-slate-50 border border-slate-100 rounded-[24px] group transition-all">
                      <div className="w-2 h-2 bg-police-gold rounded-full mr-4"></div>
                      <span className="text-sm font-bold text-slate-700">{resp}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {hod.bio && (
          <section className="bg-slate-900 rounded-[48px] p-10 md:p-16 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-6 mb-10">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-police-gold">
                  <Award className="w-6 h-6" />
                </div>
                <h4 className="text-3xl font-display font-bold tracking-tight">Biography & Achievements</h4>
              </div>
              <p className="text-slate-300 text-base leading-relaxed mb-10 italic font-serif">
                "{hod.bio}"
              </p>
              
              {achievements && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                  {achievements.map((ach, i) => (
                    <div key={i} className="flex items-start gap-4 p-6 bg-white/5 rounded-3xl border border-white/10">
                      <div className="w-8 h-8 bg-police-gold/20 rounded-xl flex items-center justify-center text-police-gold flex-shrink-0">
                        <Zap className="w-4 h-4" />
                      </div>
                      <p className="text-sm text-slate-300 font-medium leading-relaxed">{ach}</p>
                    </div>
                  ))}
                </div>
              )}

              {contributions && (
                <div className="mt-12 p-8 bg-police-gold/10 rounded-[32px] border border-police-gold/20">
                  <h5 className="text-[10px] font-black text-police-gold uppercase tracking-[0.4em] mb-6">Contributions to the Academy</h5>
                  <ul className="space-y-4">
                    {contributions.map((cont, i) => (
                      <li key={i} className="flex items-center gap-4 text-sm font-bold text-blue-100">
                        <div className="w-1.5 h-1.5 bg-police-gold rounded-full"></div>
                        {cont}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  </motion.div>
);

export const PoliceWingPage = () => {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const slides = [
    {
      url: "https://picsum.photos/seed/police-wing-1/1920/1080",
      caption: "Tactical Excellence"
    },
    {
      url: "https://picsum.photos/seed/police-wing-2/1920/1080",
      caption: "Professional Discipline"
    },
    {
      url: "https://picsum.photos/seed/police-wing-3/1920/1080",
      caption: "Operational Readiness"
    }
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  interface DeptData {
    name: string;
    code: string;
    hod: { name: string; rank: string; image: string; bio?: string; achievements?: string[] };
    overview: string;
    goals: string[];
    areas?: string[];
    achievements?: string[];
    contributions?: string[];
    responsibilities?: string[];
  }

  const departments: DeptData[] = [
    {
      name: "Legal Studies",
      code: "LGS",
      hod: {
        name: "ACP Funke",
        rank: "Assistant Commissioner of Police",
        image: "https://picsum.photos/seed/hod-funke/400/400",
        bio: "ACP Funke is a distinguished legal expert within the Nigeria Police Force, dedicated to integrating human rights and legal excellence into modern policing training.",
        achievements: [
          "Developed modern legal curriculum for cadet training",
          "Recognized for excellence in legal research and police ethics",
          "Pioneered human rights awareness programs within the academy"
        ]
      },
      overview: "The Legal Studies Department (LGS) provides cadets with essential knowledge of law and legal procedures relevant to policing. It ensures that cadets understand criminal law, constitutional law, evidence, procedure, and human rights in policing.",
      goals: [
        "Equip cadets with strong legal knowledge",
        "Promote lawful and ethical policing",
        "Ensure officers understand citizens' rights and the rule of law",
        "Prepare cadets to properly apply legal procedures in investigations"
      ],
      areas: [
        "Criminal Law",
        "Constitutional Law",
        "Evidence and Procedure",
        "Human Rights in Policing",
        "Legal Responsibilities of Police Officers"
      ]
    },
    {
      name: "Liberal Studies",
      code: "LBS",
      hod: {
        name: "ACP Godwin Onah",
        rank: "Assistant Commissioner of Police",
        image: "https://picsum.photos/seed/hod-onah/400/400",
        bio: "ACP Godwin Onah is a multi-faceted leader serving as the Head of Liberal Studies, Director of Sports, and Officer in Charge of the Cadet Anti-Drug Taskforce.",
        achievements: [
          "Strengthened academy sports programs",
          "Improved cadet physical fitness and competition levels",
          "Introduced successful anti-drug awareness initiatives",
          "Appointed to Cadet Anti-Drug Taskforce by the Commandant in 2025"
        ]
      },
      overview: "The Liberal Studies Department focuses on developing cadets beyond operational policing by providing education in leadership, ethics, communication skills, civic responsibility, and social awareness.",
      goals: [
        "Develop disciplined and responsible police officers",
        "Promote leadership and character development",
        "Improve communication and interpersonal skills among cadets",
        "Build officers capable of serving diverse communities"
      ],
      responsibilities: [
        "Head, Liberal Studies Department",
        "Director of Sports, Nigeria Police Academy",
        "Officer in Charge, Cadet Anti-Drug Taskforce",
        "Senior Police Training Officer"
      ],
      contributions: [
        "Sports programs have been strengthened",
        "Cadet physical fitness and competition improved",
        "Anti-drug awareness initiatives introduced among cadets"
      ],
      areas: [
        "Leadership and Ethics",
        "Communication Skills",
        "Civic Responsibility",
        "Social Awareness",
        "National Values"
      ]
    },
    {
      name: "Field Studies",
      code: "FLS",
      hod: {
        name: "DCP Jamal",
        rank: "Deputy Commissioner of Police",
        image: "https://picsum.photos/seed/hod-jamal/400/400",
        bio: "DCP Jamal is a seasoned operational commander with extensive experience in tactical training and field operations across Nigeria.",
        achievements: [
          "Led multiple successful tactical operations",
          "Expert in weapons handling and safety training",
          "Modernized the academy's obstacle course and endurance training"
        ]
      },
      overview: "The Field Studies Department is responsible for the practical and tactical training of cadets. This department prepares cadets for real operational police duties through intensive field training.",
      goals: [
        "Develop physically and mentally strong police officers",
        "Prepare cadets for operational police environments",
        "Build teamwork, endurance, and discipline",
        "Train cadets in safe and effective use of police equipment"
      ],
      areas: [
        "Drill and Parade Training",
        "Tactical Movement and Operations",
        "Weapons Handling and Safety",
        "Physical Endurance Training",
        "Obstacle Course Training",
        "Field Discipline and Command Structure"
      ]
    },
    {
      name: "Police Professional Studies",
      code: "PPS",
      hod: {
        name: "TBD",
        rank: "Head of Department",
        image: "https://picsum.photos/seed/hod-pps/400/400"
      },
      overview: "Police Professional Studies focuses on core policing principles and professional conduct, ensuring cadets are grounded in the ethics and administration of the force.",
      goals: [
        "Instill professional ethics and conduct",
        "Master police administration and leadership",
        "Develop community policing strategies",
        "Master modern investigation techniques"
      ],
      areas: [
        "Police Ethics",
        "Police Administration",
        "Community Policing",
        "Investigation Techniques",
        "Police Leadership"
      ]
    },
    {
      name: "Intelligence & Security Studies",
      code: "ISS",
      hod: {
        name: "TBD",
        rank: "Head of Department",
        image: "https://picsum.photos/seed/hod-iss/400/400"
      },
      overview: "The Intelligence and Security Studies Department trains cadets in intelligence gathering, analysis, and national security operations to face modern security threats.",
      goals: [
        "Master intelligence gathering techniques",
        "Develop security risk analysis capabilities",
        "Understand national security strategy",
        "Improve information management skills"
      ],
      areas: [
        "Intelligence Gathering Techniques",
        "Security Risk Analysis",
        "Counter-crime Intelligence",
        "National Security Strategy",
        "Information Management"
      ]
    }
  ];

  return (
    <div className="bg-[#fcfcfd] min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center bg-police-blue overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-police-blue/60 z-10"></div>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="absolute inset-0"
              style={{ willChange: 'opacity, transform' }}
            >
              <img 
                src={slides[currentSlide].url} 
                alt={slides[currentSlide].caption} 
                className="w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
                decoding="async"
              />
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 py-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-4 px-6 py-2 bg-police-red/20 backdrop-blur-md border border-police-red/30 rounded-full mb-10">
              <span className="w-2 h-2 bg-police-red rounded-full animate-pulse"></span>
              <span className="text-police-red text-[10px] font-black uppercase tracking-[0.5em]">Professional Training</span>
            </div>
            <h1 className="text-6xl md:text-9xl font-display font-bold text-white mb-10 leading-[0.8] tracking-tighter">
              THE <br /> <span className="text-police-red">POLICE</span> <br /> WING
            </h1>
            <p className="text-2xl md:text-3xl text-blue-100/80 max-w-2xl leading-relaxed font-serif italic border-l-4 border-police-red pl-8 py-2">
              "Shaping the professional competence of cadets through rigorous tactical, legal, and ethical training."
            </p>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-0 right-0 w-full lg:w-1/3 bg-police-red p-12 md:p-20 z-40 hidden lg:block">
          <div className="grid grid-cols-2 gap-12">
            <div>
              <p className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-2">Departments</p>
              <p className="text-5xl font-display font-bold text-white">05</p>
            </div>
            <div>
              <p className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-2">Tactical Units</p>
              <p className="text-5xl font-display font-bold text-white">12+</p>
            </div>
            <div>
              <p className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-2">Training Fields</p>
              <p className="text-5xl font-display font-bold text-white">08</p>
            </div>
            <div>
              <p className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-2">Instructors</p>
              <p className="text-5xl font-display font-bold text-white">45+</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        {/* Wing Leadership Section */}
        <section className="mb-48">
          <div className="bg-white rounded-[64px] p-12 md:p-24 border border-slate-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-police-red/5 rounded-full -mr-48 -mt-48"></div>
            <div className="relative z-10">
              <div className="flex flex-col lg:flex-row gap-16 items-center">
                <div className="w-full lg:w-1/3">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-police-red rounded-[48px] rotate-3 group-hover:rotate-0 transition-transform duration-500"></div>
                    <div className="relative rounded-[48px] overflow-hidden aspect-[3/4] shadow-2xl">
                      <img 
                        src="https://picsum.photos/seed/cp-police-wing/800/1000" 
                        alt="Commissioner of Police" 
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </div>
                <div className="w-full lg:w-2/3 space-y-8">
                  <div className="inline-flex items-center gap-4 px-6 py-2 bg-police-red text-white text-[10px] font-black uppercase tracking-[0.5em] rounded-full shadow-xl shadow-police-red/20">
                    <Shield className="w-4 h-4 text-police-gold" />
                    Wing Command
                  </div>
                  <h2 className="text-5xl md:text-7xl font-display font-bold text-police-blue leading-[0.9] tracking-tighter">
                    Head of the <br /> <span className="text-police-red">Police Wing</span>
                  </h2>
                  <div className="space-y-6">
                    <h3 className="text-3xl font-display font-bold text-police-blue">Commissioner of Police</h3>
                    <p className="text-xl text-slate-600 leading-relaxed font-medium">
                      The Police Wing is under the direct command and leadership of the <span className="text-police-red font-bold">Commissioner of Police (CP)</span>. 
                      As the administrative and operational head, the CP oversees all professional training, discipline, and tactical development within the wing.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
                      <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                        <p className="text-[10px] font-black text-police-red uppercase tracking-widest mb-2">Primary Role</p>
                        <p className="text-sm font-bold text-police-blue">Strategic Command & Oversight</p>
                      </div>
                      <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                        <p className="text-[10px] font-black text-police-red uppercase tracking-widest mb-2">Responsibility</p>
                        <p className="text-sm font-bold text-police-blue">Professional Standards & Discipline</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Departments Section */}
        <div className="mb-48">
          <div className="text-center mb-32">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-police-red font-black text-xs uppercase tracking-[0.6em] mb-8 block"
            >
              Professional Structure
            </motion.span>
            <h2 className="text-6xl md:text-9xl font-display font-bold text-police-blue mb-10 tracking-tighter leading-[0.8]">Police <br /> Departments</h2>
            <div className="w-24 h-2 bg-police-red mx-auto rounded-full mb-10"></div>
            <p className="text-slate-500 max-w-2xl mx-auto text-xl leading-relaxed font-serif italic">
              "The pillars of professional policing, providing specialized tactical and theoretical training."
            </p>
          </div>
          
          <div className="space-y-48">
            {departments.map((dept, i) => (
              <React.Fragment key={i}>
                <DepartmentCard 
                  index={i}
                  name={dept.name}
                  code={dept.code}
                  hod={dept.hod}
                  overview={dept.overview}
                  goals={dept.goals}
                  areas={dept.areas}
                  achievements={dept.achievements}
                  contributions={dept.contributions}
                  responsibilities={dept.responsibilities}
                />
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="bg-police-blue rounded-[80px] p-12 md:p-32 text-white relative overflow-hidden shadow-2xl shadow-police-blue/40"
        >
          <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-police-red/10 rounded-full blur-3xl"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
            <div className="space-y-12">
              <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center border border-white/20">
                <Shield className="w-10 h-10 text-police-red" />
              </div>
              <h2 className="text-5xl md:text-7xl font-display font-bold mb-8 leading-[0.9] tracking-tighter">Benefits of <br /> <span className="text-police-red">Police Wing</span> Training</h2>
              <p className="text-blue-100/80 text-xl leading-relaxed font-serif italic max-w-xl">
                "The Police Wing plays a vital role in shaping the professional competence of cadets, ensuring graduates are prepared for the complexities of national security."
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                {[
                  'Professionally Trained Officers',
                  'Legally Knowledgeable',
                  'Physically & Mentally Prepared',
                  'Ethical & Disciplined Leaders',
                  'National Security Experts',
                  'Community Protection Ready'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="w-8 h-8 bg-police-red/20 rounded-full flex items-center justify-center group-hover:bg-police-red transition-colors duration-500">
                      <CheckCircle2 className="w-5 h-5 text-police-red group-hover:text-police-blue transition-colors" />
                    </div>
                    <span className="font-bold text-base tracking-tight">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-[64px] overflow-hidden shadow-2xl h-[500px] md:h-[700px] transform lg:rotate-3 hover:rotate-0 transition-transform duration-1000">
                <img 
                  src="https://picsum.photos/seed/police-benefits/1000/1400" 
                  alt="Police Training" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-police-red p-10 rounded-[40px] shadow-2xl hidden md:block">
                <p className="text-white text-5xl font-display font-bold">100%</p>
                <p className="text-white/60 text-[10px] font-black uppercase tracking-widest">Operational Readiness</p>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};
