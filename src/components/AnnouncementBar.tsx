import { Shield } from "lucide-react";

export const AnnouncementBar = () => (
  <div className="block bg-police-blue text-white/80 py-2 border-b border-white/10 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center items-center text-[10px] font-black uppercase tracking-widest ">
      <div className="flex items-center gap-4 w-full">
        <div className="flex items-center gap-2 bg-police-gold text-police-blue px-3 py-1 rounded-full text-[9px] font-black shrink-0 animate-pulse">
          <Shield className="w-3 h-3" />
          <span>LATEST UPDATE</span>
        </div>
        <div className="relative grow overflow-hidden">
          <div className="flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused] cursor-default">
            <span className="mx-8 text-red-500 font-black">
              ADMISSIONS CLOSED: The 2024/2025 Admission portal is now closed.
              Beware of scammers!
            </span>
            <span className="mx-8 text-white font-bold">
              Academy Convocation Ceremoy sheduled for next month. Check
              details.
            </span>
            <span className="mx-8 text-white font-bold">
              New Faculty of Engineering building commissioned by the IGP.
            </span>
            <span className="mx-8 text-red-500 font-black">
              SCAM ALERT: POLAC does not used third party agents for admissions.
            </span>
            <span className="mx-8 text-red-500 font-black">
              Admission Closed: The 2024/2025 portal is now closed. Beware of
              scammers!
            </span>
            <span className="mx-8 text-white font-bold">
              Academy Convocation sheduled for next month. Check details.{" "}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
);
