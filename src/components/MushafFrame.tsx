import React from 'react';

interface MushafFrameProps {
  titleAr: string;
  subtitle?: string;
  pageNumber?: string | number;
  children: React.ReactNode;
  footerLeft?: React.ReactNode;
  footerRight?: React.ReactNode;
}

export function MushafFrame({
  titleAr,
  subtitle,
  pageNumber = '١',
  children,
  footerLeft,
  footerRight,
}: MushafFrameProps) {
  return (
    <div className="max-w-4xl mx-auto my-6">
      <div className="rounded-2xl p-2 sm:p-3 bg-gradient-to-br from-[#0B3B60] via-[#0F5C7E] to-[#0B3B60] shadow-xl border-2 border-[#C89B3C]">
        <div className="rounded-xl p-1.5 border border-[#E5C158]/70 bg-[#0F5C7E]/40">
          <div className="rounded-lg bg-[#FFFDF7] text-slate-900 border-2 border-[#C89B3C] px-4 py-6 sm:px-8 sm:py-8">
            <div className="flex flex-col items-center justify-center mb-6">
              <div className="px-8 py-2.5 rounded-full bg-gradient-to-r from-[#0B3B60] via-[#0F5C7E] to-[#0B3B60] border-2 border-[#C89B3C] shadow-md text-center">
                <h2 dir="rtl" className="font-arabic text-xl sm:text-2xl font-bold text-[#F7E39C]">
                  {titleAr}
                </h2>
              </div>
              {subtitle && (
                <p className="mt-2 text-xs font-semibold tracking-wider uppercase text-[#0F5C7E]">
                  {subtitle}
                </p>
              )}
            </div>
            <div className="space-y-6">{children}</div>
            <div className="mt-8 flex justify-center">
              <div className="w-10 h-10 rounded-full bg-gradient-to-b from-[#0F5C7E] to-[#0B3B60] border-2 border-[#C89B3C] flex items-center justify-center text-[#F7E39C] font-bold text-sm shadow">
                {pageNumber}
              </div>
            </div>
          </div>
        </div>
      </div>

      {(footerLeft || footerRight) && (
        <div className="mt-4 rounded-xl bg-white border border-[#C89B3C]/50 shadow-sm p-4 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {footerLeft && (
            <div className="md:col-span-1 border-b md:border-b-0 md:border-r border-slate-200 pb-3 md:pb-0 md:pr-4">
              {footerLeft}
            </div>
          )}
          {footerRight && (
            <div className={footerLeft ? 'md:col-span-2' : 'md:col-span-3'}>{footerRight}</div>
          )}
        </div>
      )}
    </div>
  );
}
