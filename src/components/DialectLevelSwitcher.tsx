import { useState } from 'react';
import { Check, Link2, Lock } from 'lucide-react';
import type { HakkaDialect, LevelScope } from '../types';
import { DIALECT_META, DIALECT_OPTIONS } from '../lib/hakkaPinyin';
import { buildScopeShareUrl, getLevelMeta, LEVEL_OPTIONS, siteBaseUrl } from '../lib/dialectLevel';

interface DialectLevelSwitcherProps {
  dialect: HakkaDialect;
  levelScope: LevelScope;
  dialectCounts: Record<HakkaDialect, number>;
  elementaryCount: number;
  juniorCount: number;
  locked?: boolean;
  onChangeDialect: (next: HakkaDialect) => void;
  onChangeLevel: (next: LevelScope) => void;
}

export function DialectLevelSwitcher({
  dialect,
  levelScope,
  dialectCounts,
  elementaryCount,
  juniorCount,
  locked = false,
  onChangeDialect,
  onChangeLevel,
}: DialectLevelSwitcherProps) {
  const [copied, setCopied] = useState(false);
  const dialectMeta = DIALECT_META[dialect];
  const levelMeta = getLevelMeta(levelScope);
  const totalInDialect = elementaryCount + juniorCount;

  if (locked) {
    return (
      <div
        role="status"
        aria-label="作答中已鎖定腔調與組別"
        className="no-print mb-4 rounded-2xl border border-[#e3d9c5] bg-[#fbf8f1] px-4 py-2.5 text-xs font-bold text-[#1b3b5a] flex flex-wrap items-center justify-between gap-2"
      >
        <span className="inline-flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-[#c84b31]" />
          <span>
            作答中已鎖定：{dialectMeta.icon} {dialectMeta.label} ・ {levelMeta.icon} {levelMeta.label}
          </span>
        </span>
        <span className="text-slate-500 font-semibold">結束或退出本回練習後即可切換腔調或組別</span>
      </div>
    );
  }

  const countOfLevel = (scope: LevelScope) =>
    scope === 'elementary' ? elementaryCount : scope === 'junior' ? juniorCount : totalInDialect;

  const handleCopyLink = () => {
    const url = buildScopeShareUrl(siteBaseUrl(), dialect, levelScope);
    void navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      aria-label="腔調與組別切換"
      className="no-print mb-5 rounded-2xl border border-[#e2d7c2] bg-white/95 shadow-xs px-4 py-3.5 sm:px-5 space-y-2.5"
    >
      <div className="flex flex-col gap-2.5">
        {/* 第一層：全國賽五大腔調切換 */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold text-[#1b3b5a] whitespace-nowrap">🗣️ 參賽腔調</span>
            <div
              role="group"
              aria-label="選擇客語腔調"
              className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#f2ece0] border border-[#e3d9c5]"
            >
              {DIALECT_OPTIONS.map((opt) => {
                const active = dialect === opt.value;
                const cnt = dialectCounts[opt.value] ?? 0;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeDialect(opt.value)}
                    style={active ? { backgroundColor: opt.accentColor } : undefined}
                    className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition inline-flex items-center gap-1.5 ${
                      active
                        ? 'text-white shadow-xs'
                        : 'text-slate-700 hover:bg-white/80 hover:text-[#1b3b5a]'
                    }`}
                  >
                    <span>{opt.icon}</span>
                    <span>{opt.label}</span>
                    <span
                      className={`text-[11px] font-extrabold px-1.5 rounded-full ${
                        active ? 'bg-white/20 text-white' : 'bg-white text-slate-600'
                      }`}
                    >
                      {cnt}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <span className="hidden sm:inline-flex text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-[#eaf5ef] text-[#2d6a4f] border border-[#b7e4c7] whitespace-nowrap">
            ✅ 全國賽五大腔調全收錄
          </span>
        </div>

        {/* 第二層：組別切換 + 複製入口連結 */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold text-[#1b3b5a] whitespace-nowrap">📚 競賽組別</span>
            <div
              role="group"
              aria-label="選擇國小組、國中組或跨組挑戰"
              className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#f2ece0] border border-[#e3d9c5]"
            >
              {LEVEL_OPTIONS.map((opt) => {
                const active = levelScope === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeLevel(opt.value)}
                    className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition inline-flex items-center gap-1.5 ${
                      active
                        ? opt.value === 'junior'
                          ? 'bg-[#c84b31] text-white shadow-xs'
                          : 'bg-[#1b3b5a] text-white shadow-xs'
                        : 'text-slate-700 hover:bg-white/80 hover:text-[#1b3b5a]'
                    }`}
                  >
                    <span>{opt.icon}</span>
                    <span>{opt.label}</span>
                    <span
                      className={`text-[11px] font-extrabold px-1.5 rounded-full ${
                        active ? 'bg-white/20 text-white' : 'bg-white text-slate-600'
                      }`}
                    >
                      {countOfLevel(opt.value)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyLink}
            className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#fdf0ec] hover:bg-[#fae2db] border border-[#f2b8a8] text-[#c84b31] text-xs font-bold cursor-pointer transition"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
            <span>{copied ? '已複製直達連結' : `複製${dialectMeta.shortLabel}${levelMeta.shortLabel}連結`}</span>
          </button>
        </div>
      </div>

      {/* 本腔聲調速查條 */}
      <div className="pt-2 border-t border-[#efe8da] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <span className="font-bold text-[#1b3b5a]">🎵 {dialectMeta.toneSummary}</span>
        <span>{levelMeta.description}</span>
      </div>
    </section>
  );
}
