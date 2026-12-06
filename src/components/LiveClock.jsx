import { useState, useEffect } from "react";
import { Clock } from "lucide-react";

export default function LiveClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (timeZone) =>
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(time);

  return (
    <div className="flex flex-wrap justify-center gap-4 my-8">
      <div className="bg-white/10 backdrop-blur-md border border-white/15 px-6 py-3 rounded-2xl flex items-center gap-3">
        <Clock className="w-5 h-5 text-pink-400" />
        <div>
          <p className="text-xs text-slate-400">Philippines (PHT)</p>
          <p className="text-lg font-semibold text-white">{formatTime("Asia/Manila")}</p>
        </div>
      </div>

      <div className="bg-white/10 backdrop-blur-md border border-white/15 px-6 py-3 rounded-2xl flex items-center gap-3">
        <Clock className="w-5 h-5 text-indigo-400" />
        <div>
          <p className="text-xs text-slate-400">India (IST)</p>
          <p className="text-lg font-semibold text-white">{formatTime("Asia/Kolkata")}</p>
        </div>
      </div>
    </div>
  );
}