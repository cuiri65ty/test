import React, { useEffect, useRef } from 'react';
import { Terminal, ShieldClose, Trash2 } from 'lucide-react';
import { LogEntry } from '../types';

interface ConsoleLogsProps {
  logs: LogEntry[];
  onClear: () => void;
}

export default function ConsoleLogs({ logs, onClear }: ConsoleLogsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto scroll to latest logs
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div id="logs-panel" className="flex flex-col h-full rounded-2xl border border-[#222] bg-[#0c0c0c] overflow-hidden">
      {/* Logger Header */}
      <div className="flex items-center justify-between border-b border-[#222] bg-[#050505] px-4 py-3">
        <div className="flex items-center gap-2 text-zinc-300 font-sans">
          <Terminal className="h-4 w-4 text-[#D4AF37]" />
          <span className="text-xs font-bold tracking-tight">لاگ زنده ریموت کنترل و کیبورد</span>
        </div>
        <button
          onClick={onClear}
          id="btn-click-clear-logs"
          className="flex items-center gap-1.5 rounded-md bg-[#111] hover:bg-[#222] border border-zinc-800 px-2.5 py-1 text-[10px] font-medium text-zinc-400 transition hover:text-[#FFD700] cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" />
          پاک‌سازی
        </button>
      </div>

      {/* Logger List */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-x-hidden overflow-y-auto p-4 font-mono text-[11px] leading-relaxed select-text [scrollbar-width:thin] [scrollbar-color:#333_#0c0c0c]"
        style={{ direction: 'ltr' }}
      >
        {logs.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center text-zinc-500 p-6">
            <Terminal className="h-8 w-8 mb-2 stroke-[1.5] text-[#D4AF37]/40" />
            <p className="font-sans text-xs italic text-zinc-500">کلیدهای کنترل یا جهت‌نمای کیبورد را فشار دهید تا رویدادها اینجا ثبت شوند...</p>
          </div>
        ) : (
          <div className="space-y-1.5">
            {logs.map((log) => {
              let badgeColor = 'text-zinc-400 bg-zinc-900 border-zinc-800';
              if (log.type === 'key') badgeColor = 'text-[#FFD700] bg-[#FFD700]/10 border-[#FFD700]/25';
              if (log.type === 'trigger') badgeColor = 'text-amber-400 bg-amber-400/10 border-amber-400/25';
              if (log.type === 'error') badgeColor = 'text-rose-450 bg-rose-950/20 border-rose-900/30';

              return (
                <div 
                  key={log.id} 
                  className={`flex flex-col gap-1 rounded border border-zinc-900 bg-[#050505] p-2 transition hover:bg-zinc-900/10`}
                >
                  <div className="flex items-center justify-between text-[10px] text-zinc-500 border-b border-zinc-90 w-full pb-1">
                    <span>{log.time}</span>
                    <span className={`rounded-sm border px-1.5 py-0.2 font-sans font-semibold text-[8px] uppercase tracking-wide ${badgeColor}`}>
                      {log.type === 'key' ? 'Key Event' : log.type === 'trigger' ? 'Action' : log.type === 'status' ? 'Status' : 'Error'}
                    </span>
                  </div>
                  <div className="text-zinc-300 font-medium font-sans text-right" style={{ direction: 'rtl' }}>
                    {log.message}
                  </div>
                  {log.rawCode && (
                    <div className="text-[10px] text-amber-400 font-mono mt-0.5 bg-black/30 p-1 rounded font-semibold overflow-x-auto whitespace-pre-wrap">
                      {log.rawCode}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
