import React, { useState } from 'react';
import { FileText, Upload, Download, Eye, Edit, CheckCircle, Clock, AlertCircle, Users } from 'lucide-react';
import { motion } from 'motion/react';

export const StaffResults = () => {
  const [selectedSemester, setSelectedSemester] = useState('2024/2025');
  const [selectedLevel, setSelectedLevel] = useState('300');

  const results = [
    {
      id: '1',
      courseCode: 'CSC 301',
      courseTitle: 'Data Structures & Algorithms',
      level: '300',
      semester: 'First',
      session: '2024/2025',
      status: 'Published',
      uploadedBy: 'Dr. Bello',
      uploadDate: '2024-12-15',
      studentCount: 45,
      averageScore: 78.5
    },
    {
      id: '2',
      courseCode: 'PPS 301',
      courseTitle: 'Police Professional Studies III',
      level: '300',
      semester: 'First',
      session: '2024/2025',
      status: 'Draft',
      uploadedBy: 'Dr. Bello',
      uploadDate: '2024-12-14',
      studentCount: 42,
      averageScore: 82.3
    },
    {
      id: '3',
      courseCode: 'LGS 301',
      courseTitle: 'Legal Studies (Criminal Law)',
      level: '300',
      semester: 'First',
      session: '2024/2025',
      status: 'Pending Review',
      uploadedBy: 'Prof. Adebayo',
      uploadDate: '2024-12-13',
      studentCount: 38,
      averageScore: 75.8
    }
  ];

  const stats = [
    { label: 'Total Results', value: '156', icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Published', value: '142', icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Pending Review', value: '8', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Draft', value: '6', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white p-8 lg:p-12 rounded-[40px] border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-600 text-white text-[9px] font-black uppercase tracking-[0.3em] rounded-full mb-4">
            <FileText className="w-3 h-3" /> Result Management
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-black text-police-blue mb-4 tracking-tighter">Academic Results Portal</h1>
          <p className="text-slate-500 max-w-xl text-lg font-medium leading-relaxed">Upload, review, and manage cadet academic and professional training results.</p>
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

      {/* Filters and Actions */}
      <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
          <h3 className="font-bold text-xl text-police-blue">Result Management</h3>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex gap-4">
              <select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:ring-2 focus:ring-police-blue outline-none"
              >
                <option value="2024/2025">2024/2025 Session</option>
                <option value="2023/2024">2023/2024 Session</option>
              </select>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:ring-2 focus:ring-police-blue outline-none"
              >
                <option value="100">100 Level</option>
                <option value="200">200 Level</option>
                <option value="300">300 Level</option>
                <option value="400">400 Level</option>
              </select>
            </div>
            <button className="px-6 py-3 bg-police-blue text-white font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-police-gold transition-colors flex items-center gap-2">
              <Upload className="w-4 h-4" /> Upload New Results
            </button>
          </div>
        </div>

        {/* Results Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50/30 text-slate-400 uppercase text-[9px] font-black tracking-[0.3em]">
              <tr>
                <th className="px-6 py-5">Course</th>
                <th className="px-6 py-5">Level/Semester</th>
                <th className="px-6 py-5">Students</th>
                <th className="px-6 py-5">Average Score</th>
                <th className="px-6 py-5">Status</th>
                <th className="px-6 py-5">Uploaded By</th>
                <th className="px-6 py-5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {results.map((result, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-all duration-300">
                  <td className="px-6 py-6">
                    <div>
                      <p className="font-bold text-police-blue">{result.courseCode}</p>
                      <p className="text-slate-600 text-sm">{result.courseTitle}</p>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <p className="font-medium text-police-blue">{result.level}L</p>
                    <p className="text-slate-500 text-sm">{result.semester} Semester</p>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-slate-400" />
                      <span className="font-medium">{result.studentCount}</span>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <span className="font-bold text-police-blue">{result.averageScore}%</span>
                  </td>
                  <td className="px-6 py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      result.status === 'Published' ? 'bg-emerald-100 text-emerald-700' :
                      result.status === 'Draft' ? 'bg-amber-100 text-amber-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {result.status}
                    </span>
                  </td>
                  <td className="px-6 py-6">
                    <p className="font-medium text-police-blue">{result.uploadedBy}</p>
                    <p className="text-slate-500 text-sm">{new Date(result.uploadDate).toLocaleDateString()}</p>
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
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};