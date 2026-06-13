import React from 'react';
import { 
  ArrowUp as UpIcon, 
  ArrowDown as DownIcon, 
  ArrowLeft as LeftIcon, 
  ArrowRight as RightIcon, 
  Power, 
  VolumeX, 
  Plus, 
  Minus, 
  Home, 
  Maximize2,
  ChevronLeft,
  Circle
} from 'lucide-react';

interface VirtualRemoteProps {
  onKeyPress: (key: 'up' | 'down' | 'left' | 'right' | 'enter' | 'back' | 'home' | 'volup' | 'voldown' | 'mute') => void;
  hideDefaultCursor: boolean;
}

export default function VirtualRemote({ onKeyPress, hideDefaultCursor }: VirtualRemoteProps) {
  return (
    <div id="virtual-remote" className="relative flex flex-col items-center bg-gradient-to-b from-[#111] to-[#050505] px-4 py-6 rounded-3xl border border-[#222] shadow-2xl max-w-[200px] mx-auto">
      {/* LED Light */}
      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-rose-500 shadow-md shadow-rose-500 animate-pulse"></div>

      {/* Power Button & Fullscreen */}
      <div className="flex justify-between w-full mb-6 mt-1 px-2">
        <button 
          onClick={() => onKeyPress('back')}
          className="w-10 h-10 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center transition border border-zinc-800 cursor-pointer"
          title="برگشت (Escape)"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button 
          onClick={() => window.location.reload()}
          className="w-10 h-10 rounded-full bg-rose-950/40 hover:bg-rose-900 text-rose-400 hover:text-rose-200 flex items-center justify-center transition border border-rose-905/30 cursor-pointer"
          title="خاموش و روشن (بارگذاری مجدد)"
        >
          <Power className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* D-PAD Area */}
      <div className="relative w-36 h-36 rounded-full bg-[#050505] border border-zinc-800 shadow-inner flex items-center justify-center my-4 select-none">
        {/* Outer Circle of D-pad */}
        <div className="absolute inset-2 rounded-full border border-zinc-900 bg-zinc-90 w-full/40"></div>

        {/* UP BUTTON */}
        <button 
          onClick={() => onKeyPress('up')}
          className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-8 flex items-center justify-center text-zinc-400 hover:text-[#FFD700] transition cursor-pointer active:scale-90"
          title="جهت بالا"
        >
          <UpIcon className="h-5 w-5" />
        </button>

        {/* LEFT BUTTON */}
        <button 
          onClick={() => onKeyPress('left')}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-10 flex items-center justify-center text-zinc-400 hover:text-[#FFD700] transition cursor-pointer active:scale-90"
          title="جهت چپ"
        >
          <LeftIcon className="h-5 w-5" />
        </button>

        {/* OK / ENTER CENTER BUTTON */}
        <button 
          onClick={() => onKeyPress('enter')}
          className="relative w-14 h-14 rounded-full bg-neutral-900 hover:bg-[#FFD700] hover:text-black border border-zinc-800 hover:border-[#FFD700] shadow-lg text-zinc-200 font-bold text-xs flex items-center justify-center transition outline-none cursor-pointer focus:ring-1 focus:ring-[#FFD700]"
          title="تایید / OK"
        >
          OK
        </button>

        {/* RIGHT BUTTON */}
        <button 
          onClick={() => onKeyPress('right')}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-10 flex items-center justify-center text-zinc-400 hover:text-[#FFD700] transition cursor-pointer active:scale-90"
          title="جهت راست"
        >
          <RightIcon className="h-5 w-5" />
        </button>

        {/* DOWN BUTTON */}
        <button 
          onClick={() => onKeyPress('down')}
          className="absolute bottom-2 left-1/2 -translate-x-1/2 w-10 h-8 flex items-center justify-center text-zinc-400 hover:text-[#FFD700] transition cursor-pointer active:scale-90"
          title="جهت پایین"
        >
          <DownIcon className="h-5 w-5" />
        </button>
      </div>

      {/* Sub Buttons */}
      <div className="grid grid-cols-2 gap-3 w-full mt-4 px-1">
        {/* Home Button */}
        <button 
          onClick={() => onKeyPress('home')}
          className="flex flex-col items-center justify-center py-2 bg-zinc-900 hover:bg-zinc-800 rounded-xl border border-zinc-800 text-zinc-400 hover:text-white transition cursor-pointer"
          title="بازگشت به دکمه ۱"
        >
          <Home className="h-4 w-4 mb-0.5" />
          <span className="text-[9px]">خانه</span>
        </button>

        {/* Sound Toggle */}
        <button 
          onClick={() => onKeyPress('mute')}
          className="flex flex-col items-center justify-center py-2 bg-zinc-900 hover:bg-zinc-800 rounded-xl border border-zinc-800 text-zinc-400 hover:text-white transition cursor-pointer"
          title="قطع/وصل صدا"
        >
          <VolumeX className="h-4 w-4 mb-0.5" />
          <span className="text-[9px]">بی‌صدا</span>
        </button>
      </div>

      {/* Volume Bar Mockup */}
      <div className="flex items-center justify-between w-full mt-5 px-3 py-2 bg-zinc-950/70 rounded-xl border border-zinc-900">
        <div className="flex flex-col items-center">
          <button 
            onClick={() => onKeyPress('volup')}
            className="text-zinc-500 hover:text-zinc-300 p-1 active:scale-90 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <span className="text-[8px] text-zinc-650 font-sans tracking-widest font-black uppercase">VOL</span>
          <button 
            onClick={() => onKeyPress('voldown')}
            className="text-zinc-500 hover:text-zinc-300 p-1 active:scale-90 cursor-pointer"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="h-8 w-[1px] bg-zinc-800"></div>
        <div className="text-right">
          <div className="text-[8px] text-zinc-500">کیبورد فیزیکی</div>
          <div className="text-[9px] text-[#FFD700] font-bold whitespace-nowrap">کلیدهای جهت دار</div>
        </div>
      </div>

      <div className="mt-4 text-[8px] text-zinc-600 text-center select-none font-medium">
        شبیه‌ساز ریموت کنترل تلویزیون
      </div>
    </div>
  );
}
