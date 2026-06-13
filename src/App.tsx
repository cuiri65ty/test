import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Tv, 
  RotateCcw, 
  EyeOff, 
  Eye, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Minimize, 
  ArrowUp, 
  ArrowDown, 
  ArrowLeft, 
  ArrowRight,
  Sparkles,
  Info,
  CheckCircle,
  FileText,
  MousePointer,
  HelpCircle,
  Volume,
  ExternalLink,
  Smartphone
} from 'lucide-react';

import Header from './components/Header';
import ConsoleLogs from './components/ConsoleLogs';
import VirtualRemote from './components/VirtualRemote';
import InfoCard from './components/InfoCard';
import { FocusableElement, LogEntry } from './types';

// Let's declare our spatial map of TV elements
const FOCUSABLE_MAP: Record<string, FocusableElement> = {
  'button-1': {
    id: 'button-1',
    name: 'دکمه تستی شماره ۱',
    up: 'btn-reset',
    down: 'btn-fullscreen',
    left: 'button-2',
    right: 'button-2'
  },
  'button-2': {
    id: 'button-2',
    name: 'دکمه تستی شماره ۲',
    up: 'btn-reset',
    down: 'btn-sound',
    left: 'button-1',
    right: 'button-1'
  },
  'btn-fullscreen': {
    id: 'btn-fullscreen',
    name: 'تغییر وضعیت تمام‌صفحه',
    up: 'button-1',
    down: 'button-1',
    left: 'btn-reset',
    right: 'btn-cursor'
  },
  'btn-cursor': {
    id: 'btn-cursor',
    name: 'مخفی‌سازی نشانگر',
    up: 'button-1',
    down: 'button-1',
    left: 'btn-fullscreen',
    right: 'btn-sound'
  },
  'btn-sound': {
    id: 'btn-sound',
    name: 'صدای بلندگو',
    up: 'button-2',
    down: 'button-2',
    left: 'btn-cursor',
    right: 'btn-reset'
  },
  'btn-reset': {
    id: 'btn-reset',
    name: 'پاک‌سازی لاگ‌ها',
    up: 'button-2',
    down: 'button-2',
    left: 'btn-sound',
    right: 'btn-fullscreen'
  }
};

// Web Audio synthesizer for TV-like system alerts
let audioContext: AudioContext | null = null;
function playTVBeep(type: 'focus' | 'select' | 'system' | 'vol') {
  try {
    if (!audioContext) {
      audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioContext.state === 'suspended') {
      audioContext.resume();
    }

    const osc = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    osc.connect(gainNode);
    gainNode.connect(audioContext.destination);

    const now = audioContext.currentTime;

    if (type === 'focus') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(650, now); // Sweet beep
      gainNode.gain.setValueAtTime(0.06, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === 'select') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(350, now);
      osc.frequency.exponentialRampToValueAtTime(700, now + 0.18); // Modern chime sliding up
      gainNode.gain.setValueAtTime(0.12, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.22);
    } else if (type === 'system') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(450, now);
      gainNode.gain.setValueAtTime(0.05, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.start(now);
      osc.stop(now + 0.06);
    } else if (type === 'vol') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      gainNode.gain.setValueAtTime(0.08, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    }
  } catch (error) {
    // Suppress audio failure on old browsers
  }
}

export default function App() {
  const [focusedId, setFocusedId] = useState<string>('button-1');
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [hideDefaultCursor, setHideDefaultCursor] = useState<boolean>(true);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  
  // Custom action visual feedback hooks
  const [button1Clicks, setButton1Clicks] = useState<number>(0);
  const [button2Clicks, setButton2Clicks] = useState<number>(0);
  const [lastActionTriggered, setLastActionTriggered] = useState<string | null>(null);
  const [flashColor, setFlashColor] = useState<'gold' | 'warm' | null>(null);

  // Audio trigger wrapper
  const triggerAudio = useCallback((type: 'focus' | 'select' | 'system' | 'vol') => {
    if (soundEnabled) {
      playTVBeep(type);
    }
  }, [soundEnabled]);

  // Method to append log entry
  const addLog = useCallback((message: string, type: LogEntry['type'] = 'status', rawCode?: string) => {
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');
    const newEntry: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      time: timeStr,
      message,
      type,
      rawCode
    };
    setLogs((prev) => [...prev.slice(-25), newEntry]); // Keep maximum of 25 log lines for stability
  }, []);

  // System actions triggered when selection event executes
  const triggerSelectAction = useCallback((id: string, source: string) => {
    triggerAudio('select');
    
    if (id === 'button-1') {
      setButton1Clicks((prev) => prev + 1);
      setLastActionTriggered('button-1');
      setFlashColor('gold');
      setTimeout(() => setFlashColor(null), 850);
      addLog(`دکمه تستی شماره ۱ با موفقیت شلیک شد! (منبع: ${source})`, 'trigger', 'EVENT: ACTION_TEST_BUTTON_1_TRIGGERED');
    } else if (id === 'button-2') {
      setButton2Clicks((prev) => prev + 1);
      setLastActionTriggered('button-2');
      setFlashColor('warm');
      setTimeout(() => setFlashColor(null), 850);
      addLog(`دکمه تستی شماره ۲ با موفقیت شلیک شد! (منبع: ${source})`, 'trigger', 'EVENT: ACTION_TEST_BUTTON_2_TRIGGERED');
    } else if (id === 'btn-fullscreen') {
      toggleFullscreen();
    } else if (id === 'btn-cursor') {
      setHideDefaultCursor((prev) => {
        const next = !prev;
        addLog(`وضعیت مخفی‌سازی نشانگر تغییر کرد به: ${next ? 'فعال (پنهان)' : 'غیرفعال (آشکار)'}`, 'status');
        return next;
      });
    } else if (id === 'btn-sound') {
      setSoundEnabled((prev) => {
        const next = !prev;
        addLog(`وضعیت صدای بازخورد سیستم تغییر کرد به: ${next ? 'روشن' : 'خاموش'}`, 'status');
        // Play quick sound right after to confirm
        if (next) setTimeout(() => playTVBeep('system'), 50);
        return next;
      });
    } else if (id === 'btn-reset') {
      setButton1Clicks(0);
      setButton2Clicks(0);
      setLogs([]);
      setLastActionTriggered(null);
      playTVBeep('system');
    }
  }, [addLog, triggerAudio]);

  // Directional navigation state changes
  const moveFocus = useCallback((direction: 'up' | 'down' | 'left' | 'right') => {
    const current = FOCUSABLE_MAP[focusedId];
    if (!current) return;

    const nextId = current[direction];
    if (nextId && nextId !== focusedId) {
      setFocusedId(nextId);
      triggerAudio('focus');
      addLog(
        `حرکت فکوس: ${direction === 'up' ? 'بالا ↑' : direction === 'down' ? 'پایین ↓' : direction === 'left' ? 'چپ ←' : 'راست →'} (هدف بعدی: ${FOCUSABLE_MAP[nextId]?.name || nextId})`,
        'status'
      );
    }
  }, [focusedId, addLog, triggerAudio]);

  // Toggles full screen at the DOM level
  const toggleFullscreen = () => {
    try {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().then(() => {
          setIsFullscreen(true);
          addLog('صفحه اپلیکیشن به حالت تمام‌صفحه تغییر یافت (Full Screen Mode)', 'status');
        }).catch((err) => {
          addLog(`خطای عدم پشتیبانی از تمام‌صفحه: ${err.message}`, 'error', err.toString());
        });
      } else {
        document.exitFullscreen().then(() => {
          setIsFullscreen(false);
          addLog('صفحه از حالت تمام‌صفحه خارج شد', 'status');
        });
      }
    } catch (err: any) {
      addLog(`خطای غیرمنتظره تمام‌صفحه: ${err.message || err}`, 'error');
    }
  };

  // Keyboard navigation controller
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const key = e.key;
      const code = e.keyCode || e.which;
      
      let direction: 'up' | 'down' | 'left' | 'right' | 'enter' | null = null;
      let isTVKey = false;

      // Map traditional arrow keys & Samsung TV Tizen key codes exactly
      if (key === 'ArrowUp' || code === 38) direction = 'up';
      else if (key === 'ArrowDown' || code === 40) direction = 'down';
      else if (key === 'ArrowLeft' || code === 37) direction = 'left';
      else if (key === 'ArrowRight' || code === 39) direction = 'right';
      else if (key === 'Enter' || code === 13 || code === 29443) direction = 'enter'; // 29443 is Tizen smart hub select key
      
      // Look for escape / back button
      const isBackKey = key === 'Escape' || key === 'Backspace' || code === 27 || code === 8 || code === 10009; // 10009 is Samsung back button

      if (direction) {
        // Prevent default scrolling to lock layout strictly
        e.preventDefault();
        
        const keyText = `کلید فیزیکی: ${key} | کد دکمه: ${code}`;
        addLog(`رویداد ورودی ریموت: ${keyText}`, 'key', JSON.stringify({ key, keyCode: code, code: e.code }));

        if (direction === 'enter') {
          triggerSelectAction(focusedId, 'دکمه Enter ریموت');
        } else {
          moveFocus(direction);
        }
      } else if (isBackKey) {
        e.preventDefault();
        addLog('کلید برگشت (Back/Escape) فشرده شد. انتقال خودکار فکوس به خانه.', 'status');
        setFocusedId('button-1');
        triggerAudio('system');
      } else {
        // Log miscellaneous key code to let developers debug TV-specific keys!
        addLog(`کلید متفرقه فشرده شد: "${key}" | کد دکمه: ${code}`, 'key', JSON.stringify({ key, keyCode: code, code: e.code }));
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, [focusedId, moveFocus, triggerSelectAction, addLog, triggerAudio]);

  // Synchronize fullscreen mode with ESC exits
  useEffect(() => {
    const handleFullscreenSync = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenSync);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenSync);
    };
  }, []);

  // Set initial welcome message
  useEffect(() => {
    addLog('صفحه تست فکوس تلویزیون هوشمند راه‌اندازی شد.', 'status');
    addLog('کلیدهای جهت‌نمای کیبورد یا کنترل تلویزیون را فشار دهید تا جهت‌یابی تایید شود.', 'status');
  }, [addLog]);

  // Handler for virtual remote clicks on screen
  const handleVirtualRemotePress = (key: 'up' | 'down' | 'left' | 'right' | 'enter' | 'back' | 'home' | 'volup' | 'voldown' | 'mute') => {
    if (key === 'up' || key === 'down' || key === 'left' || key === 'right') {
      moveFocus(key);
    } else if (key === 'enter') {
      triggerSelectAction(focusedId, 'کنترل مجازی (موس)');
    } else if (key === 'back') {
      addLog('سیگنال دکمه بازگشت از ریموت مجازی دریافت شد.', 'status');
      setFocusedId('button-1');
      triggerAudio('system');
    } else if (key === 'home') {
      addLog('سیگنال دکمه خانه ریموت مجازی دریافت شد. انتقال فکوس به دکمه ۱.', 'status');
      setFocusedId('button-1');
      triggerAudio('system');
    } else if (key === 'volup') {
      triggerAudio('vol');
      addLog('سیگنال افزایش صدا دریافت شد.', 'status');
    } else if (key === 'voldown') {
      triggerAudio('vol');
      addLog('سیگنال کاهش صدا دریافت شد.', 'status');
    } else if (key === 'mute') {
      setSoundEnabled((prev) => {
        addLog(`صدا توسط دکمه کنترل قطع/وصل شد: ${!prev ? 'فعال' : 'غیرفعال'}`, 'status');
        return !prev;
      });
      triggerAudio('system');
    }
  };

  // Safe focus trigger via standard mouse hovering/clicks (ensures double accessibility)
  const handleElementHover = (id: string) => {
    if (focusedId !== id) {
      setFocusedId(id);
      triggerAudio('focus');
    }
  };

  return (
    <div 
      id="tv-viewport" 
      className={`min-h-screen bg-[#050505] text-[#f0f0f0] flex flex-col justify-between select-none ${hideDefaultCursor ? 'hide-native-cursor' : ''}`}
    >
      {/* Upper Status Line */}
      <Header 
        button1Clicks={button1Clicks} 
        button2Clicks={button2Clicks} 
        hideDefaultCursor={hideDefaultCursor} 
        isFullscreen={isFullscreen} 
      />

      {/* Main Sandbox Stage */}
      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex items-center justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 w-full items-start">
          
          {/* Main Visual interactive test bench (2 key focus buttons + utility bar) */}
          <section className="lg:col-span-8 flex flex-col justify-between gap-6 h-full">
            
            {/* Stage Box holding the TWO core requested buttons */}
            <div className="relative rounded-3xl border border-[#222] bg-[#0c0c0c] p-6 sm:p-8 flex flex-col gap-6 justify-center items-center shadow-2xl overflow-hidden min-h-[300px]">
              
              {/* Backglow Ambient lighting mimicking television glow effects */}
              <AnimatePresence mode="wait">
                {flashColor === 'gold' && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.12 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#FFD700] rounded-3xl pointer-events-none blur-3xl"
                  />
                )}
                {flashColor === 'warm' && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.12 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#f59e0b] rounded-3xl pointer-events-none blur-3xl"
                  />
                )}
              </AnimatePresence>

              {/* Title overlay */}
              <div className="flex items-center gap-1.5 self-start text-zinc-400 border-b border-[#222] pb-2 w-full mb-2">
                <Sparkles className="h-4 w-4 text-[#D4AF37]" />
                <span className="text-xs font-bold font-sans">بخش دکمه‌های اصلی سیستم فوکوس دستی</span>
              </div>

              {/* The Two Main Buttons Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl my-auto">
                
                {/* BUTTON 1 (Button A - Custom Gold Focus Ring) */}
                <button
                  id="button-1"
                  onClick={() => triggerSelectAction('button-1', 'کلیک مستقیم موس')}
                  onMouseEnter={() => handleElementHover('button-1')}
                  className={`relative flex flex-col items-center justify-center p-8 rounded-2xl border transition-all duration-300 transform select-none outline-none cursor-pointer group ${
                    focusedId === 'button-1' 
                      ? 'border-[#FFD700] scale-105 focus-glow-gold bg-[#111]' 
                      : 'border-zinc-900 bg-zinc-950/50 hover:border-zinc-805 hover:bg-[#0c0c0c]'
                  }`}
                >
                  <div className={`mb-3 p-4 rounded-xl transition-all duration-300 ${
                    focusedId === 'button-1' ? 'bg-[#D4AF37]/20 text-[#D4AF37]' : 'bg-zinc-900 text-zinc-500 group-hover:text-zinc-300'
                  }`}>
                    <Tv className={`h-8 w-8 ${focusedId === 'button-1' ? 'animate-bounce' : ''}`} />
                  </div>
                  <h3 className="font-extrabold text-white text-base">دکمه تستی شماره ۱</h3>
                  <p className="mt-1.5 text-xs text-zinc-400 text-center font-medium">فکوس فعال از طریق مرز جادویی طلایی</p>
                  
                  {/* Status Indicator inside Button */}
                  <div className="mt-4 flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1 ring-1 ring-zinc-800">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]"></span>
                    <span className="text-[10px] text-zinc-400 font-mono">طرح رزنتال | {button1Clicks} بار</span>
                  </div>

                  {/* Active Marker Arrow */}
                  {focusedId === 'button-1' && (
                    <motion.div 
                      layoutId="active-indicator"
                      className="absolute -top-3 w-6 h-6 rounded-full bg-[#FFD700] flex items-center justify-center text-zinc-950 shadow-md shadow-[#FFD700]/30"
                    >
                      <ArrowDown className="h-3.5 w-3.5 stroke-[3]" />
                    </motion.div>
                  )}
                </button>

                {/* BUTTON 2 (Button B - Custom Amber Focus Ring) */}
                <button
                  id="button-2"
                  onClick={() => triggerSelectAction('button-2', 'کلیک مستقیم موس')}
                  onMouseEnter={() => handleElementHover('button-2')}
                  className={`relative flex flex-col items-center justify-center p-8 rounded-2xl border transition-all duration-300 transform select-none outline-none cursor-pointer group ${
                    focusedId === 'button-2' 
                      ? 'border-[#f59e0b] scale-105 focus-glow-warm bg-[#111]' 
                      : 'border-zinc-900 bg-zinc-950/50 hover:border-zinc-805 hover:bg-[#0c0c0c]'
                  }`}
                >
                  <div className={`mb-3 p-4 rounded-xl transition-all duration-300 ${
                    focusedId === 'button-2' ? 'bg-amber-500/20 text-amber-400' : 'bg-zinc-900 text-zinc-500 group-hover:text-zinc-300'
                  }`}>
                    <Play className={`h-8 w-8 ${focusedId === 'button-2' ? 'rotate-90 scale-110' : ''}`} />
                  </div>
                  <h3 className="font-extrabold text-white text-base">دکمه تستی شماره ۲</h3>
                  <p className="mt-1.5 text-xs text-zinc-400 text-center font-medium">فکوس فعال از طریق مرز نئونی کهربایی</p>
                  
                  {/* Status Indicator inside Button */}
                  <div className="mt-4 flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1 ring-1 ring-zinc-800">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500"></span>
                    <span className="text-[10px] text-zinc-400 font-mono">طرح کهربایی | {button2Clicks} بار</span>
                  </div>

                  {/* Active Marker Arrow */}
                  {focusedId === 'button-2' && (
                    <motion.div 
                      layoutId="active-indicator"
                      className="absolute -top-3 w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center text-zinc-950 shadow-md shadow-amber-550/35"
                    >
                      <ArrowDown className="h-3.5 w-3.5 stroke-[3]" />
                    </motion.div>
                  )}
                </button>

              </div>
              
              {/* Telemetry quick visual notifier on bottom edge of screen */}
              {lastActionTriggered && (
                <div className="absolute bottom-3 text-xs text-zinc-400 text-center flex items-center justify-center gap-1.5">
                  <CheckCircle className={`h-4.5 w-4.5 ${lastActionTriggered === 'button-1' ? 'text-amber-400' : 'text-amber-500'}`} />
                  <span>تایید شلیک: <strong className="text-white">{lastActionTriggered === 'button-1' ? 'دکمه ۱ (طلایی)' : 'دکمه ۲ (کهربایی)'}</strong> با موفقیت ثبت شد.</span>
                </div>
              )}
            </div>

            {/* Utility system toolbar (Row 2 of Focus elements) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              
              {/* TOGGLE FULLSCREEN */}
              <button
                id="btn-fullscreen"
                onClick={() => triggerSelectAction('btn-fullscreen', 'کلیک موس')}
                onMouseEnter={() => handleElementHover('btn-fullscreen')}
                className={`py-3 px-4 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition outline-none cursor-pointer ${
                  focusedId === 'btn-fullscreen'
                    ? 'border-[#FFD700] bg-amber-500/10 text-amber-300 scale-102 font-extrabold focus-glow-warm shadow-xl'
                    : 'border-zinc-900 bg-zinc-950/50 hover:bg-[#0c0c0c] text-zinc-400 hover:text-white'
                }`}
              >
                {isFullscreen ? <Minimize className="h-4.5 w-4.5" /> : <Maximize className="h-4.5 w-4.5" />}
                <span>{isFullscreen ? 'خروج از تمام‌صفحه' : 'ورود به تمام‌صفحه'}</span>
              </button>

              {/* TOGGLE DEFAULT CURSOR */}
              <button
                id="btn-cursor"
                onClick={() => triggerSelectAction('btn-cursor', 'کلیک موس')}
                onMouseEnter={() => handleElementHover('btn-cursor')}
                className={`py-3 px-4 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition outline-none cursor-pointer ${
                  focusedId === 'btn-cursor'
                    ? 'border-[#FFD700] bg-amber-500/10 text-amber-300 scale-102 font-extrabold focus-glow-warm shadow-xl'
                    : 'border-zinc-900 bg-zinc-950/50 hover:bg-[#0c0c0c] text-zinc-400 hover:text-white'
                }`}
              >
                {hideDefaultCursor ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                <span>{hideDefaultCursor ? 'آشکارسازی نشانگر موس' : 'پنهان‌سازی نشانگر موس'}</span>
              </button>

              {/* TOGGLE AUDIO BEEPS */}
              <button
                id="btn-sound"
                onClick={() => triggerSelectAction('btn-sound', 'کلیک موس')}
                onMouseEnter={() => handleElementHover('btn-sound')}
                className={`py-3 px-4 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition outline-none cursor-pointer ${
                  focusedId === 'btn-sound'
                    ? 'border-[#FFD700] bg-amber-500/10 text-amber-300 scale-102 font-extrabold focus-glow-warm shadow-xl'
                    : 'border-zinc-900 bg-zinc-950/50 hover:bg-[#0c0c0c] text-zinc-400 hover:text-white'
                }`}
              >
                {soundEnabled ? <Volume2 className="h-4.5 w-4.5 text-[#D4AF37]" /> : <VolumeX className="h-4.5 w-4.5 text-rose-500" />}
                <span>{soundEnabled ? 'صدا روشن' : 'صدا بیصدا'}</span>
              </button>

              {/* RESET COUNTERS / SYSTEM RESET */}
              <button
                id="btn-reset"
                onClick={() => triggerSelectAction('btn-reset', 'کلیک موس')}
                onMouseEnter={() => handleElementHover('btn-reset')}
                className={`py-3 px-4 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition outline-none cursor-pointer ${
                  focusedId === 'btn-reset'
                    ? 'border-rose-500 bg-rose-950/40 text-rose-400 scale-102 font-extrabold focus-glow-warm shadow-xl'
                    : 'border-zinc-900 bg-zinc-950/50 hover:bg-zinc-900/80 text-rose-450 hover:text-rose-400'
                }`}
              >
                <RotateCcw className="h-4.5 w-4.5 animate-spin-reverse" />
                <span>برگشت کامل سیستم</span>
              </button>

            </div>

            {/* TV & PWA layout guides */}
            <InfoCard />

          </section>

          {/* Right sidebar: Simulated remote controller widget + Logging terminal block */}
          <aside id="sidebar" className="lg:col-span-4 flex flex-col gap-6 h-full">
            
            {/* Split row or stack containing virtual remote and logs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
              
              {/* Smart remote widget */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-1 px-1">
                  <Smartphone className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs font-bold text-zinc-400">کنترل از راه دور هوشمند مجازی</span>
                </div>
                <VirtualRemote 
                  onKeyPress={handleVirtualRemotePress} 
                  hideDefaultCursor={hideDefaultCursor} 
                />
              </div>

              {/* Live console terminal */}
              <div className="h-[340px] lg:h-[352px]">
                <ConsoleLogs 
                  logs={logs} 
                  onClear={() => {
                    setLogs([]);
                    triggerAudio('system');
                  }} 
                />
              </div>

            </div>

          </aside>

        </div>
      </main>

      {/* Persistent Bottom Bar informing users about direct address and PWA support */}
      <footer id="app-footer" className="border-t border-zinc-900 bg-zinc-950 px-8 py-3.5 text-center text-[10px] text-zinc-500">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span>طراحی شده با الگوهای مدرن Tizen OS 5+ و WebOS 4+ جهت سازگاری ۱۰۰٪ با انواع تلویزیون‌ها</span>
          </div>
          <div className="flex items-center gap-2">
            <span>آدرس آزمایشگاه: <span className="text-zinc-400 font-mono">http://localhost:3000</span></span>
            <span className="text-zinc-700">|</span>
            <span className="flex items-center gap-1">
              پشتیبانی PWA فعال <CheckCircle className="h-3 w-3 text-emerald-500" />
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
