import React from 'react';
import { Info, HelpCircle, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function InfoCard() {
  return (
    <div id="info-instructions-card" className="rounded-2xl border border-[#222] bg-[#0c0c0c] p-5">
      <div className="flex items-center gap-2 border-b border-[#222] pb-3 mb-4">
        <HelpCircle className="h-4.5 w-4.5 text-[#D4AF37]" />
        <h2 className="text-sm font-bold text-zinc-200">راهنمای تست و راه‌اندازی روی تلویزیون</h2>
      </div>

      <div className="space-y-3.5 text-xs text-zinc-300 leading-relaxed">
        <div className="flex gap-2.5">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500/10 font-bold text-[10px] text-amber-400 ring-1 ring-amber-500/20">۱</span>
          <p>
            <strong className="text-white">مخفی‌سازی خودکار نشانگر پیش‌فرض:</strong>{' '}
            این اپلیکیشن کلاس <code className="rounded bg-black/40 px-1 py-0.5 text-[10px] text-zinc-400 font-mono">hide-native-cursor</code> را روی کل بدنه فعال می‌کند. در مرورگرهای استاندارد تلویزیون (مانند مرورگر وب تلویزیون‌های هوشمند سامسونگ)، نشانگر موس پیش‌فرض سیستم غیب شده و فکوس روی دکمه‌ها اعمال می‌شود.
          </p>
        </div>

        <div className="flex gap-2.5">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500/10 font-bold text-[10px] text-amber-400 ring-1 ring-amber-500/20">۲</span>
          <p>
            <strong className="text-white">استفاده روی تلویزیون سامسونگ (Tizen):</strong>{' '}
            هنگامی که این صفحه را در مروگر تلویزیون سامسونگ باز کردید، با زدن دکمه جهت‌نمای روی کنترل، مرورگر از حالت نشانگر موس خارج شده و تمرکز (Focus) روی دکمه‌های این اپلیکیشن قفل می‌شود. با فشردن جهت‌های بالا، پایین، چپ و راست، فکوس به زیبایی جابجا می‌شود.
          </p>
        </div>

        <div className="flex gap-2.5">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500/10 font-bold text-[10px] text-amber-400 ring-1 ring-amber-500/20">۳</span>
          <p>
            <strong className="text-white">تست روی کامپیوتر یا لپ‌تاپ:</strong>{' '}
            برای شبیه‌سازی جابجایی دکمه‌ها بدون موس، فقط کافیست کلیدهای <strong className="text-amber-400">Arrow/جهت‌نما</strong> روی کیبورد خود را بفشارید. همچنین می‌توانید بر روی دکمه‌های کنترل مجازی سمت راست کلیک کنید.
          </p>
        </div>

        <div className="flex gap-2.5">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500/10 font-bold text-[10px] text-amber-400 ring-1 ring-amber-500/20">۴</span>
          <p>
            <strong className="text-white">تایید دکمه‌ها (Enter / OK):</strong>{' '}
            با قرار دادن فکوس روی هرکدام از دو دکمه اصلی و فشردن کلید <strong className="text-amber-400">Enter / OK</strong> روی کنترل، دکمه شلیک شده و افکت پالس به همراه ثبت تعداد فشرده‌شدن در بالا اجرا می‌شود!
          </p>
        </div>
      </div>

      {/* Debug Help Alert */}
      <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-amber-950/10 border border-amber-900/30 p-3 text-[11px] text-amber-300">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-amber-400" />
        <div>
          <span className="font-bold">بررسی کلیدهای ریموت اختصاصی:</span>
          <p className="mt-1 leading-relaxed text-zinc-400">
            برخی ریموت کنترل‌ها دارای کلیدهای ویژه برای برنامه‌ها هستند. هر دکمه‌ای که فشرده شود، اطلاعات دقیق آن مانند <code className="font-mono text-amber-300">key</code> و <code className="font-mono text-amber-300">keyCode</code> بلادرنگ در لاگ زنده ثبت می‌شود تا بتوانید بفهمید تلویزیون شما چه سگنال‌هایی ارسال می‌کند.
          </p>
        </div>
      </div>
    </div>
  );
}
