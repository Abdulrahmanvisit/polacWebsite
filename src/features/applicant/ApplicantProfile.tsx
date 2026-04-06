import React from 'react';
import { User, Mail, Phone, Calendar, Award, Shield, Edit, Camera, Clock, CheckCircle } from 'lucide-react';

export const ApplicantProfile = () => {
  const applicantInfo = {
    name: 'John Adebayo',
    email: 'john.adebayo@email.com',
    phone: '+234 801 234 5678',
    applicationId: 'APP/2024/001234',
    nin: '12345678901',
    dateOfBirth: '1998-05-15',
    address: 'Lagos, Nigeria',
    applicationDate: '2024-01-15',
    status: 'Under Review',
    jambScore: '285',
    preferredCourse: 'Computer Science',
    previousSchool: 'Government College Lagos',
    qualification: 'WAEC',
    emergencyContact: 'Mrs. Adebayo',
    emergencyPhone: '+234 802 345 6789'
  };

  const applicationSteps = [
    { step: 'Application Submitted', date: '2024-01-15', status: 'completed', description: 'Your application has been received and is being reviewed.' },
    { step: 'Document Verification', date: '2024-01-20', status: 'completed', description: 'All submitted documents have been verified.' },
    { step: 'Academic Assessment', date: '2024-01-25', status: 'in-progress', description: 'Your academic qualifications are being evaluated.' },
    { step: 'Medical Examination', date: null, status: 'pending', description: 'Medical fitness test scheduled.' },
    { step: 'Interview', date: null, status: 'pending', description: 'Panel interview with academy officials.' },
    { step: 'Final Selection', date: null, status: 'pending', description: 'Final admission decision.' }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white p-8 lg:p-12 rounded-[40px] border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-police-blue text-white text-[9px] font-black uppercase tracking-[0.3em] rounded-full mb-4">
            <Shield className="w-3 h-3 text-police-gold" /> Applicant Profile
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-black text-police-blue mb-4 tracking-tighter">Application Status</h1>
          <p className="text-slate-500 max-w-xl text-lg font-medium leading-relaxed">Track your admission application progress and manage your profile information.</p>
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
            <h3 className="text-xl font-bold text-police-blue mb-2">{applicantInfo.name}</h3>
            <p className="text-slate-500 mb-2">{applicantInfo.applicationId}</p>
            <p className="text-slate-500 mb-4">{applicantInfo.preferredCourse}</p>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-700 text-[10px] font-black uppercase tracking-widest rounded-full">
              <Clock className="w-3 h-3" /> {applicantInfo.status}
            </div>
          </div>

          {/* Application Summary */}
          <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm mt-6">
            <h4 className="font-bold text-lg mb-6 flex items-center text-police-blue">
              <Award className="w-5 h-5 mr-3 text-police-blue" />
              Application Summary
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">JAMB Score</span>
                <span className="font-bold text-police-blue">{applicantInfo.jambScore}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Previous School</span>
                <span className="font-bold text-police-blue text-sm">{applicantInfo.previousSchool}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Qualification</span>
                <span className="font-bold text-police-blue">{applicantInfo.qualification}</span>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <button className="w-full py-3 bg-police-blue text-white font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-police-gold transition-colors">
                  Download Application
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Application Progress & Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Application Progress */}
          <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
            <h4 className="font-bold text-xl text-police-blue mb-8">Application Progress</h4>
            <div className="space-y-6">
              {applicationSteps.map((step, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                    step.status === 'completed' ? 'bg-emerald-100 text-emerald-600' :
                    step.status === 'in-progress' ? 'bg-blue-100 text-blue-600' :
                    'bg-slate-100 text-slate-400'
                  }`}>
                    {step.status === 'completed' ? <CheckCircle className="w-5 h-5" /> :
                     step.status === 'in-progress' ? <Clock className="w-5 h-5" /> :
                     <div className="w-3 h-3 bg-current rounded-full" />}
                  </div>
                  <div className="flex-1">
                    <h5 className="font-bold text-police-blue mb-1">{step.step}</h5>
                    <p className="text-slate-600 text-sm mb-2">{step.description}</p>
                    {step.date && (
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        {new Date(step.date).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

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
                    <span className="font-medium text-police-blue">{applicantInfo.name}</span>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Email Address</label>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <Mail className="w-5 h-5 text-slate-400" />
                    <span className="font-medium text-police-blue">{applicantInfo.email}</span>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Phone Number</label>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <Phone className="w-5 h-5 text-slate-400" />
                    <span className="font-medium text-police-blue">{applicantInfo.phone}</span>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Application ID</label>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <Shield className="w-5 h-5 text-slate-400" />
                    <span className="font-medium text-police-blue">{applicantInfo.applicationId}</span>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">NIN</label>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <Award className="w-5 h-5 text-slate-400" />
                    <span className="font-medium text-police-blue">{applicantInfo.nin}</span>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Date of Birth</label>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <Calendar className="w-5 h-5 text-slate-400" />
                    <span className="font-medium text-police-blue">{new Date(applicantInfo.dateOfBirth).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h4 className="font-bold text-xl text-police-blue">Emergency Contact</h4>
              <button className="text-[10px] font-black text-police-blue uppercase tracking-widest hover:underline flex items-center gap-2">
                <Edit className="w-3 h-3" /> Edit
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Contact Name</label>
                <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <User className="w-5 h-5 text-slate-400" />
                  <span className="font-medium text-police-blue">{applicantInfo.emergencyContact}</span>
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Contact Phone</label>
                <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <Phone className="w-5 h-5 text-slate-400" />
                  <span className="font-medium text-police-blue">{applicantInfo.emergencyPhone}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};