import React from 'react';
import { BookOpen, Award, CheckCircle2, Clock, FileText, ChevronRight, Shield } from 'lucide-react';
import { motion } from 'motion/react';

const ResultTable = ({ title, results, isPolice }: { title: string, results: any[], isPolice: boolean }) => (
  <div className="bg-white rounded-[40px] shadow-sm border border-slate-200 overflow-hidden mb-8">
    <div className="bg-slate-50/50 px-10 py-6 border-b border-slate-200 flex items-center justify-between">
      <h3 className="font-bold text-police-blue flex items-center gap-3">
        <div className="w-8 h-8 bg-police-blue/5 rounded-lg flex items-center justify-center">
          <FileText className="w-4 h-4 text-police-blue" />
        </div>
        {title}
      </h3>
      <div className="flex items-center gap-4">
        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Session: 2024/2025</span>
        <div className="w-px h-4 bg-slate-200"></div>
        <span className="text-[9px] font-black text-emerald-600 uppercase tracking-widest flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3" /> Certified
        </span>
      </div>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50/30 text-slate-400 uppercase text-[9px] font-black tracking-[0.3em]">
          <tr>
            <th className="px-10 py-5">Course Code</th>
            <th className="px-10 py-5">Course Title</th>
            {!isPolice && <th className="px-10 py-5 text-center">Units</th>}
            <th className="px-10 py-5 text-center">{isPolice ? 'Percentage (%)' : 'Score'}</th>
            <th className="px-10 py-5 text-center">Grade</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {results.map((row, i) => (
            <tr key={i} className="hover:bg-slate-50/50 transition-all duration-300 group">
              <td className="px-10 py-6 font-bold text-police-blue group-hover:text-police-gold transition-colors">{row.code}</td>
              <td className="px-10 py-6 text-slate-600 font-medium">{row.title}</td>
              {!isPolice && <td className="px-10 py-6 text-center text-slate-500 font-mono">{row.units}</td>}
              <td className="px-10 py-6 text-center font-black text-police-blue text-lg">
                {row.score}{isPolice ? '%' : ''}
              </td>
              <td className="px-10 py-6 text-center">
                <span className={cn(
                  "px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest inline-block min-w-10",
                  row.grade === 'A' ? "bg-emerald-50 text-emerald-600 border border-emerald-100" :
                  row.grade === 'B' ? "bg-blue-50 text-blue-600 border border-blue-100" :
                  "bg-slate-50 text-slate-500 border border-slate-100"
                )}>
                  {row.grade}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="bg-slate-50/30 px-10 py-4 border-t border-slate-100 flex justify-end">
      <p className="text-[8px] font-black text-slate-300 uppercase tracking-[0.4em]">Official Transcript Record • Nigeria Police Academy</p>
    </div>
  </div>
);

import { cn } from '../lib/utils';

export const CadetResultsPage = ({ type }: { type: 'ACADEMIC' | 'POLICE' }) => {
  const isPolice = type === 'POLICE';

  const academicResults = [
    { code: 'CSC 301', title: 'Data Structures & Algorithms', units: 3, score: 82, grade: 'A' },
    { code: 'CSC 303', title: 'Operating Systems', units: 3, score: 75, grade: 'A' },
    { code: 'CSC 305', title: 'Database Management', units: 3, score: 68, grade: 'B' },
    { code: 'GST 311', title: 'Entrepreneurship Studies', units: 2, score: 71, grade: 'B' },
  ];

  const policeResults = [
    { code: 'PPS 301', title: 'Police Professional Studies III', score: 88, grade: 'A' },
    { code: 'LGS 301', title: 'Legal Studies (Criminal Law)', score: 82, grade: 'A' },
    { code: 'LBS 301', title: 'Liberal Studies (Social Science)', score: 75, grade: 'B' },
    { code: 'FLS 301', title: 'Field Studies (Tactical Ops)', score: 92, grade: 'A' },
    { code: 'ISS 301', title: 'Intelligence & Security Studies', score: 85, grade: 'A' },
  ];

  const results = isPolice ? policeResults : academicResults;

  // Calculate average for Police Wing
  const averageScore = isPolice 
    ? (results.reduce((acc, curr) => acc + curr.score, 0) / results.length).toFixed(2)
    : null;

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-white p-8 lg:p-12 rounded-[40px] border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-police-blue text-white text-[10px] font-black uppercase tracking-widest rounded-full mb-4">
              <Award className="w-3 h-3 text-police-gold" /> {isPolice ? 'Professional Wing' : 'Academic Wing'}
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-police-blue mb-2">
              {isPolice ? 'Police Training Results' : 'Academic Results'}
            </h1>
            <p className="text-slate-500">Viewing results for 300 Level, First Semester (2024/2025 Session).</p>
          </div>
          
          <div className="flex items-center gap-6 p-6 bg-slate-50 rounded-4xl border border-slate-100">
            <div className="text-right">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                {isPolice ? 'Overall Performance' : 'Cumulative GPA'}
              </p>
              <p className="text-3xl font-black text-police-blue">
                {isPolice ? `${averageScore}%` : '4.32'}
              </p>
            </div>
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-md border border-slate-100">
              {isPolice ? <Shield className="w-7 h-7 text-police-blue" /> : <BookOpen className="w-7 h-7 text-police-blue" />}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <ResultTable title="Semester Assessment" results={results} isPolice={isPolice} />
        </div>
        
        <div className="space-y-8">
          {/* Summary Card */}
          <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
            <h4 className="font-bold text-lg mb-8 flex items-center text-police-blue">
              <Clock className="w-5 h-5 mr-3 text-police-blue" />
              Result Summary
            </h4>
            <div className="space-y-5">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500 font-medium">Courses Taken</span>
                <span className="font-black text-police-blue">{results.length}</span>
              </div>
              {!isPolice && (
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500 font-medium">Total Credit Units</span>
                  <span className="font-black text-police-blue">11</span>
                </div>
              )}
              <div className="pt-5 border-t border-slate-100 flex justify-between items-center">
                <span className="font-bold text-police-blue">{isPolice ? 'Weighted Average' : 'Semester GPA'}</span>
                <span className="text-2xl font-black text-police-blue">
                  {isPolice ? `${averageScore}%` : '4.32'}
                </span>
              </div>
            </div>
          </div>

          {/* Institutional Notice */}
          <div className="bg-police-blue p-8 rounded-[40px] shadow-2xl text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
            <div className="relative z-10">
              <Shield className="w-10 h-10 text-police-gold mb-6" />
              <h4 className="text-xl font-bold mb-4">Official Transcript</h4>
              <p className="text-sm text-blue-100/70 mb-8 leading-relaxed">
                Official digital transcripts are verified by the Academy Registrar. You can request an e-copy for external verification.
              </p>
              <button className="w-full py-4 bg-white text-police-blue font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-police-gold transition-colors flex items-center justify-center gap-2">
                Request E-Transcript <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
