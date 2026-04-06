import React from 'react';
import { User, Mail, Phone, MapPin, Calendar, Award, Shield, Edit, Camera } from 'lucide-react';

export const CadetProfile = () => {
  const cadetInfo = {
    name: 'Cadet Johnson Adebayo',
    email: 'johnson.adebayo@polac.edu.ng',
    phone: '+234 801 234 5678',
    cadetId: 'POLAC/2024/001234',
    nin: '12345678901',
    dateOfBirth: '1998-05-15',
    address: 'Lagos, Nigeria',
    enrollmentDate: '2024-01-15',
    currentLevel: '300 Level',
    department: 'Police Professional Studies',
    gpa: '4.32',
    status: 'Active'
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white p-8 lg:p-12 rounded-[40px] border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-police-blue text-white text-[9px] font-black uppercase tracking-[0.3em] rounded-full mb-4">
            <Shield className="w-3 h-3 text-police-gold" /> Cadet Profile
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-black text-police-blue mb-4 tracking-tighter">Personal Information</h1>
          <p className="text-slate-500 max-w-xl text-lg font-medium leading-relaxed">Manage your personal details, contact information, and academic profile.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Photo & Basic Info */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm text-center">
            <div className="relative mb-6">
              <div className="w-32 h-32 bg-police-blue rounded-full mx-auto flex items-center justify-center text-white text-4xl font-bold">
                JA
              </div>
              <button className="absolute bottom-0 right-1/2 translate-x-16 w-10 h-10 bg-police-gold rounded-full flex items-center justify-center hover:bg-police-gold/80 transition-colors">
                <Camera className="w-5 h-5 text-white" />
              </button>
            </div>
            <h3 className="text-xl font-bold text-police-blue mb-2">{cadetInfo.name}</h3>
            <p className="text-slate-500 mb-4">{cadetInfo.cadetId}</p>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-widest rounded-full">
              <Shield className="w-3 h-3" /> {cadetInfo.status}
            </div>
          </div>

          {/* Academic Summary */}
          <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm mt-6">
            <h4 className="font-bold text-lg mb-6 flex items-center text-police-blue">
              <Award className="w-5 h-5 mr-3 text-police-blue" />
              Academic Summary
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Current Level</span>
                <span className="font-bold text-police-blue">{cadetInfo.currentLevel}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Department</span>
                <span className="font-bold text-police-blue">{cadetInfo.department}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Current GPA</span>
                <span className="font-bold text-police-blue">{cadetInfo.gpa}</span>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <button className="w-full py-3 bg-police-blue text-white font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-police-gold transition-colors">
                  View Full Transcript
                </button>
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
                    <span className="font-medium text-police-blue">{cadetInfo.name}</span>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Email Address</label>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <Mail className="w-5 h-5 text-slate-400" />
                    <span className="font-medium text-police-blue">{cadetInfo.email}</span>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Phone Number</label>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <Phone className="w-5 h-5 text-slate-400" />
                    <span className="font-medium text-police-blue">{cadetInfo.phone}</span>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Cadet ID</label>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <Shield className="w-5 h-5 text-slate-400" />
                    <span className="font-medium text-police-blue">{cadetInfo.cadetId}</span>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">NIN</label>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <Award className="w-5 h-5 text-slate-400" />
                    <span className="font-medium text-police-blue">{cadetInfo.nin}</span>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Date of Birth</label>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <Calendar className="w-5 h-5 text-slate-400" />
                    <span className="font-medium text-police-blue">{new Date(cadetInfo.dateOfBirth).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Address & Enrollment */}
          <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h4 className="font-bold text-xl text-police-blue">Additional Information</h4>
              <button className="text-[10px] font-black text-police-blue uppercase tracking-widest hover:underline flex items-center gap-2">
                <Edit className="w-3 h-3" /> Edit
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Address</label>
                <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <MapPin className="w-5 h-5 text-slate-400" />
                  <span className="font-medium text-police-blue">{cadetInfo.address}</span>
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Enrollment Date</label>
                <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <Calendar className="w-5 h-5 text-slate-400" />
                  <span className="font-medium text-police-blue">{new Date(cadetInfo.enrollmentDate).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
