import React from 'react';
import { Shield, ArrowDown, Info, X, CheckCircle2, MapPin, Building2, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

export const AdmissionPage = () => {
  const [showRequirements, setShowRequirements] = React.useState(false);
  const [showAdvertisement, setShowAdvertisement] = React.useState(false);

  const requirements = [
    { category: 'Nationality', detail: 'Must be a Nigerian citizen by birth.' },
    { category: 'Age', detail: 'Must be between 17 and 21 years of age as at the time of application.' },
    { category: 'Height', detail: 'Male: Not less than 1.67m (5ft 6in). Female: Not less than 1.62m (5ft 4in).' },
    { category: 'Chest', detail: 'Male: Not less than 86cm (34in) expanded.' },
    { category: 'Academic', detail: 'Minimum of 5 credits in O\'Level (WAEC/NECO) including English and Mathematics in not more than two sittings.' },
    { category: 'JAMB', detail: 'Must have sat for the 2026 UTME and scored the minimum cutoff mark as prescribed by the Academy.' },
    { category: 'Health', detail: 'Must be physically and mentally fit according to Academy standards.' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-police-gold selection:text-police-blue">
      {/* Hero Section */}
      <section className="bg-police-blue pt-40 pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-transparent via-police-blue/50 to-police-blue z-0"></div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 px-6 py-2 bg-police-gold/10 backdrop-blur-md border border-police-gold/20 rounded-full mb-10"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-police-gold opacity-75 animate-ping"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-police-gold"></span>
            </span>
            <span className="text-police-gold text-[9px] font-black uppercase tracking-[0.4em]">Admissions Open: 13th Regular Course</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl lg:text-9xl font-display font-black text-white mb-8 leading-[0.85] tracking-tighter"
          >
            13TH REGULAR <br /> <span className="text-police-gold">COURSE</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="flex justify-center mb-8"
          >
            <div className="relative">
              <img
                src="https://res.cloudinary.com/dvzlkdfxn/image/upload/v1773217976/polac_logo_szzitm.jpg"
                alt="Nigeria Police Academy Official Badge"
                className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover border-6 border-police-gold shadow-2xl shadow-police-gold/50 ring-4 ring-white/20"
              />
              <div className="absolute inset-0 rounded-full bg-police-gold/10 animate-pulse"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center gap-4 mb-16"
          >
            <p className="text-xl md:text-2xl text-blue-100/60 font-medium tracking-tight">
              Application Window: Nov 28, 2026 — Mar 28, 2027
            </p>
            <div className="h-px w-24 bg-police-gold/30"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-3xl mx-auto p-10 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[48px] shadow-2xl"
          >
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-6">Welcome to the 13th Regular Course Application</h2>
            <p className="text-blue-100/50 leading-relaxed text-lg">
              The Nigeria Police Academy invites qualified Nigerian citizens to apply for the 13th Regular Course. Please follow the instructions below with extreme care.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Action Boxes */}
      <section className="py-24 px-4 -mt-16 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Advertisement Box */}
            <motion.div
              whileHover={{ y: -8 }}
              className="bg-white p-12 rounded-[56px] shadow-2xl border border-slate-100 flex flex-col items-center text-center group transition-all duration-500"
            >
              <div className="w-24 h-24 bg-police-blue rounded-4xl flex items-center justify-center mb-10 group-hover:bg-police-gold transition-all duration-500 shadow-xl shadow-police-blue/10">
                <Shield className="w-10 h-10 text-white group-hover:text-police-blue transition-colors" />
              </div>
              <h3 className="text-3xl font-display font-black text-police-blue mb-6 uppercase tracking-tighter">Official Advertisement</h3>
              <p className="text-slate-500 mb-10 leading-relaxed text-lg">
                View the official publication for the 13th Regular Course intake. Contains full details on departments and quotas.
              </p>
              <button
                onClick={() => setShowAdvertisement(true)}
                className="w-full py-6 bg-police-blue text-white font-black text-[11px] uppercase tracking-[0.2em] rounded-full hover:bg-slate-900 transition-all shadow-2xl shadow-police-blue/20 flex items-center justify-center gap-3"
              >
                View Advertisement <ArrowDown className="w-4 h-4 animate-bounce" />
              </button>
            </motion.div>

            {/* Requirement Box */}
            <motion.div
              whileHover={{ y: -8 }}
              className="bg-white p-12 rounded-[56px] shadow-2xl border border-slate-100 flex flex-col items-center text-center group transition-all duration-500"
            >
              <div className="w-24 h-24 bg-police-green rounded-4xl flex items-center justify-center mb-10 group-hover:bg-police-gold transition-all duration-500 shadow-xl shadow-police-green/10">
                <Info className="w-10 h-10 text-white group-hover:text-police-blue transition-colors" />
              </div>
              <h3 className="text-3xl font-display font-black text-police-blue mb-6 uppercase tracking-tighter">Admission Requirements</h3>
              <p className="text-slate-500 mb-10 leading-relaxed text-lg">
                Review the eligibility criteria, academic requirements, and physical standards before starting your application.
              </p>
              <button
                onClick={() => setShowRequirements(true)}
                className="w-full py-6 bg-police-green text-white font-black text-[11px] uppercase tracking-[0.2em] rounded-full hover:bg-emerald-700 transition-all shadow-2xl shadow-police-green/20 flex items-center justify-center gap-3"
              >
                View Requirements <ArrowDown className="w-4 h-4 animate-bounce" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modals */}
      <AnimatePresence>
        {showRequirements && (
          <div className="fixed inset-0 z-100 flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRequirements(false)}
              className="absolute inset-0 bg-police-blue/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-white rounded-[48px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-8 md:p-12 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <div>
                  <h3 className="text-3xl font-display font-black text-police-blue uppercase tracking-tighter">Admission Requirements</h3>
                  <p className="text-slate-400 text-xs font-black uppercase tracking-widest mt-2">13th Regular Course</p>
                </div>
                <button
                  onClick={() => setShowRequirements(false)}
                  className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 hover:text-police-blue transition-colors shadow-sm"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="grow overflow-y-auto p-8 md:p-12 space-y-6">
                {requirements.map((req, i) => (
                  <div key={i} className="flex gap-6 p-6 bg-slate-50 rounded-3xl border border-slate-100 group hover:bg-white hover:shadow-lg transition-all duration-300">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm text-police-gold group-hover:bg-police-blue group-hover:text-white transition-all">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{req.category}</h4>
                      <p className="text-police-blue font-bold text-lg">{req.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-8 bg-slate-50 border-t border-slate-100">
                <button
                  onClick={() => setShowRequirements(false)}
                  className="w-full py-5 bg-police-blue text-white font-black text-xs uppercase tracking-widest rounded-2xl"
                >
                  I Understand, Close
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {showAdvertisement && (
          <div className="fixed inset-0 z-100 flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAdvertisement(false)}
              className="absolute inset-0 bg-police-blue/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl bg-white rounded-[48px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-8 md:p-12 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <div>
                  <h3 className="text-3xl font-display font-black text-police-blue uppercase tracking-tighter">Official Advertisement</h3>
                  <p className="text-slate-400 text-xs font-black uppercase tracking-widest mt-2">Nigeria Police Academy, Wudil</p>
                </div>
                <button
                  onClick={() => setShowAdvertisement(false)}
                  className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 hover:text-police-blue transition-colors shadow-sm"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="grow overflow-y-auto p-12 space-y-12">
                <div className="prose prose-slate max-w-none">
                  <h4 className="text-2xl font-bold text-police-blue mb-6">Invitation for Applications</h4>
                  <p className="text-slate-600 leading-relaxed text-lg">
                    The Commandant, Nigeria Police Academy, Wudil, Kano, invites applications from suitably qualified Nigerian citizens for admission into the 13th Regular Course degree program.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
                    <div className="p-8 bg-blue-50 rounded-[40px] border border-blue-100">
                      <h5 className="text-police-blue font-black text-xs uppercase tracking-widest mb-4">Available Faculties</h5>
                      <ul className="space-y-3 text-slate-600 font-bold">
                        <li>• Faculty of Science</li>
                        <li>• Faculty of Law</li>
                        <li>• Faculty of Humanities</li>
                        <li>• Faculty of Social & Management Sciences</li>
                      </ul>
                    </div>
                    <div className="p-8 bg-emerald-50 rounded-[40px] border border-emerald-100">
                      <h5 className="text-emerald-700 font-black text-xs uppercase tracking-widest mb-4">Nature of Training</h5>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        Candidates admitted into the Academy will undergo a combined academic and police training for a period of five (5) years leading to a Bachelor's degree and commission into the Nigeria Police Force as Assistant Superintendent of Police (ASP).
                      </p>
                    </div>
                  </div>

                  <h4 className="text-2xl font-bold text-police-blue mb-6">Method of Application</h4>
                  <p className="text-slate-600 leading-relaxed mb-8">
                    Interested candidates are to visit the Academy's portal at <span className="text-police-blue font-bold">www.polac.edu.ng</span> to generate a Remita Retrieval Reference (RRR) code. The RRR code generated can be used to make a payment of <span className="text-police-blue font-bold">₦5,000.00</span> at any commercial bank branch in Nigeria.
                  </p>
                </div>
              </div>
              <div className="p-8 bg-slate-50 border-t border-slate-100">
                <button
                  onClick={() => setShowAdvertisement(false)}
                  className="w-full py-5 bg-police-blue text-white font-black text-xs uppercase tracking-widest rounded-2xl"
                >
                  Close Advertisement
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Exam Venue Section */}
      <section className="py-40 bg-police-blue text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white/5 backdrop-blur-3xl p-16 md:p-24 rounded-[80px] border border-white/10 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div>
                <div className="w-24 h-24 bg-police-gold/20 rounded-4xl flex items-center justify-center mb-12 border border-police-gold/20 shadow-xl shadow-police-gold/5">
                  <MapPin className="w-12 h-12 text-police-gold" />
                </div>
                <h2 className="text-4xl md:text-6xl lg:text-8xl font-display font-bold text-white mb-10 leading-[0.9] tracking-tighter">
                  Examination <br /> <span className="text-police-gold">Venue</span>
                </h2>
                <div className="space-y-10">
                  <div className="flex items-start gap-8">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 border border-white/10">
                      <Building2 className="w-7 h-7 text-police-gold" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-white mb-3">Primary Center</h4>
                      <p className="text-blue-100/50 leading-relaxed text-lg font-medium">
                        Nigeria Police Academy, Wudil Kano Rtd. IGP Usman Alkali Baba ICT Center POLAC
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-8">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 border border-white/10">
                      <Calendar className="w-7 h-7 text-police-gold" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-white mb-3">Date & Time</h4>
                      <p className="text-blue-100/50 leading-relaxed text-lg font-medium">
                        To be communicated via SMS and Email to successful applicants after application closure.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative aspect-square rounded-[64px] overflow-hidden border-12 border-white/5 shadow-2xl group lg:ml-auto max-w-md">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509364!2d8.8545!3d12.4781!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s8.8545%2C12.4781!2zTmlnZXJpYSBQb2xpY2UgQWNhZGVteSwgV3VkaWwsIEthbm8!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-[64px]"
                  title="Nigeria Police Academy Location"
                ></iframe>
                <div className="absolute inset-0 flex items-center justify-center p-6 pointer-events-none">
                  <div className="p-6 md:p-10 bg-police-blue/80 backdrop-blur-xl rounded-[40px] border border-white/10 text-center shadow-2xl w-full max-w-70">
                    <MapPin className="w-12 h-12 md:w-16 md:h-16 text-police-gold mx-auto mb-4 md:mb-6 animate-bounce" />
                    <p className="text-white font-black text-[10px] md:text-xs uppercase tracking-[0.4em]">Wudil, Kano State</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="mb-12"
          >
            <Shield className="w-24 h-24 text-police-blue mx-auto mb-10" />
          </motion.div>
          <h2 className="text-5xl md:text-8xl font-display font-black text-police-blue mb-10 tracking-tighter">READY TO BEGIN?</h2>
          <p className="text-slate-400 text-xl mb-16 max-w-3xl mx-auto font-medium leading-relaxed">
            Ensure you have your JAMB Registration Number, NIN, and O'Level results ready before starting the application.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <Link to="/applicant/register" className="w-full sm:w-auto px-16 py-7 bg-police-blue text-white font-black rounded-full hover:bg-slate-900 hover:scale-105 transition-all shadow-2xl shadow-police-blue/30 uppercase tracking-[0.2em] text-[11px]">
              Start Application
            </Link>
            <Link to="/portal/login" className="w-full sm:w-auto px-16 py-7 bg-white border border-slate-200 text-police-blue font-black rounded-full hover:bg-slate-50 transition-all uppercase tracking-[0.2em] text-[11px]">
              Login to Profile
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};