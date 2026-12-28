import { Flame, Gauge, Target, BookOpenCheck, ArrowRight, Trophy, AlertCircle, Music } from 'lucide-react';
import type { DashboardStats } from '../lib/scoring';
import { TARGET_SPEED_QPM } from '../lib/scoring';
import type { HakkaDialect, LevelScope, QuestionCategory } from '../types';
import { DIALECT_META } from '../lib/hakkaPinyin';
import { getLevelMeta } from '../lib/dialectLevel';

interface DashboardTabProps {
  dialect: HakkaDialect;
  levelScope: LevelScope;
  stats: DashboardStats;
  onStartQuick: (category?: QuestionCategory) => void;
  onStartMock200: () => void;
  onStartWrongReview: () => void;
  onStartToneTwin: () => void;
  onStartShapeTwin: () => void;
  onGoPrint: () => void;
}

export function DashboardTab({
  dialect,
  levelScope,
  stats,
  onStartQuick,
  onStartMock200,
  onStartWrongReview,
  onStartToneTwin,
  onStartShapeTwin,
  onGoPrint,
}: DashboardTabProps) {
  const dialectMeta = DIALECT_META[dialect];
  const levelMeta = getLevelMeta(levelScope);
  const speedReached = stats.avgSpeedQpm >= TARGET_SPEED_QPM;
  const speedGap = Math.max(0, Math.round((TARGET_SPEED_QPM - stats.avgSpeedQpm) * 10) / 10);
  const progressToNext = stats.rank.nextMilestone
    ? Math.min(100, Math.round((stats.totalQuestions / stats.rank.nextMilestone) * 100))
    : 100;

  return (
    <div className="space-y-6">
      {/* 頂部英雄激勵卡 */}
      <section
        className="rounded-3xl p-5 sm:p-7 lg:p-9 text-white relative overflow-hidden shadow-lg"
        style={{
          background: 'linear-gradient(135deg, #12283d 0%, #1b3b5a 58%, #265378 100%)',
        }}
      >
        <div className="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 px-3.5 py-1.5 rounded-full bg-white/15 text-amber-200 text-xs lg:text-sm font-bold">
                <span className="whitespace-nowrap">
                  {stats.rank.badge} 目前稱號：{stats.rank.title}
                </span>
                {stats.rank.nextTitle && (
                  <span className="opacity-85 whitespace-nowrap">
                    · 距「{stats.rank.nextTitle}」進度 {progressToNext}%
                  </span>
                )}
              </div>
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#2d6a4f] text-white text-xs lg:text-sm font-bold whitespace-nowrap">
                {dialectMeta.icon} {dialectMeta.label}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#c84b31]/90 text-white text-xs lg:text-sm font-bold whitespace-nowrap">
                {levelMeta.icon} {levelMeta.label}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight leading-snug">
              每天穩穩練 15 分鐘，把客語聲調、入聲尾與正字刻進手感裡！
            </h2>
            <p className="text-sm lg:text-base text-slate-200 leading-relaxed">
              全國語文競賽臺灣客語字音字形要在 <strong>15 分鐘寫完 200 字</strong>（每分鐘約 {TARGET_SPEED_QPM} 題、每字 0.5 分），全站題庫對齊中華民國教育部《臺灣客語辭典》並附官典真人發音，陪你一路衝到得獎～
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onStartQuick()}
              className="neo-press px-6 py-3.5 lg:px-7 lg:py-4 rounded-2xl bg-[#c84b31] hover:bg-[#b53e25] text-white font-bold text-sm lg:text-base shadow-md inline-flex items-center gap-2 cursor-pointer"
            >
              🎯 立刻刷題
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={onStartMock200}
              className="neo-press px-6 py-3.5 lg:px-7 lg:py-4 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-sm lg:text-base inline-flex items-center gap-2 cursor-pointer"
            >
              🏆 15 分鐘 200 題模擬
            </button>
            <button
              type="button"
              onClick={onStartToneTwin}
              className="neo-press px-5 py-3.5 lg:px-6 lg:py-4 rounded-2xl bg-teal-600/90 hover:bg-teal-600 text-white font-bold text-sm lg:text-base inline-flex items-center gap-2 cursor-pointer"
            >
              🎵 聲調入聲 PK
            </button>
            <button
              type="button"
              onClick={onStartShapeTwin}
              className="neo-press px-5 py-3.5 lg:px-6 lg:py-4 rounded-2xl bg-amber-600/90 hover:bg-amber-600 text-white font-bold text-sm lg:text-base inline-flex items-center gap-2 cursor-pointer"
            >
              🧩 客語本字 PK
            </button>
          </div>
        </div>
      </section>

      {/* 今日到期錯字即時提醒條 */}
      {stats.dueWrongCount > 0 && (
        <div className="rounded-2xl p-4 bg-[#fdf0ec] border-2 border-[#f2b8a8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#c84b31] shrink-0 mt-0.5" />
            <div>
              <div className="font-extrabold text-[#9b2c1a] text-sm">
                今日有 {stats.dueWrongCount} 個{dialectMeta.label}到期錯字等你消滅！
              </div>
              <div className="text-xs text-[#7f2b1c] mt-0.5">
                照艾賓浩斯記憶曲線，今天再對一次就能拉長記憶，連續答對 3 次就正式過關囉
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onStartWrongReview}
            className="neo-press shrink-0 px-4 py-2 rounded-full bg-[#c84b31] text-white text-xs font-bold cursor-pointer self-start sm:self-center"
          >
            🔥 立刻消滅錯字
          </button>
        </div>
      )}

      {/* 四張努力度 KPI 卡 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        <div className="paper-card p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>連續努力天數</span>
            <Flame className="w-5 h-5 text-[#c84b31]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl lg:text-4xl font-extrabold text-[#1b3b5a]">{stats.streakDays}</span>
            <span className="text-xs font-bold text-slate-500">天</span>
          </div>
          <div className="mt-3 flex items-center gap-1.5" aria-label="近 7 天練習紀錄">
            {stats.weekActiveDays.map((active, i) => (
              <span
                key={i}
                className={`h-2.5 flex-1 rounded-full ${active ? 'bg-[#2d6a4f]' : 'bg-[#e8e0cf]'}`}
                title={active ? '當天有練習' : '尚未練習'}
              />
            ))}
          </div>
          <div className="text-[11px] text-slate-500 mt-1.5">近 7 天打卡燈號（右為今天）</div>
        </div>

        <div className="paper-card p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>{dialectMeta.shortLabel}累計完成題數</span>
            <BookOpenCheck className="w-4 h-4 text-[#1b3b5a]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl lg:text-4xl font-extrabold text-[#1b3b5a]">{stats.totalQuestions}</span>
            <span className="text-xs font-bold text-slate-500">題</span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] font-semibold">
            <span className="px-2 py-0.5 rounded-full bg-blue-50 text-[#1b3b5a]">
              標音 {stats.totalSoundQuestions}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800">
              漢字 {stats.totalShapeQuestions}
            </span>
          </div>
          <div className="text-[11px] text-slate-500 mt-1">累計練習 {stats.practiceCount} 回</div>
        </div>

        <div className="paper-card p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>平均作答速度</span>
            <Gauge className={`w-4 h-4 ${speedReached ? 'text-[#2d6a4f]' : 'text-amber-600'}`} />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span
              className={`text-3xl lg:text-4xl font-extrabold ${speedReached ? 'text-[#2d6a4f]' : 'text-[#1b3b5a]'}`}
            >
              {stats.avgSpeedQpm}
            </span>
            <span className="text-xs font-bold text-slate-500">題／分</span>
          </div>
          <div className="mt-2 text-xs font-bold">
            {stats.practiceCount === 0 ? (
              <span className="text-slate-400">目標：{TARGET_SPEED_QPM} 題／分</span>
            ) : speedReached ? (
              <span className="text-[#2d6a4f]">✅ 已達全國賽 15 分鐘節奏！</span>
            ) : (
              <span className="text-amber-700">距 {TARGET_SPEED_QPM} 題／分還差 {speedGap} 題</span>
            )}
          </div>
          <div className="w-full h-2 rounded-full bg-[#efe8da] mt-2 overflow-hidden">
            <div
              className={`h-full rounded-full ${speedReached ? 'bg-[#2d6a4f]' : 'bg-amber-500'}`}
              style={{ width: `${Math.min(100, (stats.avgSpeedQpm / TARGET_SPEED_QPM) * 100)}%` }}
            />
          </div>
        </div>

        <div className="paper-card p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>平均得分 & 錯字庫</span>
            <Target className="w-4 h-4 text-[#2d6a4f]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl lg:text-4xl font-extrabold text-[#1b3b5a]">{stats.avgScore}</span>
            <span className="text-xs font-bold text-slate-500">/ 100 分</span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] font-bold">
            <span className="px-2 py-0.5 rounded-full bg-[#fdf0ec] text-[#c84b31]">
              待攻克 {stats.activeWrongCount} 題
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#eaf5ef] text-[#2d6a4f]">
              已消滅 {stats.masteredWrongCount} 題
            </span>
          </div>
        </div>
      </div>

      {/* 趨勢圖 + 六大客語考點掌握度 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
        <div className="paper-card p-5 lg:col-span-7 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <h3 className="text-base lg:text-xl font-extrabold text-[#1b3b5a]">
                📈 {dialectMeta.label}近期成績與速度趨勢
              </h3>
              <p className="text-xs text-slate-500">顯示最近 10 次測驗分數（滿分 100）與每分鐘答題速度</p>
            </div>
            <div className="flex items-center gap-3 text-xs font-semibold shrink-0 whitespace-nowrap">
              <span className="inline-flex items-center gap-1 text-[#1b3b5a]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1b3b5a]" /> 分數
              </span>
              <span className="inline-flex items-center gap-1 text-[#2d6a4f]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2d6a4f]" /> 速度(題/分)
              </span>
            </div>
          </div>

          {stats.recentTrend.length === 0 ? (
            <div className="flex-1 min-h-[210px] rounded-2xl bg-[#fbf8f1] border border-dashed border-[#d6c9b2] flex flex-col items-center justify-center p-6 text-center">
              <Trophy className="w-10 h-10 text-amber-500 mb-2" />
              <div className="font-bold text-[#1b3b5a] text-sm">還沒有{dialectMeta.label}練習紀錄喔！</div>
              <p className="text-xs text-slate-500 mt-1 max-w-xs">
                先做一回 10 題快速暖身，這裡就會立刻畫出你的專屬進步曲線～
              </p>
              <button
                type="button"
                onClick={() => onStartQuick()}
                className="mt-3 px-4 py-2 rounded-full bg-[#1b3b5a] text-white text-xs font-bold cursor-pointer"
              >
                開始第一回暖身
              </button>
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <svg viewBox="0 0 540 210" className="w-full h-52 min-w-[320px]">
                {[0, 50, 80, 100].map((v) => {
                  const y = 175 - (v / 100) * 145;
                  return (
                    <g key={v}>
                      <line
                        x1="36"
                        y1={y}
                        x2="520"
                        y2={y}
                        stroke={v === 80 ? '#b7e4c7' : '#ece5d8'}
                        strokeDasharray={v === 80 ? '4 4' : undefined}
                        strokeWidth="1"
                      />
                      <text x="6" y={y + 4} fontSize="10" fill="#64748b">
                        {v}
                      </text>
                    </g>
                  );
                })}
                {stats.recentTrend.length > 1 && (
                  <polyline
                    fill="none"
                    stroke="#1b3b5a"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={stats.recentTrend
                      .map((p, i) => {
                        const x = 52 + (i * 450) / Math.max(1, stats.recentTrend.length - 1);
                        const y = 175 - (Math.min(100, p.score) / 100) * 145;
                        return `${x},${y}`;
                      })
                      .join(' ')}
                  />
                )}
                {stats.recentTrend.length > 1 && (
                  <polyline
                    fill="none"
                    stroke="#2d6a4f"
                    strokeWidth="2.5"
                    strokeDasharray="5 3"
                    strokeLinecap="round"
                    points={stats.recentTrend
                      .map((p, i) => {
                        const x = 52 + (i * 450) / Math.max(1, stats.recentTrend.length - 1);
                        const y = 175 - (Math.min(20, p.speedQpm) / 20) * 145;
                        return `${x},${y}`;
                      })
                      .join(' ')}
                  />
                )}
                {stats.recentTrend.map((p, i) => {
                  const x =
                    stats.recentTrend.length === 1
                      ? 270
                      : 52 + (i * 450) / Math.max(1, stats.recentTrend.length - 1);
                  const yScore = 175 - (Math.min(100, p.score) / 100) * 145;
                  return (
                    <g key={i}>
                      <circle cx={x} cy={yScore} r="5" fill="#1b3b5a" stroke="#fff" strokeWidth="2" />
                      <text x={x} y={yScore - 9} textAnchor="middle" fontSize="10" fontWeight="700" fill="#1b3b5a">
                        {p.score}
                      </text>
                      <text x={x} y="196" textAnchor="middle" fontSize="9.5" fill="#64748b">
                        {p.label.split(' ')[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}

          <div className="mt-3 pt-3 border-t border-[#efe8da] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>
              漢字標音累計正確率：<strong className="text-[#1b3b5a]">{stats.soundAccuracyPct}%</strong>
              <span className="mx-2 text-slate-300">|</span>
              標音漢字累計正確率：<strong className="text-[#c84b31]">{stats.shapeAccuracyPct}%</strong>
            </span>
            <button
              type="button"
              onClick={onGoPrint}
              className="text-[#1b3b5a] font-bold hover:text-[#c84b31] cursor-pointer"
            >
              🖨️ 印一份 15 分鐘紙本模擬卷練手感 →
            </button>
          </div>
        </div>

        <div className="paper-card p-5 lg:col-span-5">
          <h3 className="text-base lg:text-xl font-extrabold text-[#1b3b5a] mb-1">🎯 客語六大考點掌握度</h3>
          <p className="text-xs text-slate-500 mb-4">點任一類別就能直接針對那個弱項開練！</p>

          <div className="space-y-3">
            {stats.categoryMastery.map((cat) => (
              <div key={cat.category} className="group">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-slate-800">{cat.category}</span>
                  <div className="flex items-center gap-2">
                    {cat.activeWrongCount > 0 ? (
                      <span className="text-[#c84b31] font-bold">待加強 {cat.activeWrongCount} 題</span>
                    ) : (
                      <span className="text-[#2d6a4f] font-semibold">全數掌握</span>
                    )}
                    <button
                      type="button"
                      onClick={() => onStartQuick(cat.category)}
                      className="px-2.5 py-0.5 rounded-full bg-[#f2ece0] hover:bg-[#1b3b5a] hover:text-white text-[#1b3b5a] font-bold transition cursor-pointer"
                    >
                      特訓
                    </button>
                  </div>
                </div>
                <div className="h-2.5 rounded-full bg-[#efe8da] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${cat.masteryPct}%`,
                      background:
                        cat.activeWrongCount === 0
                          ? '#2d6a4f'
                          : cat.masteryPct >= 85
                            ? '#1b3b5a'
                            : '#c84b31',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 本腔聲調對照速查卡 */}
      <div className="paper-card p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base lg:text-xl font-extrabold text-[#1b3b5a] flex items-center gap-2">
              <Music className="w-5 h-5 text-[#c84b31]" /> {dialectMeta.icon} {dialectMeta.label}・臺灣客語拼音調型速查卡
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              全國語文競賽一律標「本調調型」於音節右上角，入聲韻尾固定為 -b / -d / -g
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#eaf5ef] text-[#2d6a4f] text-xs font-extrabold">
            {dialectMeta.badge}
          </span>
        </div>

        <div
          className={`grid grid-cols-2 sm:grid-cols-3 ${
            dialectMeta.tones.length === 6 ? 'lg:grid-cols-6' : 'lg:grid-cols-7'
          } gap-2.5`}
        >
          {dialectMeta.tones.map((t) => (
            <div
              key={`${t.toneValue}-${t.label}`}
              className={`p-3 rounded-2xl border text-center space-y-1 ${
                t.entering ? 'bg-[#fdf0ec] border-[#f2b8a8]' : 'bg-[#fbf8f1] border-[#e3d9c5]'
              }`}
            >
              <div className="text-xs font-bold text-slate-600">{t.label}</div>
              <div className="text-2xl font-black text-[#c84b31] font-hakka-py">
                {t.mark === '' ? '無調' : t.mark}
              </div>
              <div className="text-xs font-bold text-[#1b3b5a] font-hakka-py">例：{t.example}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
