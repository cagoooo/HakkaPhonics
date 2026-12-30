interface SiteFooterProps {
  onNavigate: (tab: 'dashboard' | 'practice' | 'wrong' | 'print' | 'resources' | 'bank') => void;
  totalQuestions: number;
}

export function SiteFooter({ onNavigate, totalQuestions }: SiteFooterProps) {
  const version = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '1.0.0';

  return (
    <footer
      className="no-print mt-12 border-t border-[#ddd2be]"
      style={{
        background: 'linear-gradient(180deg, #f2ece0 0%, #eae1ce 100%)',
      }}
    >
      <div
        className="h-1 w-full"
        style={{
          background: 'linear-gradient(90deg, #1b3b5a 0%, #c84b31 55%, #2d6a4f 100%)',
        }}
      />

      <div className="site-container py-8 lg:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-7 items-start">
          {/* ① 品牌區 */}
          <div className="lg:col-span-4 flex items-start gap-3.5">
            <img
              src="./icon-192.png"
              alt="臺灣客語字音字形訓練平台圖示"
              width={48}
              height={48}
              className="w-12 h-12 rounded-xl shadow-md border border-[#d6c9b2] shrink-0 bg-white"
            />
            <div>
              <strong className="block text-base font-extrabold text-[#1b3b5a]">
                臺灣客語字音字形訓練平台（國小・國中語文競賽）
              </strong>
              <span className="block text-sm text-slate-700 mt-1 leading-relaxed">
                專為全國語文競賽臺灣客語字音字形選手與指導老師打造，內建四縣・海陸・大埔・饒平・詔安五大腔調 {totalQuestions.toLocaleString('zh-TW')} 題自編練習題（取材自教育部辭典）與官典真人發音
              </span>
            </div>
          </div>

          {/* ② 三大重點 */}
          <ul className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 list-none p-0 m-0">
            <li className="flex items-start gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-white/80 border border-[#dfd5c2] flex items-center justify-center shrink-0 text-base">
                📖
              </span>
              <div className="text-sm">
                <strong className="block text-[#1b3b5a]">題目取材自教育部《臺灣客語辭典》</strong>
                <span className="text-slate-600 text-xs">
                  自編練習題，不是歷屆試題；詞目、音讀與原始發音依 CC BY-ND 3.0 TW 標示引用
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('bank')}
                  className="block mt-1 p-0 bg-transparent border-0 text-xs font-bold text-[#c84b31] underline underline-offset-2 cursor-pointer"
                >
                  題目怎麼來的？
                </button>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-white/80 border border-[#dfd5c2] flex items-center justify-center shrink-0 text-base">
                ⌨️
              </span>
              <div className="text-sm">
                <strong className="block text-[#1b3b5a]">五大腔調動態拼音鍵盤＋九宮格盲寫</strong>
                <span className="text-slate-600 text-xs">自動切換各腔合法聲母、韻母與調型（含 +、ˆ、bb、ee、oo），加上無選項手寫自評</span>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-white/80 border border-[#dfd5c2] flex items-center justify-center shrink-0 text-base">
                🖨️
              </span>
              <div className="text-sm">
                <strong className="block text-[#1b3b5a]">15 分鐘 200 題全國賽雙軌模擬</strong>
                <span className="text-slate-600 text-xs">線上答題卡＋一鍵列印橫／直書紙本卷與外校自訂抬頭</span>
              </div>
            </li>
          </ul>

          {/* ③ 快速連結 */}
          <nav aria-label="頁尾快速導覽" className="lg:col-span-3">
            <div className="text-sm font-bold text-[#1b3b5a] mb-2.5">快速前往</div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onNavigate('practice')}
                className="px-3 py-1.5 rounded-full bg-white/85 hover:bg-white border border-[#d6c9b2] text-sm font-semibold text-[#1b3b5a] cursor-pointer transition"
              >
                🎯 實戰道場
              </button>
              <button
                type="button"
                onClick={() => onNavigate('wrong')}
                className="px-3 py-1.5 rounded-full bg-white/85 hover:bg-white border border-[#d6c9b2] text-sm font-semibold text-[#1b3b5a] cursor-pointer transition"
              >
                📕 錯字攻克本
              </button>
              <button
                type="button"
                onClick={() => onNavigate('print')}
                className="px-3 py-1.5 rounded-full bg-white/85 hover:bg-white border border-[#d6c9b2] text-sm font-semibold text-[#1b3b5a] cursor-pointer transition"
              >
                🖨️ 紙本模擬卷
              </button>
              <button
                type="button"
                onClick={() => onNavigate('resources')}
                className="px-3 py-1.5 rounded-full bg-white/85 hover:bg-white border border-[#d6c9b2] text-sm font-semibold text-[#1b3b5a] cursor-pointer transition"
              >
                📚 資源總庫
              </button>
              <a
                href="https://cagoooo.github.io/Phonics/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full bg-[#fdf0ec] hover:bg-[#fae2db] border border-[#f2b8a8] text-sm font-semibold text-[#c84b31] no-underline transition"
              >
                🔗 國語字音字形版
              </a>
              <a
                href="https://cagoooo.github.io/TaigiPhonics/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full bg-[#fdf0ec] hover:bg-[#fae2db] border border-[#f2b8a8] text-sm font-semibold text-[#c84b31] no-underline transition"
              >
                🔗 台語字音字形版
              </a>
            </div>
          </nav>
        </div>

        {/* ④ 署名列 */}
        <div className="mt-7 pt-5 border-t border-[#d8ccb6] flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-700">
          <p className="m-0 text-center sm:text-left">
            Made with{' '}
            <span
              aria-label="愛心"
              className="inline-block mx-0.5 align-[-1px]"
              style={{ letterSpacing: 'normal', textTransform: 'none' }}
            >
              ❤️
            </span>{' '}
            by{' '}
            <a
              href="https://cagoooo.github.io/Akai/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#1b3b5a] border-b border-dotted border-current hover:text-[#c84b31] transition pb-0.5 no-underline"
            >
              阿凱老師
            </a>
            <span className="block sm:inline mt-1 sm:mt-0">
              <span className="hidden sm:inline mx-1.5" aria-hidden="true">
                ・
              </span>
              桃園市龍潭區石門國民小學
            </span>
          </p>
          <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-white/75 border border-[#d6c9b2] text-xs font-bold text-[#1b3b5a]">
            v{version}
          </span>
        </div>
      </div>
    </footer>
  );
}
