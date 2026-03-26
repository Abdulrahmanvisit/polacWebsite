import React from 'react';
import { FileText, CheckCircle2, Clock, AlertCircle, Search, ArrowRight, Shield } from 'lucide-react';
import { motion } from 'motion/react';

export const ApplicantStatusPage = () => {
  const steps = [
    { id: 1, name: 'Registration', status: 'COMPLETED', date: 'Oct 12, 2025', desc: 'Initial registration and account creation successful.' },
    { id: 2, name: 'Document Upload', status: 'COMPLETED', date: 'Oct 14, 2025', desc: 'All required academic and personal documents received.' },
    { id: 3, name: 'NIN Verification', status: 'COMPLETED', date: 'Oct 15, 2025', desc: 'Identity verified via National Identity Management Commission.' },
    { id: 4, name: 'Screening Invitation', status: 'PENDING', date: 'Expected Nov 2025', desc: 'Awaiting scheduling for physical and medical screening.' },
    { id: 5, name: 'Final Admission', status: 'WAITING', date: '-', desc: 'Final decision based on cumulative performance scores.' },
  ];

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-white p-8 lg:p-12 rounded-[40px] border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-police-blue text-white text-[10px] font-black uppercase tracking-widest rounded-full mb-4">
              <Shield className="w-3 h-3" /> Admission Cycle 2025/2026
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-police-blue mb-2">Application Status</h1>
            <p className="text-slate-500 max-w-xl">Welcome back. Your application is currently being processed by the Academy Admissions Board. Please monitor this page for updates.</p>
          </div>
          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-3xl border border-slate-100">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
              <Clock className="w-6 h-6 text-police-blue" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Current Stage</p>
              <p className="font-bold text-police-blue">Document Verification</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Timeline */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 lg:p-10 rounded-[40px] border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-10">
              <h3 className="font-bold text-xl text-police-blue flex items-center">
                <FileText className="w-5 h-5 mr-3 text-police-blue" />
                Admission Progress
              </h3>
              <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-widest">60% Complete</span>
            </div>
            
            <div className="space-y-0 relative">
              {/* Vertical Line */}
              <div className="absolute `left-[23px]` top-4 bottom-4 w-0.5 bg-slate-100"></div>
              
              {steps.map((step, index) => (
                <motion.div 
                  key={step.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-8 pb-12 last:pb-0 relative group"
                >
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center border-4 border-white shadow-md relative z-10 transition-all duration-500",
                    step.status === 'COMPLETED' ? "bg-emerald-500 text-white" :
                    step.status === 'PENDING' ? "bg-police-blue text-white ring-4 ring-blue-50" :
                    "bg-slate-100 text-slate-300"
                  )}>
                    {step.status === 'COMPLETED' ? <CheckCircle2 className="w-5 h-5" /> : <span className="text-sm font-black">{step.id}</span>}
                  </div>
                  
                  <div className="grow pt-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <h4 className={cn(
                        "text-lg font-bold transition-colors",
                        step.status === 'WAITING' ? "text-slate-300" : "text-police-blue"
                      )}>
                        {step.name}
                      </h4>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{step.date}</span>
                        {step.status === 'PENDING' && (
                          <span className="w-2 h-2 bg-police-blue rounded-full animate-ping"></span>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-slate-500 leading-relaxed max-w-lg">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-8">
          {/* Next Steps Card */}
          <div className="bg-police-blue p-8 rounded-[40px] shadow-2xl text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
            <div className="relative z-10">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6 border border-white/10">
                <Search className="w-7 h-7 text-police-gold" />
              </div>
              <h4 className="text-xl font-bold mb-4">Physical Screening</h4>
              <p className="text-sm text-blue-100/70 mb-8 leading-relaxed">
                Successful candidates from the document verification stage will be invited for physical screening at the Academy campus in Wudil.
              </p>
              
              <div className="space-y-4">
                <p className="text-[10px] uppercase font-black text-police-gold tracking-widest">Required for Screening</p>
                <div className="space-y-3">
                  {['Original NIN Slip', "O'Level Result Printout", 'Birth Certificate', 'Local Govt. Indigene Form'].map((doc, i) => (
                    <div key={i} className="flex items-center gap-3 text-xs text-blue-50">
                      <div className="w-5 h-5 bg-white/10 rounded-lg flex items-center justify-center">
                        <CheckCircle2 className="w-3 h-3 text-police-gold" />
                      </div>
                      {doc}
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full mt-10 py-4 bg-white text-police-blue font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-police-gold transition-colors">
                Download Screening Guide
              </button>
            </div>
          </div>

          {/* Support Card */}
          <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-police-blue">Need Help?</h4>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed mb-6">
              If you notice any discrepancies in your application status or documents, please contact the admissions helpdesk immediately.
            </p>
            <button className="w-full py-4 border border-slate-200 text-police-blue font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
              Open Support Ticket <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

import { cn } from '../../lib/utils';
