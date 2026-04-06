import React from 'react';
import { BookOpen, Award, Calendar, TrendingUp, Clock, FileText, Shield } from 'lucide-react';
import { motion } from 'motion/react';

export const CadetDashboard = () => {
  const stats = [
    { label: 'Current GPA', value: '4.32', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Courses This Semester', value: '5', icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Attendance Rate', value: '98%', icon: Calendar, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Pending Assignments', value: '2', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white p-8 lg:p-12 rounded-[40px] border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-police-blue text-white text-[9px] font-black uppercase tracking-[0.3em] rounded-full mb-4">
            <Shield className="w-3 h-3 text-police-gold" /> Cadet Portal
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-black text-police-blue mb-4 tracking-tighter">Welcome, Cadet Johnson</h1>
          <p className="text-slate-500 max-w-xl text-lg font-medium leading-relaxed">Track your academic progress, view results, and manage your cadet profile.</p>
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
            className="bg-white p-8 rounded-4xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 flex items-center gap-6 group"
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
        {/* Recent Results */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-xl text-police-blue">Recent Results</h3>
            <button className="text-[10px] font-black text-police-blue uppercase tracking-widest hover:underline">View All Results</button>
          </div>
          <div className="space-y-4">
            {[
              { course: 'CSC 301', title: 'Data Structures & Algorithms', grade: 'A', score: '82%', date: '2 weeks ago' },
              { course: 'PPS 301', title: 'Police Professional Studies III', grade: 'A', score: '88%', date: '1 week ago' },
              { course: 'GST 311', title: 'Entrepreneurship Studies', grade: 'B', score: '71%', date: '3 days ago' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <Award className="w-5 h-5 text-police-blue" />
                  </div>
                  <div>
                    <p className="font-bold text-police-blue">{item.course}</p>
                    <p className="text-sm text-slate-600">{item.title}</p>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{item.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-2 block ${
                    item.grade === 'A' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {item.grade}
                  </span>
                  <p className="text-sm font-bold text-police-blue">{item.score}</p>
                </div>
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
                <FileText className="w-4 h-4" /> View Full Results
              </button>
              <button className="w-full py-4 bg-white/10 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-white/20 transition-colors flex items-center justify-center gap-2 border border-white/10">
                <Calendar className="w-4 h-4" /> Check Schedule
              </button>
              <button className="w-full py-4 bg-white/10 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-white/20 transition-colors flex items-center justify-center gap-2 border border-white/10">
                <Shield className="w-4 h-4" /> Update Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};