import React from 'react';
import { Shield, User, Calendar, MapPin, Award, FileText, Send, CheckCircle2, Lock } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useReactToPrint } from 'react-to-print';
import { QRCodeSVG } from 'qrcode.react';
import { cn } from '../lib/utils';

export const CadetPass = () => {
  const { user } = useAuthStore();
  const componentRef = React.useRef<HTMLDivElement>(null);
  const [destination, setDestination] = React.useState('');
  const [startDate, setStartDate] = React.useState('');
  const [endDate, setEndDate] = React.useState('');
  const [isRequested, setIsRequested] = React.useState(false);
  const [isApproved, setIsApproved] = React.useState(false);

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
  });

  const handleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setIsRequested(true);
    // Mock approval after 2 seconds
    setTimeout(() => {
      setIsApproved(true);
    }, 2000);
  };

  const passUrl = `${window.location.origin}/verify/pass/${user?.cadetId?.replace(/\//g, '-')}`;

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-white p-8 lg:p-12 rounded-[40px] border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-police-blue text-white text-[10px] font-black uppercase tracking-widest rounded-full mb-4">
              <Shield className="w-3 h-3 text-police-gold" /> Electronic Pass System
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-police-blue mb-2">Cadet Movement Pass</h1>
            <p className="text-slate-500 max-w-xl">Request and manage your official vacation and movement passes digitally.</p>
          </div>
          {isApproved && (
            <button
              onClick={() => handlePrint()}
              className="flex items-center gap-3 px-8 py-4 bg-police-blue text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-slate-900 transition-all shadow-xl shadow-police-blue/20"
            >
              <Award className="w-4 h-4 text-police-gold" />
              <span>Print Official Pass</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Request Form */}
        <div className="space-y-8">
          {!isRequested ? (
            <div className="bg-white p-8 lg:p-10 rounded-[40px] border border-slate-200 shadow-sm">
              <h3 className="font-bold text-xl text-police-blue mb-8 flex items-center gap-3">
                <Send className="w-5 h-5 text-police-blue" />
                Request New Pass
              </h3>
              <form onSubmit={handleRequest} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Authorized Destination</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                    <input
                      type="text"
                      required
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-police-blue focus:ring-2 focus:ring-police-blue outline-none transition-all"
                      placeholder="e.g. Kano City, Lagos, Abuja"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Vacation Start</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                      <input
                        type="date"
                        required
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-police-blue focus:ring-2 focus:ring-police-blue outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Vacation End</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                      <input
                        type="date"
                        required
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-police-blue focus:ring-2 focus:ring-police-blue outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-5 bg-police-blue text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl hover:bg-slate-900 transition-all shadow-lg"
                >
                  Submit Pass Request
                </button>
              </form>
            </div>
          ) : (
            <div className="bg-white p-12 rounded-[40px] border border-slate-200 shadow-sm text-center">
              <div className={cn(
                "w-20 h-20 mx-auto rounded-3xl flex items-center justify-center mb-6 transition-all duration-500",
                isApproved ? "bg-emerald-100 text-emerald-600" : "bg-blue-50 text-police-blue animate-pulse"
              )}>
                {isApproved ? <CheckCircle2 className="w-10 h-10" /> : <FileText className="w-10 h-10" />}
              </div>
              <h3 className="text-2xl font-bold text-police-blue mb-2">
                {isApproved ? 'Pass Approved' : 'Request Pending'}
              </h3>
              <p className="text-slate-500 mb-8">
                {isApproved 
                  ? 'Your electronic pass has been verified and signed by the Academy management.' 
                  : 'Your request has been submitted to the CP Courses for approval. Please wait.'}
              </p>
              {isApproved && (
                <button 
                  onClick={() => setIsRequested(false)}
                  className="text-[10px] font-black text-police-blue uppercase tracking-widest hover:underline"
                >
                  Request Another Pass
                </button>
              )}
            </div>
          )}

          <div className="bg-amber-50 p-8 rounded-[40px] border border-amber-100">
            <h4 className="font-bold text-amber-800 mb-4 flex items-center gap-2">
              <Shield className="w-4 h-4" /> Usage Regulations
            </h4>
            <p className="text-sm text-amber-700 leading-relaxed">
              This electronic pass is a legal document. The QR code contains encrypted data that will be verified at the Academy gates and by security personnel. Any attempt to forge or alter this document will result in immediate disciplinary action.
            </p>
          </div>
        </div>

        {/* Pass Preview */}
        <div className="relative">
          <div className={cn(
            "transition-all duration-700",
            !isApproved ? "opacity-20 grayscale pointer-events-none scale-95" : "opacity-100"
          )}>
            <div ref={componentRef} className="print:p-0">
              <div className="w-full max-w-120 mx-auto bg-white border-4 border-police-blue rounded-4xl overflow-hidden shadow-2xl print:shadow-none">
                {/* Header */}
                <div className="bg-police-blue p-8 text-center text-white relative">
                  <div className="absolute top-6 left-8">
                    <Shield className="w-12 h-12 text-police-gold" />
                  </div>
                  <h2 className="text-xl font-display font-black uppercase tracking-tight leading-none mb-1">Nigeria Police Academy</h2>
                  <p className="text-[10px] text-police-gold font-black tracking-[0.3em] uppercase">Wudil, Kano State</p>
                  <div className="mt-4 bg-police-gold text-police-blue text-[10px] font-black py-1 px-6 inline-block rounded-full uppercase tracking-widest">
                    Official Cadet Pass
                  </div>
                </div>

                {/* Body */}
                <div className="p-8 space-y-8">
                  <div className="flex gap-8">
                    <div className="space-y-4">
                      <div className="w-32 h-40 bg-slate-100 rounded-2xl flex items-center justify-center border-2 border-slate-200 overflow-hidden">
                        <User className="w-16 h-16 text-slate-300" />
                      </div>
                      <div className="p-3 bg-white border-2 border-slate-100 rounded-2xl shadow-sm flex items-center justify-center">
                        <QRCodeSVG value={passUrl} size={80} />
                      </div>
                    </div>

                    <div className="grow space-y-6">
                      <div className="space-y-1">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Full Name of Cadet</p>
                        <p className="text-lg font-black text-police-blue uppercase leading-tight">{user?.name}</p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">NPA Number</p>
                          <p className="text-xs font-bold text-police-blue">{user?.cadetId || 'NPA/01/12/2021/0893'}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Destination</p>
                          <p className="text-xs font-bold text-police-blue uppercase">{destination || '---'}</p>
                        </div>
                      </div>

                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-[10px] text-slate-600 leading-relaxed italic">
                          "The above named is a cadet of the Nigeria Police Academy, Wudil, Kano State. 
                          He is on vacation from <span className="font-bold text-police-blue">{startDate || '---'}</span> to <span className="font-bold text-police-blue">{endDate || '---'}</span>. 
                          Should he require any assistance, please render it to him accordingly."
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Signatures */}
                  <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-100">
                    <div className="text-center space-y-2">
                      <div className="h-10 border-b border-slate-200 relative">
                        {isApproved && <div className="absolute inset-0 flex items-center justify-center text-police-blue/20 font-serif italic text-xs">Signed</div>}
                      </div>
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">CP Courses</p>
                    </div>
                    <div className="text-center space-y-2">
                      <div className="h-10 border-b border-slate-200 relative">
                        {isApproved && <div className="absolute inset-0 flex items-center justify-center text-police-blue/20 font-serif italic text-xs">Signed</div>}
                      </div>
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Course Officer</p>
                    </div>
                    <div className="text-center space-y-2">
                      <div className="h-10 border-b border-slate-200 relative">
                        {isApproved && <div className="absolute inset-0 flex items-center justify-center text-police-blue/20 font-serif italic text-xs">Signed</div>}
                      </div>
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Commandant</p>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="bg-slate-50 p-4 text-center border-t border-slate-100">
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em]">
                    Valid for the specified duration only • Non-Transferable
                  </p>
                </div>
              </div>
            </div>
          </div>

          {!isApproved && (
            <div className="absolute inset-0 flex items-center justify-center z-20">
              <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-white shadow-xl text-center">
                <Lock className="w-8 h-8 text-police-blue mx-auto mb-3" />
                <p className="text-xs font-bold text-police-blue uppercase tracking-widest">Awaiting Approval</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

