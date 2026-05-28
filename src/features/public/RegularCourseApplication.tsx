import React from 'react';
import { Shield, ArrowDown, UserPlus, CreditCard, FileCheck, Send, Download, MapPin, CheckCircle2, ChevronRight, Info, Building2, Calendar, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

export const RegularCourseApplication = () => {
  const [showRequirements, setShowRequirements] = React.useState(false);
  const [showAdvertisement, setShowAdvertisement] = React.useState(false);

  const steps = [
    { id: 'portal', title: 'Visit Portal & Generate RRR', icon: UserPlus, desc: 'Access the Academy portal to generate your unique Remita Retrieval Reference (RRR) code.' },
    { id: 'payment', title: 'Complete Payment', icon: CreditCard, desc: 'Make payment of ₦5,000.00 using the generated RRR at any commercial bank or online platform.' },
    { id: 'access', title: 'Access Application Form', icon: FileCheck, desc: 'Use your payment confirmation to access and complete the comprehensive application form.' },
    { id: 'submit', title: 'Submit Application', icon: Send, desc: 'Review all entered data and submit your application to the Academy board.' },
    { id: 'download', title: 'Download Acknowledgment', icon: Download, desc: 'Print your completed application form and payment acknowledgment slip.' },
    { id: 'venue', title: 'Examination Venue', icon: MapPin, desc: 'Check your assigned examination center and date.' },
  ];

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
            <span className="text-police-gold text-[9px] font-black uppercase tracking-[0.4em]">Application Process: 13th Regular Course</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl lg:text-9xl font-display font-black text-white mb-8 leading-[0.85] tracking-tighter"
          >
            APPLICATION <br /> <span className="text-police-gold">PROCESS</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center gap-4 mb-16"
          >
            <p className="text-xl md:text-2xl text-blue-100/60 font-medium tracking-tight">
              Step-by-Step Guide to Apply for the 13th Regular Course
            </p>
            <div className="h-px w-24 bg-police-gold/30"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-3xl mx-auto p-10 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[48px] shadow-2xl"
          >
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-6">Complete Application Guide</h2>
            <p className="text-blue-100/50 leading-relaxed text-lg">
              Follow our comprehensive step-by-step application process. Each step is designed to ensure a smooth and secure application experience.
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

      {/* Application Process Steps */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <span className="text-police-blue font-black text-[10px] uppercase tracking-[0.5em] mb-6 block">Application Roadmap</span>
            <h2 className="text-4xl md:text-7xl font-display font-bold text-slate-900 leading-tight">Step-by-Step <br /> <span className="text-police-gold">Instructions</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-50 p-12 rounded-[56px] border border-slate-100 hover:bg-white hover:shadow-2xl transition-all duration-500 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-10 text-slate-100 font-display font-black text-9xl -mr-6 -mt-6 group-hover:text-police-gold/10 transition-colors pointer-events-none">
                  0{index + 1}
                </div>
                <div className="w-20 h-20 bg-white rounded-[28px] flex items-center justify-center mb-10 shadow-sm group-hover:bg-police-blue group-hover:text-white transition-all duration-500 relative z-10 border border-slate-100">
                  <step.icon className="w-10 h-10" />
                </div>
                <h4 className="text-xl lg:text-2xl font-display font-bold text-police-blue mb-6 relative z-10 uppercase tracking-tight leading-tight">{step.title}</h4>
                <p className="text-slate-500 text-lg leading-relaxed relative z-10 font-medium">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Interface Preview */}
      <section className="py-40 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <span className="text-police-blue font-black text-[10px] uppercase tracking-[0.5em] mb-8 block">Payment Process</span>
              <h2 className="text-4xl md:text-7xl font-display font-bold text-police-blue mb-10 leading-tight">
                Secure <br /> <span className="text-police-gold">Payment</span> Gateway
              </h2>
              <p className="text-slate-600 text-xl leading-relaxed mb-12 font-medium">
                The application fee is processed through the Remita platform. Applicants are required to generate an RRR and pay via Bank Branch, Card, or Internet Banking.
              </p>
              
              <div className="space-y-8">
                {[
                  { step: '01', title: 'Generate RRR on Portal', desc: 'Securely generate your unique Remita Retrieval Reference.' },
                  { step: '02', title: 'Complete Payment via Remita', desc: 'Use any commercial bank or online payment method.' },
                  { step: '03', title: 'Auto-Verification & Access', desc: 'Instant access to the full application form upon payment.' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-8 p-8 bg-white rounded-[40px] border border-slate-100 shadow-sm hover:shadow-md transition-all">
                    <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0 font-display font-black text-xl">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-bold text-police-blue text-xl mb-1">{item.title}</h4>
                      <p className="text-slate-400 text-sm font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-police-blue/5 rounded-[80px] rotate-3"></div>
              <div className="relative bg-white p-12 md:p-16 rounded-[80px] shadow-2xl border border-slate-100">
                <div className="flex items-center justify-between mb-12">
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-police-blue rounded-2xl flex items-center justify-center text-white shadow-lg shadow-police-blue/20">
                      <CreditCard className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="font-bold text-police-blue text-lg">Payment Portal</h4>
                      <p className="text-[9px] text-slate-400 uppercase tracking-[0.3em] font-black">Secure Transaction</p>
                    </div>
                  </div>
                  <Shield className="w-10 h-10 text-police-gold" />
                </div>

                <div className="space-y-8">
                  <div className="p-8 bg-slate-50 rounded-[40px] border border-slate-100">
                    <p className="text-[10px] text-slate-400 uppercase tracking-[0.4em] font-black mb-3">Application Fee</p>
                    <p className="text-5xl font-display font-black text-police-blue tracking-tighter">₦5,000.00</p>
                  </div>
                  
                  <div className="space-y-5">
                    <div className="flex justify-between text-sm font-medium">
                      <span className="text-slate-400">Transaction ID</span>
                      <span className="font-bold text-police-blue">POLAC-2026-9982</span>
                    </div>
                    <div className="flex justify-between text-sm font-medium">
                      <span className="text-slate-400">Service Type</span>
                      <span className="font-bold text-police-blue">13th RC Application</span>
                    </div>
                    <div className="w-full h-px bg-slate-100"></div>
                    <div className="flex justify-between text-lg">
                      <span className="text-slate-400 font-medium">Total Payable</span>
                      <span className="font-black text-police-blue">₦5,150.00</span>
                    </div>
                  </div>

                  <button className="w-full py-6 bg-police-blue text-white font-black text-[11px] uppercase tracking-[0.3em] rounded-full shadow-2xl shadow-police-blue/20 flex items-center justify-center gap-3 hover:bg-slate-900 transition-all">
                    Proceed to Remita <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-12 flex items-center justify-center gap-8 opacity-20 grayscale">
                  <img src="https://www.remita.net/assets/img/remita-logo.png" alt="Remita" className="h-8" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" alt="Visa" className="h-5" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" alt="Mastercard" className="h-8" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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
                <img 
                  src="https://picsum.photos/seed/polac-ict/1200/1200" 
                  alt="ICT Center" 
                  className="w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 flex items-center justify-center p-6">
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
