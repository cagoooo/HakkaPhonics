import { useMemo, useState } from 'react';
import { ExternalLink, Flame, Printer, CheckCircle2, RotateCcw, PenTool } from 'lucide-react';
import type { HakkaDialect, Question, WrongWordEntry } from '../types';
import { getMoeEvidenceText, getQuestionDictUrl } from '../data/moeHakkaReference';
import { getMoeStrokeUrl } from '../data/questions';
import { DIALECT_META } from '../lib/hakkaPinyin';
import { AudioPlayButton } from './AudioPlayButton';
import { HandwritingPad } from './HandwritingPad';

interface WrongBookTabProps {
  dialect: HakkaDialect;
  allQuestions: Question[];
  wrongBook: WrongWordEntry[];
  onStartWrongReview: (questionIds?: string[], label?: string) => void;
  onPrintWrongSheet: (questions: Question[], filterLabel?: string) => void;
  onReopenWord: (questionId: string) => void;
}

type FilterMode = 'active' | 'due' | 'sound' | 'shape' | 'elementary' | 'junior' | 'mastered';

const FILTER_LABELS: Record<FilterMode, string> = {
  active: '全部待攻克',
  due: '今日到期',
  sound: '待攻克・漢字標音',
  shape: '待攻克・標音寫字',
  elementary: '國小組',
  junior: '國中組',
  mastered: '全部待攻克',
};

export function WrongBookTab({
  dialect,
  allQuestions,
  wrongBook,
  onStartWrongReview,
  onPrintWrongSheet,
  onReopenWord,
}: WrongBookTabProps) {
  const dialectMeta = DIALECT_META[dialect];
  const [filter, setFilter] = useState<FilterMode>('active');
  const [practicePadId, setPracticePadId] = useState<string>('');

  const qMap = useMemo(() => {
    const m = new Map<string, Question>();
    allQuestions.filter((q) => q.dialect === dialect).forEach((q) => m.set(q.id, q));
    return m;
  }, [allQuestions, dialect]);

  const nowMs = Date.now();
  const dialectWrongBook = useMemo(
    () => wrongBook.filter((e) => qMap.has(e.questionId)),
    [wrongBook, qMap],
  );

  const rows = useMemo(() => {
    return dialectWrongBook
      .map((entry) => ({ entry, q: qMap.get(entry.questionId) }))
      .filter((x): x is { entry: WrongWordEntry; q: Question } => Boolean(x.q))
      .filter(({ entry, q }) => {
        if (filter === 'active') return entry.status === 'active';
        if (filter === 'due')
          return entry.status === 'active' && new Date(entry.nextReviewAt).getTime() <= nowMs;
        if (filter === 'sound') return entry.status === 'active' && q.type === 'sound';
        if (filter === 'shape') return entry.status === 'active' && q.type === 'shape';
        if (filter === 'elementary') return entry.status === 'active' && q.level === 'elementary';
        if (filter === 'junior') return entry.status === 'active' && q.level === 'junior';
        return entry.status === 'mastered';
      })
      .sort((a, b) => b.entry.wrongCount - a.entry.wrongCount);
  }, [dialectWrongBook, qMap, filter, nowMs]);

  const activeQuestions = useMemo(
    () =>
      dialectWrongBook
        .filter((e) => e.status === 'active')
        .sort((a, b) => b.wrongCount - a.wrongCount)
        .map((e) => qMap.get(e.questionId))
        .filter((q): q is Question => Boolean(q)),
    [dialectWrongBook, qMap],
  );

  const isFilteredActive = filter !== 'active' && filter !== 'mastered';
  const targetQuestions = useMemo(
    () => (filter === 'mastered' ? activeQuestions : rows.map((r) => r.q)),
    [filter, activeQuestions, rows],
  );
  const targetFilterLabel = isFilteredActive ? FILTER_LABELS[filter] : undefined;

  return (
    <div className="space-y-5">
      <div className="paper-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-extrabold text-[#1b3b5a]">
            📕 {dialectMeta.icon} {dialectMeta.label}・艾賓浩斯錯字攻克本
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            每次答錯自動排程複習（1 天 → 3 天 → 7 天），同一題<strong>連續答對 3 次</strong>才算真正攻克！
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={targetQuestions.length === 0}
            onClick={() =>
              onStartWrongReview(
                isFilteredActive ? targetQuestions.map((q) => q.id) : undefined,
                targetFilterLabel ? `錯題消滅戰：${targetFilterLabel}` : undefined,
              )
            }
            className="neo-press px-4 py-2.5 rounded-full bg-[#c84b31] text-white text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
          >
            <Flame className="w-4 h-4" />
            {targetFilterLabel
              ? `消滅「${targetFilterLabel}」（${targetQuestions.length}）`
              : `開始錯題消滅戰（${targetQuestions.length}）`}
          </button>
          <button
            type="button"
            disabled={targetQuestions.length === 0}
            onClick={() => onPrintWrongSheet(targetQuestions, targetFilterLabel)}
            className="neo-press px-4 py-2.5 rounded-full bg-[#1b3b5a] text-white text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            {targetFilterLabel
              ? `印出「${targetFilterLabel}」加強卷（${targetQuestions.length}）`
              : '印出個人錯字加強卷'}
          </button>
        </div>
      </div>

      {/* 篩選膠囊 */}
      <div className="flex flex-wrap gap-2">
        {[
          { k: 'active', label: `全部待攻克 (${activeQuestions.length})` },
          {
            k: 'due',
            label: `今日到期 (${dialectWrongBook.filter((w) => w.status === 'active' && new Date(w.nextReviewAt).getTime() <= nowMs).length})`,
          },
          { k: 'sound', label: `待攻克・漢字標音 (${activeQuestions.filter((q) => q.type === 'sound').length})` },
          { k: 'shape', label: `待攻克・標音寫字 (${activeQuestions.filter((q) => q.type === 'shape').length})` },
          { k: 'elementary', label: `🏫 國小組 (${activeQuestions.filter((q) => q.level === 'elementary').length})` },
          { k: 'junior', label: `🎓 國中組 (${activeQuestions.filter((q) => q.level === 'junior').length})` },
          { k: 'mastered', label: `🏆 已攻克榮譽牆 (${dialectWrongBook.filter((w) => w.status === 'mastered').length})` },
        ].map((tab) => (
          <button
            key={tab.k}
            type="button"
            onClick={() => setFilter(tab.k as FilterMode)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border cursor-pointer transition ${
              filter === tab.k
                ? 'bg-[#1b3b5a] text-white border-[#1b3b5a]'
                : 'bg-white text-slate-700 border-[#d6c9b2] hover:bg-[#f2ece0]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {rows.length === 0 ? (
        <div className="paper-card p-10 text-center space-y-2">
          <div className="text-4xl">{filter === 'mastered' ? '🌱' : '🎉'}</div>
          <div className="font-extrabold text-[#1b3b5a] text-base">
            {filter === 'mastered' ? '還沒有移入榮譽牆的錯字' : '這個分類目前乾乾淨淨，沒有待攻克錯字！'}
          </div>
          <p className="text-xs text-slate-500">
            去「實戰道場」刷題時，只要答錯就會自動幫你整理在這裡，越練弱點越少～
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5">
          {rows.map(({ entry, q }) => (
            <div key={q.id} className="paper-card p-4 space-y-2.5 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        q.type === 'sound' ? 'bg-blue-50 text-[#1b3b5a]' : 'bg-amber-50 text-amber-800'
                      }`}
                    >
                      {q.type === 'sound' ? '標音' : '寫字'} · {q.category}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#f2ece0] text-[#1b3b5a]">
                      {q.level === 'junior' ? '🎓 國中' : '🏫 國小'}
                    </span>
                    <span className="text-[11px] font-bold text-[#c84b31]">錯 {entry.wrongCount} 次</span>
                  </div>

                  <div className="flex items-center gap-1" title="連續答對 3 次即攻克">
                    {[1, 2, 3].map((step) => (
                      <span
                        key={step}
                        className={`w-2.5 h-2.5 rounded-full ${
                          entry.consecutiveCorrect >= step ? 'bg-[#2d6a4f]' : 'bg-[#e3d9c5]'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-baseline justify-between gap-2 flex-wrap">
                  <div className="font-kai text-2xl font-bold text-[#1b3b5a]">
                    {q.phrase}
                    <span className="text-xs font-hakka-py font-semibold text-slate-500 ml-2">
                      考：{q.targetChar}
                    </span>
                  </div>
                  <div
                    className={`px-3 py-0.5 rounded-xl bg-[#eaf5ef] text-[#1b4332] font-extrabold text-lg ${
                      q.type === 'shape' ? 'font-kai' : 'font-hakka-py'
                    }`}
                  >
                    正解：{q.answer}
                  </div>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed m-0">{q.explanation}</p>
                {getMoeEvidenceText(q) && (
                  <p className="text-xs font-semibold text-[#2d6a4f] m-0">📖 {getMoeEvidenceText(q)}</p>
                )}
                {q.strokeTip && (
                  <div className="text-xs font-bold text-[#c84b31] bg-[#fdf0ec] px-3 py-1.5 rounded-xl">
                    ✍️ {q.strokeTip}
                  </div>
                )}

                {q.type === 'shape' && practicePadId === q.id && (
                  <div className="flex justify-center pt-2">
                    <HandwritingPad
                      targetChar={q.answer}
                      hintPinyin={q.targetChar}
                      strokeTip={q.strokeTip}
                      size={210}
                      defaultShowOverlay={false}
                    />
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-[#efe8da] flex flex-wrap items-center justify-between gap-2">
                <div className="flex gap-1.5 flex-wrap items-center">
                  <AudioPlayButton audioId={q.audioId} label="聽發音" compact />
                  <a
                    href={getQuestionDictUrl(q)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 rounded-lg bg-[#fbf8f1] border border-[#d6c9b2] text-[11px] font-bold text-[#1b3b5a] inline-flex items-center gap-1"
                  >
                    辭典 <ExternalLink className="w-3 h-3" />
                  </a>
                  {q.type === 'shape' && (
                    <>
                      <a
                        href={getMoeStrokeUrl(q.answer)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 rounded-lg bg-[#fbf8f1] border border-[#d6c9b2] text-[11px] font-bold text-[#c84b31] inline-flex items-center gap-1"
                      >
                        筆順 <ExternalLink className="w-3 h-3" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setPracticePadId((cur) => (cur === q.id ? '' : q.id))}
                        className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                          practicePadId === q.id
                            ? 'bg-[#c84b31] text-white border-[#c84b31]'
                            : 'bg-[#fdf0ec] text-[#c84b31] border-[#f2b8a8]'
                        }`}
                      >
                        <PenTool className="w-3 h-3" /> {practicePadId === q.id ? '收起手寫' : '九宮格練寫'}
                      </button>
                    </>
                  )}
                </div>

                {entry.status === 'mastered' && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onReopenWord(q.id)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" /> 重複習
                    </button>
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#2d6a4f]">
                      <CheckCircle2 className="w-3.5 h-3.5" /> 已攻克
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
