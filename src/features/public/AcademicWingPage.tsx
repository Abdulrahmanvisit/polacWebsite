import React from 'react';
import { BookOpen, Users, Award, GraduationCap, Library, UserCircle, Mail, Phone, MapPin, ChevronRight, CheckCircle2, Shield, Globe, Microscope, Zap, Target, Scale, Briefcase } from 'lucide-react';
import { motion } from 'motion/react';

const DeanProfile = ({ name, bio, image, email }: { name: string, bio: string, image: string, email: string }) => (
  <div className="bg-white rounded-[40px] p-10 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group">
    <div className="flex flex-col md:flex-row gap-10 items-center md:items-start">
      <motion.div 
        whileHover={{ scale: 1.02 }}
        className="w-32 h-32 md:w-48 md:h-48 rounded-4xl overflow-hidden shrink-0 border-8 border-slate-50 shadow-inner relative"
      >
        <img src={image} alt={name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-police-blue/10 group-hover:bg-transparent transition-colors"></div>
      </motion.div>
      <div className="grow text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-police-gold/10 text-police-gold text-[10px] font-black uppercase tracking-[0.3em] rounded-full mb-6">
          <Shield className="w-3 h-3" />
          Faculty Dean
        </div>
        <h4 className="text-3xl font-display font-bold text-police-blue mb-2 tracking-tight">{name}</h4>
        <p className="text-slate-500 font-medium text-sm mb-6 uppercase tracking-widest">Academic Leadership</p>
        <p className="text-slate-600 text-base leading-relaxed mb-8 italic font-serif">
          "{bio}"
        </p>
        <div className="flex flex-wrap justify-center md:justify-start gap-4">
          <a href={`mailto:${email}`} className="group/link flex items-center px-6 py-3 bg-slate-50 rounded-2xl text-xs font-bold text-slate-600 hover:bg-police-blue hover:text-white transition-all">
            <Mail className="w-4 h-4 mr-3 group-hover/link:scale-110 transition-transform" />
            Contact Dean's Office
          </a>
        </div>
      </div>
    </div>
  </div>
);

const FacultySection = ({ name, departments, icon: Icon, dean, index, details }: { name: string, departments: string[], icon: any, dean: any, index: number, details?: any, key?: React.Key }) => (
  <motion.div 
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay: index * 0.1 }}
    className="mb-40"
  >
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
      {/* Faculty Info */}
      <div className="lg:col-span-5 space-y-10">
        <div className="sticky top-32">
          <div className="space-y-6 mb-12">
            <div className="w-24 h-24 bg-police-blue text-white rounded-4xl flex items-center justify-center shadow-2xl shadow-police-blue/20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              <Icon className="w-12 h-12" />
            </div>
            <h3 className="text-5xl md:text-6xl font-display font-bold text-police-blue leading-[0.9] tracking-tighter">
              {name.split(' ').map((word, i) => (
                <span key={i} className="block">{word}</span>
              ))}
            </h3>
            <div className="h-2 w-24 bg-police-gold rounded-full"></div>
          </div>

          {details ? (
            <div className="grid grid-cols-1 gap-6">
              <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-md transition-all">
                <h4 className="text-[10px] font-black text-police-gold uppercase tracking-[0.4em] mb-6">Strategic Mission</h4>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">{details.mission}</p>
              </div>
              <div className="bg-police-blue p-10 rounded-[40px] text-white shadow-2xl shadow-police-blue/20">
                <h4 className="text-[10px] font-black text-police-gold uppercase tracking-[0.4em] mb-6">Academic Vision</h4>
                <p className="text-blue-100/90 text-sm leading-relaxed">{details.vision}</p>
              </div>
            </div>
          ) : (
            <p className="text-slate-500 text-xl leading-relaxed font-serif italic">
              "Fostering a culture of academic rigor and professional integrity within the {name}."
            </p>
          )}
          
          <div className="mt-16">
            <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] mb-8">Academic Departments</h5>
            <div className="grid grid-cols-1 gap-4">
              {departments.map((dept, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ x: 12, backgroundColor: '#f8fafc' }}
                  className="flex items-center p-5 bg-white border border-slate-100 rounded-3xl shadow-sm group cursor-default transition-all"
                >
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center mr-5 group-hover:bg-police-blue group-hover:text-white transition-all">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                  <span className="text-base font-bold text-slate-800 tracking-tight">{dept}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Dean Profile & Details */}
      <div className="lg:col-span-7 space-y-16">
        <DeanProfile {...dean} />
        
        {details && (
          <div className="space-y-16 bg-white rounded-[64px] p-10 md:p-20 border border-slate-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
            
            <section className="relative z-10">
              <div className="flex items-center gap-6 mb-8">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-police-blue">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h4 className="text-3xl font-display font-bold text-police-blue tracking-tight">Faculty Overview</h4>
              </div>
              <p className="text-slate-600 leading-relaxed text-lg font-medium">{details.overview}</p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
              <div className="p-10 bg-slate-50 rounded-[40px] border border-slate-100">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-police-gold mb-6 shadow-sm">
                  <Zap className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-black text-police-blue uppercase tracking-[0.3em] mb-6">Philosophy</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{details.philosophy}</p>
              </div>
              <div className="p-10 bg-slate-50 rounded-[40px] border border-slate-100">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-police-blue mb-6 shadow-sm">
                  <Target className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-black text-police-blue uppercase tracking-[0.3em] mb-6">Core Objectives</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{details.objectives}</p>
              </div>
            </div>

            <section className="relative z-10">
              <div className="flex items-center gap-6 mb-8">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-police-blue">
                  <Users className="w-6 h-6" />
                </div>
                <h4 className="text-3xl font-display font-bold text-police-blue tracking-tight">Administration</h4>
              </div>
              <p className="text-slate-600 leading-relaxed text-base">{details.functions}</p>
            </section>
          </div>
        )}
      </div>
    </div>
  </motion.div>
);

const LeadershipProfile = ({ title, name, role, bio, image, fullBio }: { title: string, name: string, role: string, bio: string, image: string, fullBio?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white rounded-[64px] overflow-hidden shadow-2xl border border-slate-100 mb-24 group"
  >
    <div className="grid grid-cols-1 lg:grid-cols-12">
      <div className="lg:col-span-5 h-125 lg:h-auto relative overflow-hidden">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-linear-to-t from-police-blue/80 via-police-blue/20 to-transparent"></div>
        <div className="absolute bottom-10 left-10 text-white z-10">
          <p className="text-[10px] font-black uppercase tracking-[0.5em] mb-2 text-police-gold">Academy Leadership</p>
          <h4 className="text-3xl font-display font-bold leading-tight">{name}</h4>
        </div>
      </div>
      <div className="lg:col-span-7 p-10 md:p-20 flex flex-col justify-center bg-white relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-slate-50 rounded-full -mr-48 -mt-48 opacity-50"></div>
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-police-blue text-white text-[10px] font-black uppercase tracking-[0.4em] rounded-full mb-8 shadow-xl shadow-police-blue/20">
            <Award className="w-4 h-4 text-police-gold" />
            {title}
          </div>
          <h3 className="text-5xl md:text-7xl font-display font-bold text-police-blue mb-4 leading-[0.85] tracking-tighter">{name}</h3>
          <p className="text-police-gold font-black text-xl mb-12 uppercase tracking-[0.2em]">{role}</p>
          
          <div className="space-y-10">
            <p className="text-slate-600 text-2xl leading-relaxed font-serif italic border-l-8 border-police-gold pl-10 py-4">
              "{bio}"
            </p>
            {fullBio && (
              <div className="text-slate-500 text-base leading-relaxed space-y-6 max-w-2xl">
                {fullBio.split('\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            )}
          </div>

          <div className="mt-16 flex flex-wrap gap-12">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center text-police-blue shadow-sm group-hover:bg-police-blue group-hover:text-white transition-all duration-300">
                <GraduationCap className="w-8 h-8" />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-1">Academic</p>
                <p className="text-lg font-bold text-police-blue">Excellence</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center text-police-blue shadow-sm group-hover:bg-police-blue group-hover:text-white transition-all duration-500">
                <Shield className="w-8 h-8" />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-1">Professional</p>
                <p className="text-lg font-bold text-police-blue">Discipline</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

export const AcademicWingPage = () => {
  const faculties = [
    {
      name: 'Faculty of Science',
      icon: Microscope,
      departments: ['Biological Sciences', 'Biotechnology', 'Chemistry', 'Mathematical Science', 'Physics'],
      details: {
        overview: "The Faculty of Science (FS) was established as one of the foundation degree-awarding Faculties of the Nigeria Police Academy. It commenced activities with 4 Departments, specifically: Biology, Chemistry, Mathematics, and Physics. Later on, the Department of Biotechnology was added to the faculty. The faculty has five (5) operational Departments at the moment. These are Biological Sciences, Biotechnology, Chemistry, Mathematical Science, and Physics. All these Departments are led by a Head of Department (HOD) who reports directly to the Dean. The five Departments are mainly involved in teaching, research, and project supervision for Bachelor of Science degrees and later on for MSc, PhD, and some professional PGD Programmes in the various disciplines.",
        mission: "The Faculty of Science is to provide each Officer Cadet with the requisite scientific knowledge through outstanding pedagogy and ground-breaking research for responsible use in the security and policing of the nation.",
        vision: "The Faculty of Science envisions the production of great police officers who apply the conceptual and methodological approach to solving security issues through the knowledge of concepts, theories, research, and practices",
        philosophy: "The Faculty of Science is to train and cultivate the minds of Officer Cadets to be thoughtful, scientific, and grounded in tandem with the culture and character of the Nigeria Police Force.",
        objectives: "The various departments in the Faculty of Science are keyed into the cardinal objective of the Nigerian University System, i.e., teaching, research, and community service. The faculty facilitates and executes the NUC Core Curriculum Minimum Academic Standard (CCMAS) established for the teaching of these subjects and disciplines. The faculty ensures that cadets receive the number of credit loads specified by the guidelines, with competent lecturers employed to carry out these activities. The Faculty of Science has been doing its best to make sure that the onerous task of producing high-quality professional officer cadets for the Nigeria Police Force is achieved.",
        functions: "In addition to the above, the academic and technical staff in each of the Departments report directly to the HODs on all matters relating to the teaching, supervision and other activities of the teaching profession. The HODs finally report to the Dean of the Faculty for onward transmission to the appropriate authorities. The HODs have to ensure that staff report to their duties, execute their teaching, and ensure that adequate laboratory classes are conducted for the cadets. Examinations are taken on schedule, and results are computed for consideration at various levels. Results are also processed based on existing guidelines and presented for Senate approval. Committees such as Curriculum, Welfare, Seminar, and Examination are set up and supported to discharge their duties for the effective administration of the departments. All the committees are put in place and made to carry out their assignments effectively. HODs take part in the consideration and approval of examination results and are members of the Senate. They also administer, advise, and supervise the departments in all its ramifications."
      },
      dean: {
        name: 'Prof. Samuel Okon',
        bio: 'Leading the frontier of scientific inquiry and technological advancement within the academy.',
        image: 'https://picsum.photos/seed/dean1/400/400',
        email: 'dean.science@polac.edu.ng'
      }
    },
    {
      name: 'Faculty of Law',
      icon: GraduationCap,
      departments: ['Public Law', 'Private Law', 'Commercial Law', 'Jurisprudence'],
      dean: {
        name: 'Prof. Amina Bello',
        bio: 'Upholding the rule of law and justice through rigorous legal education and professional ethics.',
        image: 'https://picsum.photos/seed/dean2/400/400',
        email: 'dean.law@polac.edu.ng'
      }
    },
    {
      name: 'Faculty of Social & Management Sciences',
      icon: Users,
      departments: ['Accounting', 'Economics', 'Political Science', 'Psychology', 'Sociology'],
      dean: {
        name: 'Prof. David Musa',
        bio: 'Analyzing social structures and management strategies to build a more resilient society.',
        image: 'https://picsum.photos/seed/dean3/400/400',
        email: 'dean.sms@polac.edu.ng'
      }
    },
    {
      name: 'Faculty of Humanities',
      icon: Library,
      departments: ['English', 'History & International Studies', 'Nigerian Languages', 'Linguistics'],
      dean: {
        name: 'Prof. Grace Adeyemi',
        bio: 'Exploring the human experience through language, history, and cultural studies.',
        image: 'https://picsum.photos/seed/dean4/400/400',
        email: 'dean.humanities@polac.edu.ng'
      }
    }
  ];

  return (
    <div className="bg-[#fcfcfd] min-h-screen">
      {/* Hero Section - International Editorial Style */}
      <section className="relative min-h-[80vh] flex items-center bg-police-blue overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-police-blue/60 z-10"></div>
          <img 
            src="https://picsum.photos/seed/academic-hero/1920/1080" 
            className="w-full h-full object-cover"
            alt="Academy Campus"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 z-20"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-30 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-5xl mx-auto"
          >
            <div className="inline-flex items-center gap-4 px-6 py-2 bg-police-gold/20 backdrop-blur-md border border-police-gold/30 rounded-full mb-10">
              <span className="w-2 h-2 bg-police-gold rounded-full animate-pulse"></span>
              <span className="text-police-gold text-[10px] font-black uppercase tracking-[0.5em]">Academic Excellence</span>
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold text-white mb-12 leading-[0.85] tracking-tighter">
              THE <span className="text-police-gold">ACADEMIC</span> WING
            </h1>
            <div className="relative inline-block">
              <div className="absolute -left-8 top-0 bottom-0 w-2 bg-police-gold rounded-full"></div>
              <p className="text-2xl md:text-3xl lg:text-4xl text-white leading-relaxed font-serif italic px-8 py-2 drop-shadow-lg">
                "Producing the ideal superior Police officer equipped with knowledge to face the complexities of a technologically sophisticated world."
              </p>
              <div className="absolute -right-8 top-0 bottom-0 w-2 bg-police-gold rounded-full"></div>
            </div>
          </motion.div>
        </div>

        {/* Floating Stats - International Style */}
        <div className="absolute bottom-0 right-0 w-full lg:w-1/3 bg-police-gold p-12 md:p-20 z-40 hidden lg:block">
          <div className="grid grid-cols-2 gap-12">
            <div>
              <p className="text-police-blue/60 text-[10px] font-black uppercase tracking-widest mb-2">Faculties</p>
              <p className="text-5xl font-display font-bold text-police-blue">04</p>
            </div>
            <div>
              <p className="text-police-blue/60 text-[10px] font-black uppercase tracking-widest mb-2">Departments</p>
              <p className="text-5xl font-display font-bold text-police-blue">18+</p>
            </div>
            <div>
              <p className="text-police-blue/60 text-[10px] font-black uppercase tracking-widest mb-2">Research Centers</p>
              <p className="text-5xl font-display font-bold text-police-blue">03</p>
            </div>
            <div>
              <p className="text-police-blue/60 text-[10px] font-black uppercase tracking-widest mb-2">Global Partners</p>
              <p className="text-5xl font-display font-bold text-police-blue">12</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        {/* Leadership Section */}
        <div className="mb-48">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-24">
            <div className="max-w-2xl">
              <p className="text-police-gold font-black text-xs uppercase tracking-[0.5em] mb-6">Institutional Governance</p>
              <h2 className="text-5xl md:text-7xl font-display font-bold text-police-blue leading-tight tracking-tighter">Academy <br /> Administration</h2>
            </div>
            <div className="h-px grow bg-slate-100 hidden md:block mb-8 mx-12"></div>
            <p className="text-slate-500 text-lg max-w-xs font-medium italic">
              "Leading the frontier of academic and professional excellence."
            </p>
          </div>
          
          <LeadershipProfile 
            title="Academic Provost"
            name="Prof. Salisu Kazaure"
            role="Provost, Nigeria Police Academy"
            bio="Our mission is to bridge the gap between academic theory and police practice, ensuring our cadets are prepared for the complexities of modern law enforcement."
            fullBio="Professor Salisu Kazaure is a distinguished academic with over 30 years of experience in higher education and institutional leadership. As the Provost of the Nigeria Police Academy, he oversees the entire academic wing, ensuring that the curriculum remains rigorous, relevant, and aligned with national security objectives.

Under his leadership, the academy has seen a significant expansion in research output and international collaborations. He is committed to fostering an environment where academic freedom and professional discipline coexist to produce the next generation of law enforcement leaders.

His vision for the academy is one of global recognition, where technology and traditional policing methods are integrated to solve contemporary security challenges."
            image="https://picsum.photos/seed/provost/600/800"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-16">
            <motion.div 
              whileHover={{ y: -12 }}
              className="bg-white p-12 rounded-[56px] border border-slate-100 shadow-sm flex flex-col lg:flex-row items-center gap-10 group transition-all duration-500 hover:shadow-2xl"
            >
              <div className="w-40 h-40 rounded-4xl overflow-hidden shrink-0 shadow-2xl group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0">
                <img src="https://picsum.photos/seed/registrar/400/400" alt="Registrar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="grow">
                <div className="inline-block px-4 py-1 bg-slate-50 text-police-blue text-[10px] font-black uppercase tracking-[0.3em] rounded-full mb-4">Administration</div>
                <h4 className="text-3xl font-display font-bold text-police-blue mb-2 tracking-tight">Barr. Ekpere Fidelis Ezeugwu</h4>
                <p className="text-police-gold font-bold text-sm mb-6 uppercase tracking-widest">Academy Registrar</p>
                <div className="space-y-4 text-sm text-slate-500 leading-relaxed mb-8 font-medium">
                  <p>Experienced Academic Administrator and Legal Practitioner (LL.B, B.L) with expertise in Legal Research, HR Management, and Alternative Dispute Resolution.</p>
                  <div className="flex flex-wrap gap-4 mt-4">
                    <div className="flex items-center gap-2 px-3 py-1 bg-slate-50 rounded-lg border border-slate-100">
                      <Scale className="w-3 h-3 text-police-blue" />
                      <span className="text-[9px] font-black uppercase tracking-wider">Legal Expert</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-slate-50 rounded-lg border border-slate-100">
                      <Briefcase className="w-3 h-3 text-police-blue" />
                      <span className="text-[9px] font-black uppercase tracking-wider">HR Consultant</span>
                    </div>
                  </div>
                </div>
                <a href="mailto:registrar@polac.edu.ng" className="flex items-center gap-3 text-police-blue font-black text-xs uppercase tracking-widest hover:text-police-gold transition-colors">
                  <Mail className="w-4 h-4" /> registrar@polac.edu.ng
                </a>
              </div>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -12 }}
              className="bg-white p-12 rounded-[56px] border border-slate-100 shadow-sm flex flex-col lg:flex-row items-center gap-10 group transition-all duration-500 hover:shadow-2xl"
            >
              <div className="w-40 h-40 rounded-4xl overflow-hidden shrink-0 shadow-2xl group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0">
                <img src="https://picsum.photos/seed/librarian/400/400" alt="Librarian" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <div className="inline-block px-4 py-1 bg-slate-50 text-police-blue text-[10px] font-black uppercase tracking-[0.3em] rounded-full mb-4">Knowledge Hub</div>
                <h4 className="text-3xl font-display font-bold text-police-blue mb-2 tracking-tight">Dr. Yusuf Kano</h4>
                <p className="text-police-gold font-bold text-sm mb-6 uppercase tracking-widest">Academy Librarian</p>
                <p className="text-sm text-slate-500 leading-relaxed mb-8 font-medium">Managing the academy's vast information resources and digital repositories to support research and learning.</p>
                <a href="mailto:librarian@polac.edu.ng" className="flex items-center gap-3 text-police-blue font-black text-xs uppercase tracking-widest hover:text-police-gold transition-colors">
                  <Mail className="w-4 h-4" /> librarian@polac.edu.ng
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Research & Global Impact Section - New International Standard */}
        <section className="mb-48">
          <div className="bg-slate-900 rounded-[64px] p-12 md:p-24 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <div className="inline-flex items-center gap-4 px-6 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-10">
                  <Microscope className="w-4 h-4 text-police-gold" />
                  <span className="text-white text-[10px] font-black uppercase tracking-[0.5em]">Research & Innovation</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-display font-bold mb-10 leading-[0.9] tracking-tighter">Global Impact <br /> Through <span className="text-police-gold">Inquiry</span></h2>
                <p className="text-xl text-slate-300 mb-12 leading-relaxed font-serif italic">
                  "Advancing the science of policing through ground-breaking research and international collaboration."
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-police-gold/20 rounded-2xl flex items-center justify-center text-police-gold">
                      <Globe className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold">International Partnerships</h4>
                    <p className="text-sm text-slate-400">Collaborating with global law enforcement agencies and universities.</p>
                  </div>
                  <div className="space-y-4">
                    <div className="w-12 h-12 bg-police-gold/20 rounded-2xl flex items-center justify-center text-police-gold">
                      <Zap className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold">Technological Innovation</h4>
                    <p className="text-sm text-slate-400">Developing modern solutions for complex security challenges.</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="h-64 rounded-[40px] overflow-hidden shadow-2xl">
                    <img src="https://picsum.photos/seed/research1/600/800" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="Research" referrerPolicy="no-referrer" loading="lazy" decoding="async" />
                  </div>
                  <div className="h-48 bg-police-gold rounded-[40px] p-8 flex flex-col justify-end">
                    <p className="text-police-blue text-4xl font-display font-bold">150+</p>
                    <p className="text-police-blue/60 text-[10px] font-black uppercase tracking-widest">Annual Publications</p>
                  </div>
                </div>
                <div className="space-y-6 pt-12">
                  <div className="h-48 bg-white/5 backdrop-blur-md border border-white/10 rounded-[40px] p-8 flex flex-col justify-end">
                    <p className="text-white text-4xl font-display font-bold">12</p>
                    <p className="text-white/40 text-[10px] font-black uppercase tracking-widest">Global Patents</p>
                  </div>
                  <div className="h-64 rounded-[40px] overflow-hidden shadow-2xl">
                    <img src="https://picsum.photos/seed/research2/600/800" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="Research" referrerPolicy="no-referrer" loading="lazy" decoding="async" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Faculties Section */}
        <div className="mb-48">
          <div className="text-center mb-32">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-police-gold font-black text-xs uppercase tracking-[0.6em] mb-8 block"
            >
              Academic Structure
            </motion.span>
            <h2 className="text-6xl md:text-9xl font-display font-bold text-police-blue mb-10 tracking-tighter leading-[0.8]">Academic <br /> Faculties</h2>
            <div className="w-24 h-2 bg-police-gold mx-auto rounded-full mb-10"></div>
            <p className="text-slate-500 max-w-2xl mx-auto text-xl leading-relaxed font-serif italic">
              "Pillars of intellectual growth, offering specialized programs that meet international standards."
            </p>
          </div>
          
          <div className="space-y-48">
            {faculties.map((faculty, i) => (
              <FacultySection key={i} {...faculty} index={i} />
            ))}
          </div>
        </div>

        {/* Library Highlight - Knowledge Hub Style */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="bg-police-blue rounded-[80px] p-12 md:p-32 text-white relative overflow-hidden shadow-2xl shadow-police-blue/40"
        >
          <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-police-gold/10 rounded-full blur-3xl"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
            <div className="space-y-12">
              <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center border border-white/20">
                <Library className="w-10 h-10 text-police-gold" />
              </div>
              <h2 className="text-5xl md:text-7xl font-display font-bold mb-8 leading-[0.9] tracking-tighter">The Academy <br /> <span className="text-police-gold">Knowledge Hub</span></h2>
              <p className="text-blue-100/80 text-xl leading-relaxed font-serif italic max-w-xl">
                "A world-class repository of knowledge, providing access to over 50,000 physical volumes and a vast digital collection for research and learning."
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                {['24/7 Digital Access', 'Police Research Archives', 'Global Journal Database', 'Study Commons'].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="w-8 h-8 bg-police-gold/20 rounded-full flex items-center justify-center group-hover:bg-police-gold transition-colors duration-500">
                      <CheckCircle2 className="w-5 h-5 text-police-gold group-hover:text-police-blue transition-colors" />
                    </div>
                    <span className="font-bold text-base tracking-tight">{item}</span>
                  </div>
                ))}
              </div>
              <div className="pt-8">
                <button className="group px-12 py-6 bg-police-gold text-police-blue font-black rounded-3xl hover:bg-white transition-all transform hover:scale-105 shadow-2xl shadow-police-gold/20 flex items-center gap-4">
                  Access E-Library
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-[64px] overflow-hidden shadow-2xl h-125 md:h-175 transform lg:rotate-3 hover:rotate-0 transition-transform duration-1000">
                <img 
                  src="https://picsum.photos/seed/library-intl/1000/1400" 
                  alt="Library" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-police-gold p-10 rounded-[40px] shadow-2xl hidden md:block">
                <p className="text-police-blue text-5xl font-display font-bold">50K+</p>
                <p className="text-police-blue/60 text-[10px] font-black uppercase tracking-widest">Volumes Available</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
