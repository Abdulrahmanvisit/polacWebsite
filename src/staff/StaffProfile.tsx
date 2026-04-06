import React from 'react';
import { User, Mail, Phone, Calendar, Award, Shield, Edit, Camera, Briefcase, GraduationCap } from 'lucide-react';

export const StaffProfile = () => {
  const staffInfo = {
    name: 'Dr. Ahmed Bello',
    email: 'ahmed.bello@polac.edu.ng',
    phone: '+234 801 234 5679',
    staffId: 'STAFF/2020/001',
    department: 'Computer Science',
    position: 'Senior Lecturer',
    qualification: 'Ph.D. Computer Science',
    specialization: 'Data Structures & Algorithms',
    joinDate: '2020-01-15',
    address: 'Kano, Nigeria',
    publications: 12,
    yearsOfExperience: 8,
    status: 'Active'
  };

  const achievements = [
    { title: 'Best Researcher Award', year: '2023', description: 'Outstanding contribution to academic research' },
    { title: 'Teaching Excellence', year: '2022', description: 'Recognized for exceptional teaching performance' },
    { title: 'Department Head', year: '2021-2023', description: 'Led the Computer Science department' }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white p-8 lg:p-12 rounded-[40px] border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-600 text-white text-[9px] font-black uppercase tracking-[0.3em] rounded-full mb-4">
            <Shield className="w-3 h-3 text-police-gold" /> Staff Profile
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-black text-police-blue mb-4 tracking-tighter">Professional Information</h1>
          <p className="text-slate-500 max-w-xl text-lg font-medium leading-relaxed">Manage your professional details, qualifications, and academic achievements.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Photo & Basic Info */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm text-center">
            <div className="relative mb-6">
              <div className="w-32 h-32 bg-emerald-600 rounded-full mx-auto flex items-center justify-center text-white text-4xl font-bold">
                AB
              </div>
              <button className="absolute bottom-0 right-1/2 translate-x-16 w-10 h-10 bg-police-gold rounded-full flex items-center justify-center hover:bg-police-gold/80 transition-colors">
                <Camera className="w-5 h-5 text-white" />
              </button>
            </div>
            <h3 className="text-xl font-bold text-police-blue mb-2">{staffInfo.name}</h3>
            <p className="text-slate-500 mb-2">{staffInfo.position}</p>
            <p className="text-slate-500 mb-4">{staffInfo.staffId}</p>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-widest rounded-full">
              <Shield className="w-3 h-3" /> {staffInfo.status}
            </div>
          </div>

          {/* Academic Summary */}
          <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm mt-6">
            <h4 className="font-bold text-lg mb-6 flex items-center text-police-blue">
              <Award className="w-5 h-5 mr-3 text-police-blue" />
              Academic Profile
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Department</span>
                <span className="font-bold text-police-blue">{staffInfo.department}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Qualification</span>
                <span className="font-bold text-police-blue">{staffInfo.qualification}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Publications</span>
                <span className="font-bold text-police-blue">{staffInfo.publications}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Experience</span>
                <span className="font-bold text-police-blue">{staffInfo.yearsOfExperience} years</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h4 className="font-bold text-xl text-police-blue">Personal Information</h4>
              <button className="text-[10px] font-black text-police-blue uppercase tracking-widest hover:underline flex items-center gap-2">
                <Edit className="w-3 h-3" /> Edit
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Full Name</label>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <User className="w-5 h-5 text-slate-400" />
                    <span className="font-medium text-police-blue">{staffInfo.name}</span>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Email Address</label>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <Mail className="w-5 h-5 text-slate-400" />
                    <span className="font-medium text-police-blue">{staffInfo.email}</span>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Phone Number</label>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <Phone className="w-5 h-5 text-slate-400" />
                    <span className="font-medium text-police-blue">{staffInfo.phone}</span>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Staff ID</label>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <Shield className="w-5 h-5 text-slate-400" />
                    <span className="font-medium text-police-blue">{staffInfo.staffId}</span>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Position</label>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <Briefcase className="w-5 h-5 text-slate-400" />
                    <span className="font-medium text-police-blue">{staffInfo.position}</span>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Join Date</label>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <Calendar className="w-5 h-5 text-slate-400" />
                    <span className="font-medium text-police-blue">{new Date(staffInfo.joinDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Professional Information */}
          <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h4 className="font-bold text-xl text-police-blue">Professional Information</h4>
              <button className="text-[10px] font-black text-police-blue uppercase tracking-widest hover:underline flex items-center gap-2">
                <Edit className="w-3 h-3" /> Edit
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Highest Qualification</label>
                <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <GraduationCap className="w-5 h-5 text-slate-400" />
                  <span className="font-medium text-police-blue">{staffInfo.qualification}</span>
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Specialization</label>
                <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <Award className="w-5 h-5 text-slate-400" />
                  <span className="font-medium text-police-blue">{staffInfo.specialization}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
            <h4 className="font-bold text-xl text-police-blue mb-8">Achievements & Awards</h4>
            <div className="space-y-6">
              {achievements.map((achievement, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-10 h-10 bg-police-blue rounded-xl flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h5 className="font-bold text-police-blue mb-1">{achievement.title}</h5>
                    <p className="text-slate-600 text-sm mb-2">{achievement.description}</p>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{achievement.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};