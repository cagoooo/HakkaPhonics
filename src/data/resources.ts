export interface ExternalResource {
  id: string;
  title: string;
  org: string;
  url: string;
  description: string;
  tags: string[];
  badge: string;
}

export interface DeductionTrap {
  id: string;
  title: string;
  severity: '致命（0分）' | '高頻扣分' | '細節提醒';
  rule: string;
  exampleBad: string;
  exampleGood: string;
  tip: string;
}

export interface TrainingWeek {
  week: number;
  phase: string;
  goal: string;
  studentTasks: string[];
  teacherFocus: string;
  targetSpeed: string;
}

export const OFFICIAL_RESOURCES: ExternalResource[] = [
  {
    id: 'moe-hakkadict',
    title: '教育部《臺灣客語辭典》官方網站',
    org: '中華民國教育部',
    url: 'https://hakkadict.moe.edu.tw/',
    description: '全國語文競賽臺灣客語字音字形的唯一漢字與拼音準繩，完整收錄四縣、海陸、大埔、饒平、詔安、南四縣六腔音讀與真人發音',
    tags: ['唯一準繩', '六腔音讀', '真人發音'],
    badge: '必備首選',
  },
  {
    id: 'moe-hakka-pinyin',
    title: '教育部《臺灣客家語拼音方案使用手冊》',
    org: '教育部終身教育司',
    url: 'https://language.moe.gov.tw/',
    description: '查閱各腔調聲母、韻母、入聲韻尾（-b/-d/-g）與調型符號官方規定，備賽前必讀聲調對照表',
    tags: ['拼音方案', '聲調符號', '官方規範'],
    badge: '標調準則',
  },
  {
    id: 'hakka-cert',
    title: '客委會「哈客網路學院」與客語能力認證專區',
    org: '客家委員會',
    url: 'https://elearning.hakka.gov.tw/',
    description: '免費客語初級、中級、中高級詞彙教材與線上聽力練習，幫助學生累積豐富生活詞彙與語感',
    tags: ['免費教材', '客語認證', '聽力語感'],
    badge: '日常扎根',
  },
  {
    id: 'moe-stroke',
    title: '教育部《國字標準字體筆順學習網》',
    org: '中華民國教育部',
    url: 'https://stroke-order.learningweb.moe.edu.tw/',
    description: '查詢客語標準漢字的筆畫與點撇細節，避免寫出簡體字、異體字或少一點多一撇被扣分',
    tags: ['標準字體', '筆順動畫', '手寫校對'],
    badge: '筆畫神器',
  },
  {
    id: 'moe-nlc',
    title: '教育部全國語文競賽官方網站',
    org: '全國語文競賽大會',
    url: 'https://nlc.moe.edu.tw/',
    description: '查詢最新年度全國語文競賽實施要點、臺灣客語字音字形國小組與國中組競賽規則與歷屆決賽資料',
    tags: ['實施要點', '15分鐘200字', '大會官網'],
    badge: '官方規則',
  },
  {
    id: 'taoyuan-lang',
    title: '桃園市語文競賽官方網站',
    org: '桃園市政府教育局',
    url: 'https://lang.twnpo.com/',
    description: '桃園市分區複賽與市決賽簡章、公告、參賽須知與歷年競賽資訊（石門國小選手必查！）',
    tags: ['桃園市賽', '分區賽', '在地必看'],
    badge: '在地資源',
  },
];

export const PRACTICE_SITES: ExternalResource[] = [
  {
    id: 'moedict-hakka',
    title: '萌典 — 臺灣客語辭典線上快查',
    org: 'g0v 開源社群',
    url: 'https://www.moedict.tw/:%E9%A3%9F%E6%9C%9D',
    description: '支援網址直接帶詞目查四縣、海陸、大埔、饒平、詔安多腔讀音，手機平板查詞超流暢',
    tags: ['快速查詞', '多腔對照', '開源工具'],
    badge: '查詞超快',
  },
  {
    id: 'hakka-1500-sixian',
    title: '全國語文競賽「客語字音字形建議識字詞彙 1500 選（四縣腔）」檢索',
    org: '各縣市本土語文教學資源網',
    url: 'https://www.google.com/search?q=%E5%AE%A2%E8%AA%9E%E5%AD%97%E9%9F%B3%E5%AD%97%E5%BD%A2%E5%BB%BA%E8%AD%B0%E8%AD%98%E5%AD%97%E8%A9%9E%E5%BD%99+1500+%E5%9B%9B%E7%B8%A3+pdf',
    description: '一鍵檢索各縣市公開分享的四縣腔 1500 建議詞彙 PDF，與本站四縣腔 400 題交替刷讀最有效',
    tags: ['四縣腔', '1500選', '建議詞彙'],
    badge: '四縣必備',
  },
  {
    id: 'hakka-1500-hailu',
    title: '全國語文競賽「客語字音字形建議識字詞彙 1500 選（海陸腔）」檢索',
    org: '各縣市本土語文教學資源網',
    url: 'https://www.google.com/search?q=%E5%AE%A2%E8%AA%9E%E5%AD%97%E9%9F%B3%E5%AD%97%E5%BD%A2%E5%BB%BA%E8%AD%B0%E8%AD%98%E5%AD%97%E8%A9%9E%E5%BD%99+1500+%E6%B5%B7%E9%99%B8+pdf',
    description: '一鍵檢索海陸腔 1500 建議詞彙與各縣市歷屆試題，特別適合對照海陸 7 調調型差異',
    tags: ['海陸腔', '1500選', '建議詞彙'],
    badge: '海陸必備',
  },
  {
    id: 'hakka-1500-dapu-raoping-zhaoan',
    title: '全國語文競賽「客語 1500 選（大埔・饒平・詔安腔）」詞彙檢索',
    org: '各縣市本土語文教學資源網',
    url: 'https://www.google.com/search?q=%E5%AE%A2%E8%AA%9E%E5%AD%97%E9%9F%B3%E5%AD%97%E5%BD%A2+%E5%A4%A7%E5%9F%94+%E9%A5%92%E5%B9%B3+%E8%A9%94%E5%AE%89+1500+pdf',
    description: '快速檢索臺中東勢大埔腔、新竹苗栗饒平腔、雲林詔安腔等建議詞彙表，搭配本站三腔 1,200 題交替刷練',
    tags: ['大埔腔', '饒平腔', '詔安腔'],
    badge: '三腔必備',
  },
  {
    id: 'hakka-past-exams',
    title: '歷屆全國語文競賽「臺灣客語字音字形」原卷與解答檢索',
    org: '全國各縣市與中小學公開資源',
    url: 'https://www.google.com/search?q=%E5%85%A8%E5%9C%8B%E8%AA%9E%E6%96%87%E7%AB%B6%E8%B3%BD+%E5%AE%A2%E8%AA%9E%E5%AD%97%E9%9F%B3%E5%AD%97%E5%BD%A2+%E8%A9%A6%E9%A1%8C+%E8%A7%A3%E7%AD%94+pdf',
    description: '快速尋找 110–114 年全國賽及縣市賽五大腔調原卷 PDF，搭配本站 15 分鐘紙本計時器全真演練',
    tags: ['歷屆原卷', 'PDF考古題', '紙本衝刺'],
    badge: '考古挖寶',
  },
  {
    id: 'mandarin-sister',
    title: '姊妹站：國語字音字形訓練平台（國小・國中語文競賽）',
    org: '桃園市龍潭區石門國民小學 阿凱老師',
    url: 'https://cagoooo.github.io/Phonics/',
    description: '同班或同校兼練國語字音字形的選手，可直接前往國語版刷 1,196 題題庫與 10 分鐘模擬考',
    tags: ['國語版', '姊妹站', '阿凱老師'],
    badge: '同系列站',
  },
  {
    id: 'taigi-sister',
    title: '姊妹站：臺灣台語字音字形訓練平台',
    org: '桃園市龍潭區石門國民小學 阿凱老師',
    url: 'https://cagoooo.github.io/TaigiPhonics/',
    description: '準備台語組的同學可以用，800 題練習附真人發音，還有臺羅拼組鍵盤和 15 分鐘模擬卷',
    tags: ['台語版', '姊妹站', '真人發音'],
    badge: '新上線',
  },
];

export const DEDUCTION_TRAPS: DeductionTrap[] = [
  {
    id: 'trap-erase',
    title: '1. 嚴禁塗改，一經塗改該題直接 0 分',
    severity: '致命（0分）',
    rule: '比賽一律限用藍、黑色原子筆或鋼筆作答，禁止鉛筆、擦擦筆、立可帶或修正液；落筆後塗黑修改一律不給分',
    exampleBad: '把調號「ˊ」描改為「ˋ」，或把入聲尾「-d」塗改成「-g」',
    exampleGood: '落筆前先默拼 0.5 秒確認聲母、韻尾與調型，一筆到位工整寫完',
    tip: '平常用本站「紙本模擬卷」練 15 分鐘實戰時，就全程使用 0.5mm 藍筆並收起立可帶',
  },
  {
    id: 'trap-dialect-mix',
    title: '2. 五大腔調調型符號各有專屬規則，絕不可跨腔混寫！',
    severity: '致命（0分）',
    rule: '比賽須全程依報名腔調書寫本調調型；四縣與海陸調號幾乎相反，大埔有陰平「+」與上聲／陰入「ˆ」，饒平陰平為「ˇ」，詔安另有特有「bb / ee / oo / nn」與上聲「ˆ」',
    exampleBad: '報考四縣腔卻寫出海陸調 amˋ，或大埔腔漏寫「+」與「ˆ」、詔安腔把 bbuˊ 寫成 vuˊ',
    exampleGood: '開練前先看首頁「本腔調型速查卡」：四縣 ˊˇˋ無/ˋ無、海陸 ˋ無ˊˇ+/無ˋ、大埔 +ˊˇˆˋ/ˆˋ、饒平 ˇ無ˋˊ/ˋ無、詔安 ˇˋˆ無/ˊˋ',
    tip: '每天用本站「⌨️ 客語拼音＋調型拼組特訓」練 10 題，動態鍵盤只給本腔合法按鍵，幫手指建立零出錯反射',
  },
  {
    id: 'trap-entering',
    title: '3. 入聲韻尾 -b / -d / -g 與鼻音 -m / -n / -ng 最容易聽混寫錯',
    severity: '高頻扣分',
    rule: '客語保留完整塞音入聲尾（雙唇 -b、舌尖 -d、舌根 -g）與雙唇鼻音尾 -m，寫錯一個字母全題不計分',
    exampleBad: '把「食（siid / shidˋ）」寫成 siig，或把「醃（amˊ / amˋ）」寫成 anˊ',
    exampleGood: '讀完閉嘴雙唇合起來就是 -m / -b；舌尖頂上顎是 -n / -d；舌根往後縮是 -ng / -g',
    tip: '多點開詳解區的「🔊 聽官典真人發音」，一邊聽一邊注意結尾嘴型是否閉唇！',
  },
  {
    id: 'trap-base-tone',
    title: '4. 一律標「本調」，不標口語連讀變調',
    severity: '高頻扣分',
    rule: '全國語文競賽臺灣客語字音字形一律依教育部《臺灣客語辭典》標注單字本調，不寫口語變調後的音高',
    exampleBad: '因為口語連讀念起來變低，就把原本陰平「ˊ」誤標成「ˋ」',
    exampleGood: '牢記該字在《臺灣客語辭典》所列的本調調型，並區分文白異讀',
    tip: '本站「🎵 聲調與入聲韻尾對決」專門對照同字不同音，最能釐清本調與異讀',
  },
  {
    id: 'trap-ortho',
    title: '5. 漢字以教育部《臺灣客語辭典》標準本字為準，禁寫華語借字或簡體字',
    severity: '高頻扣分',
    rule: '標音書寫漢字必須寫教育部規範之客語用字，不能用華語諧音字替代（例如「食朝」不可寫「吃朝」、「細妹仔」不可寫「細妹子」）',
    exampleBad: '把「嗍汗」寫成「吸汗」、「煞猛」寫成「殺猛」、「承蒙」寫成「成蒙」',
    exampleGood: '透過本站「✍️ 客語本字・九宮格盲寫」先不看選項默寫，再用紅字標準標楷體逐筆核對',
    tip: '15 分鐘要寫完 200 字，平均每分鐘至少 13.4 題（每題約 4.5 秒），第 7 分半要完成前半 100 題標音！',
  },
];

export const TRAINING_WEEKS: TrainingWeek[] = [
  {
    week: 1,
    phase: '腔調聲調系統定位',
    goal: '徹底背熟自己參賽腔調（四縣／海陸／大埔／饒平／詔安）的調型位置與入聲規則',
    studentTasks: ['讀完「評審扣分地雷圖鑑」並默寫出本腔聲調表', '做 1 回 20 題自由短測建立起始基準線'],
    teacherFocus: '確認每位選手報名腔調正確，要求從第一週起就用右上標調型書寫、不混數字調',
    targetSpeed: '6–8 題／分',
  },
  {
    week: 2,
    phase: '入聲韻尾 -b / -d / -g 突破',
    goal: '靠嘴型與官典發音分辨雙唇 -b、舌尖 -d、舌根 -g 與陰陽入調號',
    studentTasks: ['每天刷「入聲韻尾辨析」20 題＋聽官典真人發音跟讀', '做 1 回「客語拼音＋調型拼組」15 題'],
    teacherFocus: '帶學生放慢念出閉唇（-b/-m）、頂舌（-d/-n）、收喉（-g/-ng）的口腔動作差異',
    targetSpeed: '8–9 題／分',
  },
  {
    week: 3,
    phase: '生活口語正字與九宮格盲寫',
    goal: '建立客語標準本字觀念，戒掉華語白字與俗寫',
    studentTasks: ['每天「九宮格盲寫自評」20 題，寫完疊紅字逐筆核對', '把寫錯的本字印成錯字訂正卷手寫 3 遍'],
    teacherFocus: '重點抽檢飲食、稱謂、身體器官與常用動詞的客語標準漢字寫法',
    targetSpeed: '9–10 題／分',
  },
  {
    week: 4,
    phase: '多音字與同音本字雙胞胎對決',
    goal: '透過並列對照攻克同字異讀與同音異字陷阱',
    studentTasks: ['每天各做 1 回「聲調與入聲雙胞胎」與「客語本字雙胞胎」', '清空錯字攻克本的到期錯字'],
    teacherFocus: '針對本班最常失分的 20 題整理口訣，加強語境判斷力',
    targetSpeed: '10–11 題／分',
  },
  {
    week: 5,
    phase: '俗諺文化詞彙與國中進階擴張',
    goal: '補齊民俗、諺語、慣用語與進階形近客語詞彙',
    studentTasks: ['每天「俗諺文化詞彙」＋「易錯形近本字」共 30 題', '挑戰週考紙本純字音／純字形 100 題衝刺卷'],
    teacherFocus: '鼓勵國小高階選手也切換「跨組挑戰」接觸更豐富的詞彙量',
    targetSpeed: '11–12 題／分',
  },
  {
    week: 6,
    phase: '全真 15 分鐘 200 題雙軌模擬',
    goal: '適應 15 分鐘高壓手寫，站穩 13.4 題／分全國賽門檻',
    studentTasks: ['每週至少 2 次印出「正式 200 題模擬卷」配 15 分鐘計時器實寫', '把紙本得分登回系統追蹤趨勢'],
    teacherFocus: '嚴格比照全國賽標準批改：塗改畫叉、調號位置歪斜或漏標入聲尾立刻提醒',
    targetSpeed: '13.4 題／分（達標）',
  },
  {
    week: 7,
    phase: '歷屆試題與錯字清零',
    goal: '搭配歷屆 1500 詞表與考古題，把錯字攻克本全部連對 3 次消滅',
    studentTasks: ['結合資源庫檢索歷屆原卷實練', '專攻錯字攻克本「待攻克・字音」與「待攻克・字形」分流消滅'],
    teacherFocus: '可用「題庫管理」匯入校本補充題或歷屆高頻難題讓選手集中刷題',
    targetSpeed: '13.5–15 題／分',
  },
  {
    week: 8,
    phase: '賽前手感維持與心態定錨',
    goal: '穩住寫字節奏、熟悉藍黑筆手感與 7 分半中場配速',
    studentTasks: ['每日僅做 1 回模擬保持手感＋賽前閃卡速讀 5 分鐘', '準備 2 支滑順不斷水的 0.5mm 藍／黑原子筆'],
    teacherFocus: '給予滿滿鼓勵、提醒比賽卡題超過 4 秒先跳過，保持冷靜發揮平常實力',
    targetSpeed: '穩定 14+ 題／分',
  },
];
