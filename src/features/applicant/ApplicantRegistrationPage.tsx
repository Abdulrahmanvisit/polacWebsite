import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, User, Mail, Lock, Phone, MapPin, ArrowRight, ChevronLeft, GraduationCap, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

export const ApplicantRegistrationPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = React.useState(1);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate('/portal/login');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-police-blue py-6 px-6 lg:px-12 flex items-center justify-between sticky top-0 z-50 shadow-xl">
        <Link to="/" className="flex items-center gap-3">
          <Shield className="w-8 h-8 text-police-gold" />
          <div className="hidden sm:block">
            <h1 className="text-white font-display font-black text-sm uppercase tracking-tighter leading-none">Nigeria Police Academy</h1>
            <p className="text-police-gold text-[8px] font-black uppercase tracking-[0.3em]">Wudil, Kano State</p>
          </div>
        </Link>
        <div className="flex items-center gap-6">
          <Link to="/portal/login" className="text-white text-[10px] font-black uppercase tracking-widest hover:text-police-gold transition-colors">Login</Link>
          <Link to="/" className="px-6 py-2 bg-white/10 text-white text-[10px] font-black uppercase tracking-widest rounded-full border border-white/10 hover:bg-white/20 transition-all">Support</Link>
        </div>
      </header>

      <main className="grow flex items-center justify-center p-6 py-20">
        <div className="max-w-4xl w-full">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left: Progress & Info */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-police-blue p-8 rounded-[40px] text-white shadow-2xl shadow-police-blue/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
                <h2 className="text-2xl font-display font-black mb-4 tracking-tighter">Applicant Profile Creation</h2>
                <p className="text-blue-100/60 text-sm leading-relaxed mb-8">
                  Start your journey to becoming a leader in the Nigeria Police Force. Complete the steps to create your official applicant profile.
                </p>
                
                <div className="space-y-6">
                  {[
                    { id: 1, label: 'Account Details', desc: 'Username & Security' },
                    { id: 2, label: 'Personal Info', desc: 'Identity & Contact' },
                    { id: 3, label: 'Academic Info', desc: 'JAMB & Education' }
                  ].map((s) => (
                    <div key={s.id} className="flex items-start gap-4">
                      <div className={cn(
                        "w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black transition-all duration-500",
                        step >= s.id ? "bg-police-gold text-police-blue" : "bg-white/10 text-white/40"
                      )}>
                        {s.id}
                      </div>
                      <div>
                        <p className={cn("text-[10px] font-black uppercase tracking-widest leading-none mb-1", step >= s.id ? "text-white" : "text-white/40")}>{s.label}</p>
                        <p className="text-[9px] text-white/30 uppercase tracking-widest">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
                <h4 className="text-police-blue font-black text-[10px] uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Shield className="w-4 h-4" /> Requirements
                </h4>
                <ul className="space-y-3">
                  {['Valid JAMB Reg Number', 'Active Email Address', 'Functional Phone Number', 'NIN Number'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-xs text-slate-500">
                      <div className="w-1.5 h-1.5 bg-police-gold rounded-full"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-2">
              <div className="bg-white p-8 lg:p-12 rounded-[48px] border border-slate-200 shadow-sm relative overflow-hidden">
                <form onSubmit={handleRegister} className="space-y-8">
                  {step === 1 && (
                    <motion.div 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Username</label>
                          <div className="relative group">
                            <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-police-blue transition-colors" />
                            <input type="text" required className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all" placeholder="e.g. jdoe2025" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                          <div className="relative group">
                            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-police-blue transition-colors" />
                            <input type="email" required className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all" placeholder="jdoe@example.com" />
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
                          <div className="relative group">
                            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-police-blue transition-colors" />
                            <input type="password" required className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all" placeholder="••••••••" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Confirm Password</label>
                          <div className="relative group">
                            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-police-blue transition-colors" />
                            <input type="password" required className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all" placeholder="••••••••" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">First Name</label>
                          <input type="text" required className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Last Name</label>
                          <input type="text" required className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                          <div className="relative group">
                            <Phone className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-police-blue transition-colors" />
                            <input type="tel" required className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all" placeholder="08012345678" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">State of Origin</label>
                          <div className="relative group">
                            <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-police-blue transition-colors" />
                            <select required className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all appearance-none">
                              <option value="">Select State</option>
                              <option value="kano">Kano</option>
                              <option value="lagos">Lagos</option>
                              <option value="abuja">Abuja</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-6"
                    >
                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">JAMB Registration Number</label>
                        <div className="relative group">
                          <GraduationCap className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-police-blue transition-colors" />
                          <input type="text" required className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all" placeholder="e.g. 202512345678AB" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">JAMB Score</label>
                          <input type="number" required className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all" placeholder="e.g. 250" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Year of Graduation</label>
                          <div className="relative group">
                            <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-police-blue transition-colors" />
                            <input type="number" required className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all" placeholder="2024" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  <div className="pt-8 flex items-center justify-between gap-6">
                    {step > 1 && (
                      <button
                        type="button"
                        onClick={() => setStep(step - 1)}
                        className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-police-blue transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" /> Previous Step
                      </button>
                    )}
                    
                    {step < 3 ? (
                      <button
                        type="button"
                        onClick={() => setStep(step + 1)}
                        className="ml-auto px-10 py-4 bg-police-blue text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-slate-900 transition-all shadow-xl shadow-police-blue/20 flex items-center gap-2"
                      >
                        Next Step <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="ml-auto px-10 py-4 bg-police-red text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-red-600 transition-all shadow-xl shadow-police-red/20 flex items-center gap-2"
                      >
                        {isLoading ? 'Creating Profile...' : 'Complete Registration'}
                        {!isLoading && <ArrowRight className="w-4 h-4" />}
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white py-8 border-t border-slate-200 text-center">
        <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.4em]">Nigeria Police Academy • Applicant Portal • 2025</p>
      </footer>
    </div>
  );
};
