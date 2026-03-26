import React from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  User, 
  LogOut, 
  Bell, 
  Shield, 
  Menu, 
  X,
  Printer,
  BookOpen,
  Award,
  Users
} from 'lucide-react';
import { motion } from 'motion/react';
import { useAuthStore } from '../store/useAuthStore';
import { cn } from '../lib/utils';
import { BackToTop } from '../components/BackToTop';

export const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const { user, logout } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/portal/login');
  };

  const cadetLinks = [
    { name: 'Dashboard', href: '/cadet/dashboard', icon: LayoutDashboard },
    { name: 'Academic Results', href: '/cadet/results/academic', icon: BookOpen },
    { name: 'Police Results', href: '/cadet/results/police', icon: Award },
    { name: 'Electronic Pass', href: '/cadet/pass', icon: Printer },
    { name: 'Profile', href: '/cadet/profile', icon: User },
  ];

  const applicantLinks = [
    { name: 'Application Status', href: '/applicant/status', icon: FileText },
    { name: 'Admission Form', href: '/applicant/form', icon: LayoutDashboard },
    { name: 'Applicant Profile', href: '/applicant/profile', icon: User },
  ];

  const staffLinks = [
    { name: 'Dashboard', href: '/staff/dashboard', icon: LayoutDashboard },
    { name: 'Result Management', href: '/staff/results', icon: Award },
    { name: 'Cadet Records', href: '/staff/cadets', icon: Users },
    { name: 'Profile', href: '/staff/profile', icon: User },
  ];

  const links = user?.role === 'CADET' ? cadetLinks : user?.role === 'STAFF' ? staffLinks : applicantLinks;

  return (
    <div className="min-h-screen bg-slate-50 flex text-police-blue font-sans">
      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 bg-police-blue text-white transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 shadow-2xl flex flex-col",
        !isSidebarOpen && "-translate-x-full"
      )}>
        {/* Sidebar Header */}
        <div className="p-8 flex items-center space-x-4 border-b border-white/5">
          <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center border border-white/10">
            <Shield className="w-6 h-6 text-police-gold" />
          </div>
          <div>
            <span className="block font-display font-black text-lg tracking-tight leading-none">POLAC</span>
            <span className="text-[10px] font-black text-police-gold uppercase tracking-[0.2em]">Institutional Portal</span>
          </div>
        </div>

        {/* User Identity Card */}
        <div className="p-6">
          <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-police-gold text-police-blue flex items-center justify-center font-black text-xl shadow-lg shadow-police-gold/20">
                {user?.name?.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="font-bold text-sm truncate">{user?.name}</p>
                <p className="text-[10px] text-blue-100/50 uppercase tracking-widest font-black">{user?.role}</p>
              </div>
            </div>
            {user?.cadetId && (
              <div className="pt-4 border-t border-white/5">
                <p className="text-[10px] text-blue-100/40 uppercase tracking-widest font-black mb-1">
                  {user.role === 'CADET' ? 'NPA Number' : user.role === 'APPLICANT' ? 'JAMB Reg. No' : 'Service ID'}
                </p>
                <p className="text-xs font-mono font-bold text-police-gold">{user.cadetId}</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="grow px-4 space-y-1.5 overflow-y-auto py-4">
          <p className="px-6 py-2 text-[9px] font-black text-blue-100/20 uppercase tracking-[0.4em] mb-2">Main Command Menu</p>
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "flex items-center space-x-4 px-6 py-4 rounded-2xl transition-all duration-500 group relative overflow-hidden",
                  isActive 
                    ? "bg-white text-police-blue font-black shadow-2xl shadow-black/20" 
                    : "hover:bg-white/5 text-blue-100/40 hover:text-white"
                )}
              >
                {isActive && (
                  <motion.div 
                    layoutId="active-pill"
                    className="absolute left-0 top-0 bottom-0 w-1.5 bg-police-gold"
                  />
                )}
                <Icon className={cn("w-5 h-5 transition-transform duration-500 group-hover:scale-110", isActive ? "text-police-blue" : "text-blue-100/20 group-hover:text-police-gold")} />
                <span className="text-[10px] uppercase tracking-[0.2em] font-black">{link.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-6 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 px-4 py-4 w-full rounded-2xl bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white transition-all duration-300 font-black text-[10px] uppercase tracking-[0.2em]"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out of Portal</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="grow flex flex-col min-w-0">
        <header className="h-24 bg-white border-b border-slate-200 flex items-center justify-between px-6 lg:px-12 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="lg:hidden p-3 bg-slate-100 rounded-xl text-police-blue">
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="hidden md:block">
              <h2 className="text-xl font-display font-bold text-police-blue tracking-tight">
                {links.find(l => l.href === location.pathname)?.name || 'Portal Overview'}
              </h2>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Nigeria Police Academy, Wudil</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-black uppercase tracking-widest">System Online</span>
            </div>
            
            <button className="p-3 bg-slate-50 text-police-blue hover:bg-police-blue hover:text-white rounded-2xl transition-all relative group">
              <Bell className="w-5 h-5" />
              <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="w-px h-10 bg-slate-200 mx-2"></div>
            
            <button className="flex items-center gap-3 p-1.5 pr-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-all border border-slate-200">
              <div className="w-10 h-10 rounded-xl bg-police-blue text-white flex items-center justify-center font-bold shadow-md">
                {user?.name?.charAt(0)}
              </div>
              <div className="text-left hidden lg:block">
                <p className="text-xs font-bold text-police-blue leading-none mb-1">{user?.name}</p>
                <p className="text-[9px] text-slate-400 uppercase tracking-widest font-black">Active Session</p>
              </div>
            </button>
          </div>
        </header>

        <main className="p-6 lg:p-12 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
      <BackToTop />

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-police-blue/60 backdrop-blur-sm z-40 lg:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};
