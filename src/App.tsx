import { Suspense, useEffect, useMemo, useState } from 'react';
import type {
  HakkaDialect,
  LevelScope,
  PracticeMode,
  PracticeRecord,
  PrintJobConfig,
  Question,
  QuestionCategory,
  QuestionType,
  WrongWordEntry,
} from './types';
import { BUILTIN_QUESTIONS } from './data/questions';
import {
  filterByDialectAndLevel,
  parseDialectFromSearch,
  parseLevelFromSearch,
} from './lib/dialectLevel';
import { DIALECT_META } from './lib/hakkaPinyin';
import { computeDashboardStats } from './lib/scoring';
import { recordCorrectReview, recordWrongAttempt } from './lib/srs';
import {
  loadCustomQuestions,
  loadDialect,
  loadLevelScope,
  loadPrintHeaderOrg,
  loadRecords,
  loadStudentLabel,
  loadWrongBook,
  saveCustomQuestions,
  saveDialect,
  saveLevelScope,
  saveRecords,
  saveWrongBook,
} from './lib/storage';
import { DashboardTab } from './components/DashboardTab';
import { DialectLevelSwitcher } from './components/DialectLevelSwitcher';
import { PrintableReport } from './components/PrintableReport';
import { SiteFooter } from './components/SiteFooter';
import { SwUpdateBanner } from './components/SwUpdateBanner';
import { loadResumable } from './lib/practiceResume';
import { lazyPage } from './lib/lazyPage';

const PracticeTab = lazyPage(() => import('./components/PracticeTab').then((m) => m.PracticeTab));
const WrongBookTab = lazyPage(() => import('./components/WrongBookTab').then((m) => m.WrongBookTab));
const PrintCenterTab = lazyPage(() => import('./components/PrintCenterTab').then((m) => m.PrintCenterTab));
const ResourcesTab = lazyPage(() => import('./components/ResourcesTab').then((m) => m.ResourcesTab));
const BankManagerTab = lazyPage(() => import('./components/BankManagerTab').then((m) => m.BankManagerTab));
const LAZY_PAGES = [PracticeTab, WrongBookTab, PrintCenterTab, ResourcesTab, BankManagerTab];

const pageLoading = (
  <p role="status" className="min-h-[60vh] py-24 text-center text-base font-bold text-[#1b3b5a]">
    載入中，請稍等一下…
  </p>
);

type MainTab = 'dashboard' | 'practice' | 'wrong' | 'print' | 'resources' | 'bank';

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('dashboard');
  const [practiceBusy, setPracticeBusy] = useState(false);
  const [practicePreset, setPracticePreset] = useState<{
    mode?: PracticeMode;
    category?: QuestionCategory | 'all';
    type?: QuestionType | 'mixed';
    count?: number;
    title?: string;
    wrongQuestionIds?: string[];
    wrongLabel?: string;
  } | null>(null);

  const [dialect, setDialect] = useState<HakkaDialect>(
    () => parseDialectFromSearch(window.location.search) ?? loadDialect(),
  );
  const [levelScope, setLevelScope] = useState<LevelScope>(
    () => parseLevelFromSearch(window.location.search) ?? loadLevelScope(),
  );
  const [records, setRecords] = useState<PracticeRecord[]>(() => loadRecords());
  const [wrongBook, setWrongBook] = useState<WrongWordEntry[]>(() => loadWrongBook());
  const [customQuestions, setCustomQuestions] = useState<Question[]>(() => loadCustomQuestions());
  const [printJob, setPrintJob] = useState<PrintJobConfig | null>(null);

  const allQuestions = useMemo(() => {
    const seen = new Set<string>();
    const list: Question[] = [];
    for (const q of [...customQuestions, ...BUILTIN_QUESTIONS]) {
      if (!seen.has(q.id)) {
        seen.add(q.id);
        list.push(q);
      }
    }
    return list;
  }, [customQuestions]);

  const scopedQuestions = useMemo(
    () => filterByDialectAndLevel(allQuestions, dialect, levelScope),
    [allQuestions, dialect, levelScope],
  );

  const dialectCounts = useMemo(() => {
    const counts: Record<HakkaDialect, number> = {
      sixian: 0,
      hailu: 0,
      dapu: 0,
      raoping: 0,
      zhaoan: 0,
    };
    for (const q of allQuestions) {
      counts[q.dialect] = (counts[q.dialect] ?? 0) + 1;
    }
    return counts;
  }, [allQuestions]);

  const elementaryCount = useMemo(
    () => filterByDialectAndLevel(allQuestions, dialect, 'elementary').length,
    [allQuestions, dialect],
  );
  const juniorCount = useMemo(
    () => filterByDialectAndLevel(allQuestions, dialect, 'junior').length,
    [allQuestions, dialect],
  );

  const handleChangeDialect = (next: HakkaDialect) => {
    setDialect(next);
    saveDialect(next);
  };

  const handleChangeLevel = (next: LevelScope) => {
    setLevelScope(next);
    saveLevelScope(next);
  };

  const stats = useMemo(
    () => computeDashboardStats(records, wrongBook, scopedQuestions, dialect),
    [records, wrongBook, scopedQuestions, dialect],
  );

  // 背景預載其他分頁
  useEffect(() => {
    const timer = setTimeout(async () => {
      for (const page of LAZY_PAGES) await page.preload();
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  // 開頁檢查網址參數與未完成測驗
  useEffect(() => {
    const urlDialect = parseDialectFromSearch(window.location.search);
    if (urlDialect) {
      setDialect(urlDialect);
      saveDialect(urlDialect);
    }
    const urlLevel = parseLevelFromSearch(window.location.search);
    if (urlLevel) {
      setLevelScope(urlLevel);
      saveLevelScope(urlLevel);
    }
    const activeD = urlDialect ?? dialect;
    const unfinished = loadResumable(activeD, allQuestions);
    if (unfinished) {
      setActiveTab('practice');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCompleteSession = (
    record: PracticeRecord,
    wrongIds: string[],
    reviewedCorrectIds: string[],
  ) => {
    const nextRecords = [...records, record];
    let nextWrong = wrongBook;
    const now = new Date();
    for (const id of wrongIds) nextWrong = recordWrongAttempt(nextWrong, id, now);
    for (const id of reviewedCorrectIds) nextWrong = recordCorrectReview(nextWrong, id, now);
    setRecords(nextRecords);
    setWrongBook(nextWrong);
    saveRecords(nextRecords);
    saveWrongBook(nextWrong);
  };

  const handleMarkWrongManual = (questionId: string) => {
    const nextWrong = recordWrongAttempt(wrongBook, questionId);
    setWrongBook(nextWrong);
    saveWrongBook(nextWrong);
  };

  const handleReopenWord = (questionId: string) => {
    const nextWrong = recordWrongAttempt(wrongBook, questionId);
    setWrongBook(nextWrong);
    saveWrongBook(nextWrong);
  };

  const handleTriggerPrint = (job: PrintJobConfig) => {
    setPrintJob(job);
    setTimeout(() => {
      window.print();
    }, 180);
  };

  const navItems: Array<{ key: MainTab; label: string; badge?: number }> = [
    { key: 'dashboard', label: '🏠 努力儀表板' },
    { key: 'practice', label: '🎯 實戰道場' },
    { key: 'wrong', label: '📕 錯字攻克本', badge: stats.activeWrongCount || undefined },
    { key: 'print', label: '🖨️ 紙本模擬卷' },
    { key: 'resources', label: '📚 客語資源庫' },
    { key: 'bank', label: '🗂️ 題庫管理' },
  ];

  const dialectMeta = DIALECT_META[dialect];

  return (
    <>
      <PrintableReport job={printJob} />

      <div className="screen-app-shell min-h-screen flex flex-col">
        <header
          className="text-white relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #12283d 0%, #1b3b5a 65%, #265378 100%)',
          }}
        >
          <div className="site-container pt-5 pb-6 lg:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src="./icon-192.png"
                alt="臺灣客語字音字形訓練平台（國小・國中語文競賽）"
                width={64}
                height={64}
                className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-2xl shadow-lg border-2 border-white/25 bg-white shrink-0"
              />
              <div>
                <h1 className="text-lg sm:text-2xl lg:text-3xl font-extrabold tracking-tight leading-snug">
                  臺灣客語字音字形訓練平台（國小・國中語文競賽）
                </h1>
                <p className="text-xs sm:text-sm lg:text-base text-slate-200 mt-0.5">
                  全國賽五大腔調（四縣・海陸・大埔・饒平・詔安）{allQuestions.length.toLocaleString('zh-TW')} 題自編練習題（取材自教育部辭典）｜15 分鐘模擬・拼音鍵盤・盲寫・紙本卷
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-center sm:shrink-0">
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 border border-white/25 text-xs sm:text-sm font-bold text-white">
                <span>{dialectMeta.icon}</span>
                <span>{dialectMeta.label}・本機自動存檔</span>
              </span>
            </div>
          </div>
        </header>

        <nav className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#e3d9c5] shadow-xs">
          <div className="site-container flex items-center justify-between">
            <div className="flex items-center overflow-x-auto no-scrollbar gap-1.5 lg:gap-2.5 py-2 w-full">
              {navItems.map((item) => {
                const active = activeTab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActiveTab(item.key)}
                    className={`shrink-0 px-3.5 py-2.5 lg:px-5 lg:py-3 rounded-xl text-xs sm:text-sm lg:text-base font-bold transition cursor-pointer inline-flex items-center gap-2 ${
                      active
                        ? 'bg-[#1b3b5a] text-white shadow-xs'
                        : 'text-slate-700 hover:bg-[#f2ece0] hover:text-[#1b3b5a]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge !== undefined && (
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                          active ? 'bg-[#c84b31] text-white' : 'bg-[#fdf0ec] text-[#c84b31]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        <main className="flex-1 site-container py-6 lg:py-8">
          <DialectLevelSwitcher
            dialect={dialect}
            levelScope={levelScope}
            dialectCounts={dialectCounts}
            elementaryCount={elementaryCount}
            juniorCount={juniorCount}
            locked={activeTab === 'practice' && practiceBusy}
            onChangeDialect={handleChangeDialect}
            onChangeLevel={handleChangeLevel}
          />

          <Suspense fallback={pageLoading}>
            {activeTab === 'dashboard' && (
              <DashboardTab
                dialect={dialect}
                levelScope={levelScope}
                stats={stats}
                onStartQuick={(category) => {
                  setPracticePreset({ mode: 'quick', category });
                  setActiveTab('practice');
                }}
                onStartMock200={() => {
                  setPracticePreset({ mode: 'mock200' });
                  setActiveTab('practice');
                }}
                onStartWrongReview={() => {
                  setPracticePreset({ mode: 'wrongReview' });
                  setActiveTab('practice');
                }}
                onStartToneTwin={() => {
                  setPracticePreset({ mode: 'toneTwin' });
                  setActiveTab('practice');
                }}
                onStartShapeTwin={() => {
                  setPracticePreset({ mode: 'shapeTwin' });
                  setActiveTab('practice');
                }}
                onGoPrint={() => setActiveTab('print')}
              />
            )}

            {activeTab === 'practice' && (
              <PracticeTab
                dialect={dialect}
                levelScope={levelScope}
                scopedQuestions={scopedQuestions}
                allQuestions={allQuestions}
                wrongBook={wrongBook}
                initialPreset={practicePreset}
                onPresetConsumed={() => setPracticePreset(null)}
                onBusyChange={setPracticeBusy}
                onCompleteSession={handleCompleteSession}
                onMarkWrongManual={handleMarkWrongManual}
              />
            )}

            {activeTab === 'wrong' && (
              <WrongBookTab
                dialect={dialect}
                allQuestions={allQuestions}
                wrongBook={wrongBook}
                onStartWrongReview={(ids, label) => {
                  setPracticePreset({
                    mode: 'wrongReview',
                    wrongQuestionIds: ids,
                    wrongLabel: label,
                  });
                  setActiveTab('practice');
                }}
                onPrintWrongSheet={(qs, filterLabel) =>
                  handleTriggerPrint({
                    kind: 'wrongSheet',
                    dialect,
                    title: filterLabel
                      ? `${dialectMeta.label}個人專屬「${filterLabel}」錯字訂正卷`
                      : `${dialectMeta.label}個人專屬客語錯字加強訂正卷`,
                    subtitle: '針對個人待攻克錯字生成，請以藍黑筆工整訂正 3 遍',
                    questions: qs,
                    showAnswers: true,
                    studentLabel: loadStudentLabel(),
                    headerOrg: loadPrintHeaderOrg() || undefined,
                  })
                }
                onReopenWord={handleReopenWord}
              />
            )}

            {activeTab === 'print' && (
              <PrintCenterTab
                dialect={dialect}
                levelScope={levelScope}
                scopedQuestions={scopedQuestions}
                allQuestions={allQuestions}
                wrongBook={wrongBook}
                onTriggerPrint={handleTriggerPrint}
              />
            )}

            {activeTab === 'resources' && <ResourcesTab />}

            {activeTab === 'bank' && (
              <BankManagerTab
                dialect={dialect}
                levelScope={levelScope}
                builtinQuestions={BUILTIN_QUESTIONS}
                customQuestions={customQuestions}
                onAddCustomQuestion={(q) => {
                  const next = [q, ...customQuestions];
                  setCustomQuestions(next);
                  saveCustomQuestions(next);
                }}
                onImportCustomQuestions={(qs) => {
                  const map = new Map<string, Question>();
                  customQuestions.forEach((q) => map.set(q.id, q));
                  qs.forEach((q) => map.set(q.id, q));
                  const next = Array.from(map.values());
                  setCustomQuestions(next);
                  saveCustomQuestions(next);
                }}
                onDeleteCustomQuestion={(id) => {
                  const next = customQuestions.filter((q) => q.id !== id);
                  setCustomQuestions(next);
                  saveCustomQuestions(next);
                }}
              />
            )}
          </Suspense>
        </main>

        <SiteFooter
          totalQuestions={allQuestions.length}
          onNavigate={(target) => {
            setActiveTab(target);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        <SwUpdateBanner />
      </div>
    </>
  );
}
