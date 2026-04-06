import React, { useState } from 'react';
import { Users, Search, Eye, Edit, UserCheck, AlertTriangle, GraduationCap, Shield, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

export const StaffCadets = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('all');

  const cadets = [
    {
      id: 'POLAC/2024/001234',
      name: 'Johnson Adebayo',
      email: 'johnson.adebayo@polac.edu.ng',
      level: '300',
      department: 'Police Professional Studies',
      gpa: '4.32',
      status: 'Active',
      enrollmentDate: '2024-01-15',
      attendance: '98%',
      warnings: 0
    },
    {
      id: 'POLAC/2024/001235',
      name: 'Sarah Okon',
      email: 'sarah.okon@polac.edu.ng',
      level: '300',
      department: 'Computer Science',
      gpa: '3.85',
      status: 'Active',
      enrollmentDate: '2024-01-15',
      attendance: '95%',
      warnings: 1
    },
    {
      id: 'POLAC/2024/001236',
      name: 'Michael Eze',
      email: 'michael.eze@polac.edu.ng',
      level: '200',
      department: 'Police Professional Studies',
      gpa: '4.12',
      status: 'Active',
      enrollmentDate: '2023-01-15',
      attendance: '97%',
      warnings: 0
    },
    {
      id: 'POLAC/2024/001237',
      name: 'Grace Nwosu',
      email: 'grace.nwosu@polac.edu.ng',
      level: '400',
      department: 'Law',
      gpa: '4.45',
      status: 'Active',
      enrollmentDate: '2022-01-15',
      attendance: '99%',
      warnings: 0
    }
  ];

  const stats = [
    { label: 'Total Cadets', value: '4,850', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active Cadets', value: '4,723', icon: UserCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'With Warnings', value: '127', icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Graduating Soon', value: '245', icon: GraduationCap, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const filteredCadets = cadets.filter(cadet => {
    const matchesSearch = cadet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cadet.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cadet.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = selectedLevel === 'all' || cadet.level === selectedLevel;
    return matchesSearch && matchesLevel;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white p-8 lg:p-12 rounded-[40px] border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600 text-white text-[9px] font-black uppercase tracking-[0.3em] rounded-full mb-4">
            <Users className="w-3 h-3" /> Cadet Records
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-black text-police-blue mb-4 tracking-tighter">Cadet Management System</h1>
          <p className="text-slate-500 max-w-xl text-lg font-medium leading-relaxed">Monitor cadet progress, attendance, and academic performance across all levels.</p>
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

      {/* Search and Filters */}
      <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
          <h3 className="font-bold text-xl text-police-blue">Cadet Directory</h3>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search cadets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:ring-2 focus:ring-police-blue outline-none w-64"
              />
            </div>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:ring-2 focus:ring-police-blue outline-none"
            >
              <option value="all">All Levels</option>
              <option value="100">100 Level</option>
              <option value="200">200 Level</option>
              <option value="300">300 Level</option>
              <option value="400">400 Level</option>
            </select>
          </div>
        </div>

        {/* Cadets Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50/30 text-slate-400 uppercase text-[9px] font-black tracking-[0.3em]">
              <tr>
                <th className="px-6 py-5">Cadet</th>
                <th className="px-6 py-5">Level/Department</th>
                <th className="px-6 py-5">Academic</th>
                <th className="px-6 py-5">Attendance</th>
                <th className="px-6 py-5">Status</th>
                <th className="px-6 py-5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCadets.map((cadet, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-all duration-300">
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-police-blue rounded-full flex items-center justify-center text-white font-bold">
                        {cadet.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-bold text-police-blue">{cadet.name}</p>
                        <p className="text-slate-600 text-sm">{cadet.id}</p>
                        <p className="text-slate-500 text-sm">{cadet.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <p className="font-medium text-police-blue">{cadet.level} Level</p>
                    <p className="text-slate-600 text-sm">{cadet.department}</p>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-slate-400" />
                      <span className="font-bold text-police-blue">GPA: {cadet.gpa}</span>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <span className="font-medium text-police-blue">{cadet.attendance}</span>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        cadet.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {cadet.status}
                      </span>
                      {cadet.warnings > 0 && (
                        <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded-full text-[10px] font-black">
                          {cadet.warnings}W
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-2">
                      <button className="p-2 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                        <Eye className="w-4 h-4 text-slate-600" />
                      </button>
                      <button className="p-2 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                        <Edit className="w-4 h-4 text-slate-600" />
                      </button>
                      <button className="p-2 bg-police-blue text-white rounded-xl hover:bg-police-gold transition-colors">
                        <Shield className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredCadets.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">No cadets found matching your search criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};