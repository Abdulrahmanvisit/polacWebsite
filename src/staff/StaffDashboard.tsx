import React from 'react';
import { Users, FileText, Settings, Search, Bell, Shield, Award, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

export const StaffDashboard = () => {
  const stats = [
    { label: 'Total Cadets', value: '4,850', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Results Pending', value: '12', icon: FileText, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Active Courses', value: '24', icon: BookOpen, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'System Alerts', value: '0', icon: Bell, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white p-8 lg:p-12 rounded-[40px] border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-600 text-white text-[9px] font-black uppercase tracking-[0.3em] rounded-full mb-4">
            <Shield className="w-3 h-3" /> Staff Management Portal
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-black text-police-blue mb-4 tracking-tighter">Welcome, Dr. Bello</h1>
          <p className="text-slate-500 max-w-xl text-lg font-medium leading-relaxed">Manage results, track cadet performance, and oversee academic activities for the Police Wing.</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 flex items-center gap-6 group"
          >
            <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}>
              <stat.icon className="w-7 h-7" />
            </div>
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{stat.label}</p>
              <p className="text-2xl font-black text-police-blue">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activities */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-xl text-police-blue">Recent Result Uploads</h3>
            <button className="text-[10px] font-black text-police-blue uppercase tracking-widest hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {[
              { course: 'PPS 301', level: '300L', date: '2 hours ago', status: 'Published' },
              { course: 'LGS 101', level: '100L', date: '5 hours ago', status: 'Draft' },
              { course: 'ISS 401', level: '400L', date: 'Yesterday', status: 'Published' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <Award className="w-5 h-5 text-police-blue" />
                  </div>
                  <div>
                    <p className="font-bold text-police-blue">{item.course}</p>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{item.level} • {item.date}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                  item.status === 'Published' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-police-blue p-8 rounded-[40px] shadow-2xl text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
          <div className="relative z-10">
            <h4 className="text-xl font-bold mb-6">Quick Actions</h4>
            <div className="space-y-4">
              <button className="w-full py-4 bg-white text-police-blue font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-police-gold transition-colors flex items-center justify-center gap-2">
                <FileText className="w-4 h-4" /> Upload New Results
              </button>
              <button className="w-full py-4 bg-white/10 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-white/20 transition-colors flex items-center justify-center gap-2 border border-white/10">
                <Users className="w-4 h-4" /> Manage Cadets
              </button>
              <button className="w-full py-4 bg-white/10 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-white/20 transition-colors flex items-center justify-center gap-2 border border-white/10">
                <Search className="w-4 h-4" /> Search Records
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
