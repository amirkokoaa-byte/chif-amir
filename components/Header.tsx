import React, { useState, useEffect } from 'react';
import { ChefHat } from 'lucide-react';

const Header: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('ar-EG', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    }).format(date);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('ar-EG', { 
      hour: 'numeric', 
      minute: '2-digit', 
      second: '2-digit', 
      hour12: true 
    });
  };

  return (
    <header className="glass-panel sticky top-0 z-50 mb-8 rounded-b-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between">
        
        {/* Right: Date & Time (RTL layout puts this on Right visually if flex-row, but let's be explicit) */}
        <div className="flex flex-col text-amber-500/90 text-sm font-light w-1/3 items-start">
          <span className="text-lg tabular-nums font-bold text-amber-400 font-mono tracking-wider" dir="ltr">{formatTime(time)}</span>
          <span className="tracking-wide text-xs text-gray-300 mt-1">{formatDate(time)}</span>
        </div>

        {/* Center: Title */}
        <div className="flex flex-col items-center w-1/3 text-center">
          <div className="flex items-center gap-2 text-amber-500 mb-1">
             <ChefHat size={36} className="drop-shadow-lg" />
          </div>
          <h1 className="text-4xl font-bold text-white tracking-wide drop-shadow-md">
            مطبخ أمير
          </h1>
        </div>

        {/* Left: Signature */}
        <div className="hidden md:flex flex-col items-end w-1/3 text-gray-300 italic text-sm">
          <span>تميز في الطهي</span>
          <span>منذ ٢٠٢٤</span>
        </div>
      </div>
    </header>
  );
};

export default Header;