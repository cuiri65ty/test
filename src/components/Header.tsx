import React, { useState, useEffect } from 'react';
import { Tv, Sparkles, MonitorCheck } from 'lucide-react';

interface HeaderProps {
  button1Clicks: number;
  button2Clicks: number;
  hideDefaultCursor: boolean;
  isFullscreen: boolean;
}

export default function Header({
  button1Clicks,
  button2Clicks,
  hideDefaultCursor,
  isFullscreen
}: HeaderProps) {
  const [time, setTime] = useState('');

  // Clock mechanism just like premium TV screens
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hrs = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      const secs = String(now.getSeconds()).padStart(2, '0');
      setTime(`${hrs}:${mins}:${secs}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header id="app-header" className="border-b border-[#222] bg-[#050505] px-8 py-5">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
        {/* Title and Badge */}
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-[#D4AF37] ring-1 ring-[#D4AF37]/30">
            <Tv className="h-6 w-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl font-light tracking-wider text-[#D4AF37] sm:text-2xl uppercase">
                TV-OS TEST ENV
              </h1>
              <span className="flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-amber-400 ring-1 ring-amber-500/20">
                <Sparkles className="h-3 w-3" />
                Samsung Tizen Optimized
              </span>
            </div>
            <p className="mt-1 text-xs text-zinc-400">
              سیستم فوکوس دستی | شبیه‌ساز ناوبری فضایی ریموت کنترل و مانیتورینگ رویدادها
            </p>
          </div>
        </div>

        {/* Status Badges & Digital clock */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          
          {/* Status counters */}
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-[#0c0c0c] px-3.5 py-1.5 text-center border border-zinc-850">
              <div className="text-[9px] font-medium text-zinc-500">انتخاب دکمه ۱</div>
              <div className="text-sm font-bold text-[#D4AF37]">{button1Clicks}</div>
            </div>
            <div className="rounded-lg bg-[#0c0c0c] px-3.5 py-1.5 text-center border border-zinc-850">
              <div className="text-[9px] font-medium text-zinc-500">انتخاب دکمه ۲</div>
              <div className="text-sm font-bold text-[#D4AF37]">{button2Clicks}</div>
            </div>
          </div>

          <div className="hidden sm:block h-8 w-[1px] bg-zinc-800"></div>

          {/* Indicators */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className={`h-2.5 w-2.5 rounded-full ${hideDefaultCursor ? 'bg-amber-500 animate-ping' : 'bg-zinc-600'}`}></span>
              <span className="text-xs text-zinc-400">نشانگر مخفی</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className={`h-2.5 w-2.5 rounded-full ${isFullscreen ? 'bg-emerald-500' : 'bg-zinc-600'}`}></span>
              <span className="text-xs text-zinc-400">تمام‌صفحه</span>
            </div>
          </div>

          <div className="h-8 w-[1px] bg-zinc-800"></div>

          {/* Premium Digital Clock */}
          <div className="text-right flex flex-col justify-center">
            <div className="text-2xl font-mono font-medium tracking-widest text-zinc-100">{time || '00:00:00'}</div>
            <div className="text-[8px] text-zinc-500 uppercase tracking-widest text-left">SYSTEM LIVE TIME</div>
          </div>

        </div>
      </div>
    </header>
  );
}
