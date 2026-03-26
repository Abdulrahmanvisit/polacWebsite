import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Lock, User, ArrowRight, GraduationCap, UserPlus, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuthStore } from '../store/useAuthStore';
import { UserRole } from '../types';
import { cn } from '../lib/utils';

export const LoginPage = () => {
  const [portal, setPortal] = React.useState<'SELECT' | 'CADET' | 'APPLICANT' | 'STAFF'>('SELECT');
  const [nin, setNin] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      const isCadet = portal === 'CADET';
      const isStaff = portal === 'STAFF';
      const mockUser = {
        id: '1',
        name: isCadet ? 'Cadet John Doe' : isStaff ? 'Staff Dr. Bello' : 'Applicant Jane Smith',
        email: 'user@example.com',
        role: isCadet ? UserRole.CADET : isStaff ? UserRole.STAFF : UserRole.APPLICANT,
        cadetId: isCadet ? 'NPA/01/12/2021/0893' : isStaff ? 'STAFF/2021/001' : '202512345678AB',
      };
      
      setAuth(mockUser, 'mock-jwt-token');
      setIsLoading(false);
      
      if (mockUser.role === UserRole.CADET) {
        navigate('/cadet/dashboard');
      } else if (mockUser.role === UserRole.STAFF) {
        navigate('/staff/dashboard');
      } else {
        navigate('/applicant/status');
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row overflow-hidden">
      {/* Left Side: Institutional Branding & Info */}
      <div className="hidden lg:flex lg:w-1/2 bg-police-blue relative items-center justify-center p-12 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/polac-portal/1200/1200" 
            alt="Academy" 
            className="w-full h-full object-cover opacity-30 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-br from-police-blue via-police-blue/90 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex p-4 bg-white/10 backdrop-blur-md rounded-3xl border border-white/10 mb-8">
              <Shield className="w-12 h-12 text-police-gold" />
            </div>
            <h1 className="text-5xl font-display font-black text-white mb-6 leading-tight">
              Nigeria Police <br /> <span className="text-police-gold">Academy Portal</span>
            </h1>
            <p className="text-xl text-blue-100/70 mb-12 leading-relaxed">
              The official gateway for Cadets and Applicants of the Nigeria Police Academy, Wudil. Access your academic records, track applications, and manage your institutional profile.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                <h4 className="text-police-gold font-black text-xs uppercase tracking-widest mb-2">Security</h4>
                <p className="text-sm text-blue-100/60">Encrypted access and secure data handling.</p>
              </div>
              <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                <h4 className="text-police-gold font-black text-xs uppercase tracking-widest mb-2">Support</h4>
                <p className="text-sm text-blue-100/60">24/7 technical assistance for all users.</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Decorative Element */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-police-gold via-police-red to-police-gold opacity-50"></div>
      </div>

      {/* Right Side: Login Form */}
      <div className="grow flex items-center justify-center p-6 lg:p-12 bg-slate-50">
        <div className="max-w-md w-full">
          <div className="lg:hidden flex justify-center mb-12">
            <div className="p-3 bg-police-blue rounded-2xl">
              <Shield className="w-10 h-10 text-police-gold" />
            </div>
          </div>

          <AnimatePresence mode="wait">
            {portal === 'SELECT' ? (
              <motion.div
                key="select"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="text-center lg:text-left">
                  <h2 className="text-3xl font-display font-bold text-police-blue mb-2">Select Portal</h2>
                  <p className="text-slate-500">Choose your destination to continue to the login page.</p>
                </div>

                <div className="space-y-4">
                  <button 
                    onClick={() => setPortal('CADET')}
                    className="w-full group bg-white p-6 rounded-3xl border border-slate-200 hover:border-police-blue hover:shadow-xl transition-all duration-300 flex items-center gap-6 text-left"
                  >
                    <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center group-hover:bg-police-blue group-hover:text-white transition-colors">
                      <GraduationCap className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-police-blue">Cadet Portal</h3>
                      <p className="text-sm text-slate-500">Results, Passes & Training Records</p>
                    </div>
                    <ArrowRight className="ml-auto w-5 h-5 text-slate-300 group-hover:text-police-blue group-hover:translate-x-1 transition-all" />
                  </button>

                  <button 
                    onClick={() => setPortal('APPLICANT')}
                    className="w-full group bg-white p-6 rounded-3xl border border-slate-200 hover:border-police-red hover:shadow-xl transition-all duration-300 flex items-center gap-6 text-left"
                  >
                    <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center group-hover:bg-police-red group-hover:text-white transition-colors">
                      <UserPlus className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-police-blue">Applicant Portal</h3>
                      <p className="text-sm text-slate-500">Admission Status & Forms</p>
                    </div>
                    <ArrowRight className="ml-auto w-5 h-5 text-slate-300 group-hover:text-police-red group-hover:translate-x-1 transition-all" />
                  </button>

                  <button 
                    onClick={() => setPortal('STAFF')}
                    className="w-full group bg-white p-6 rounded-3xl border border-slate-200 hover:border-emerald-500 hover:shadow-xl transition-all duration-300 flex items-center gap-6 text-left"
                  >
                    <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                      <User className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-police-blue">Staff Portal</h3>
                      <p className="text-sm text-slate-500">Academic Records & Management</p>
                    </div>
                    <ArrowRight className="ml-auto w-5 h-5 text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                  </button>
                </div>

                <div className="pt-8 border-t border-slate-200">
                  <p className="text-sm text-slate-500 text-center lg:text-left">
                    New applicant? <Link to="/" className="text-police-blue font-bold hover:underline">Check Admission Guidelines</Link>
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="login"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <button 
                  onClick={() => setPortal('SELECT')}
                  className="flex items-center text-slate-400 hover:text-police-blue mb-8 transition-colors text-sm font-bold uppercase tracking-widest"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" /> Back to Selection
                </button>

                <div className="mb-10">
                  <h2 className="text-3xl font-display font-bold text-police-blue mb-2">
                    {portal === 'CADET' ? 'Cadet Login' : portal === 'STAFF' ? 'Staff Login' : 'Applicant Login'}
                  </h2>
                  <p className="text-slate-500">
                    Please provide your {portal === 'CADET' ? 'NPA Number' : portal === 'STAFF' ? 'Staff ID' : 'JAMB Reg. Number or Username'} and password.
                  </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] mb-3 ml-1">
                        {portal === 'CADET' ? 'NPA Number' : portal === 'STAFF' ? 'Staff ID Number' : 'JAMB Reg. Number / Username'}
                      </label>
                      <div className="relative group">
                        <div className="absolute inset-0 bg-police-blue/5 rounded-2xl group-focus-within:bg-transparent transition-colors"></div>
                        <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-police-blue transition-colors z-10" />
                        <input
                          type="text"
                          required
                          value={nin}
                          onChange={(e) => setNin(e.target.value)}
                          className="w-full pl-14 pr-6 py-5 bg-transparent border-2 border-slate-100 rounded-2xl text-police-blue font-bold focus:border-police-blue focus:ring-0 outline-none transition-all relative z-0"
                          placeholder={
                            portal === 'CADET' ? "NPA/XX/XX/20XX/XXXX" : 
                            portal === 'STAFF' ? "STAFF/2021/XXX" : 
                            "Enter JAMB Reg. No or Username"
                          }
                        />
                      </div>
                    </div>
  
                    <div>
                      <label className="block text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] mb-3 ml-1">Password</label>
                      <div className="relative group">
                        <div className="absolute inset-0 bg-police-blue/5 rounded-2xl group-focus-within:bg-transparent transition-colors"></div>
                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-police-blue transition-colors z-10" />
                        <input
                          type="password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full pl-14 pr-6 py-5 bg-transparent border-2 border-slate-100 rounded-2xl text-police-blue font-bold focus:border-police-blue focus:ring-0 outline-none transition-all relative z-0"
                          placeholder="••••••••"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-police-blue focus:ring-police-blue" />
                      <span className="text-sm text-slate-500 group-hover:text-police-blue transition-colors">Remember me</span>
                    </label>
                    <a href="#" className="text-sm font-bold text-police-blue hover:underline">Forgot Password?</a>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className={cn(
                      "w-full h-16 rounded-2xl flex items-center justify-center space-x-2 font-bold text-lg transition-all duration-300 shadow-lg",
                      portal === 'CADET' ? "bg-police-blue text-white hover:bg-slate-900" : 
                      portal === 'STAFF' ? "bg-emerald-600 text-white hover:bg-emerald-700" : 
                      "bg-police-red text-white hover:bg-red-600",
                      isLoading && "opacity-50 cursor-not-allowed"
                    )}
                  >
                    {isLoading ? (
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <span>Sign In to Portal</span>
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                  <div className="pt-6 text-center">
                    {portal === 'APPLICANT' && (
                      <p className="text-sm text-slate-500">
                        Don't have an account? <Link to="/applicant/register" className="text-police-red font-bold hover:underline">Create Applicant Profile</Link>
                      </p>
                    )}
                  </div>
                </form>

                <div className="mt-12 p-6 bg-blue-50 rounded-2xl border border-blue-100">
                  <div className="flex gap-4">
                    <Shield className="w-5 h-5 text-police-blue shrink-0" />
                    <p className="text-xs text-slate-600 leading-relaxed">
                      This is a secure institutional system. Unauthorized access attempts are monitored and logged. By signing in, you agree to the Academy's IT usage policy.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
