export type QuestionType = 'sound' | 'shape';

/** 全國語文競賽臺灣客語五大腔調 */
export type HakkaDialect = 'sixian' | 'hailu' | 'dapu' | 'raoping' | 'zhaoan';

/** 題目所屬學程組別 */
export type GradeLevel = 'elementary' | 'junior';

/** 使用者目前切換的訓練組別範圍 */
export type LevelScope = 'elementary' | 'junior' | 'all';

export type QuestionCategory =
  | '生活口語正字'
  | '入聲韻尾辨析'
  | '聲調調型辨析'
  | '客語多音辨讀'
  | '俗諺文化詞彙'
  | '易錯形近本字'
  | '校本自訂';

export interface Question {
  id: string;
  dialect: HakkaDialect;
  type: QuestionType;
  level: GradeLevel;
  category: QuestionCategory;
  difficulty: 1 | 2 | 3;
  /** 字音題放完整客語詞語；字形題以（　）標出待寫單字 */
  phrase: string;
  /** 字音題為目標漢字；字形題為目標字客語拼音（調型） */
  targetChar: string;
  targetIndex?: number;
  /** 字音題為正確客語拼音（調型）；字形題為正確標準客語漢字 */
  answer: string;
  choices: string[];
  /** 教育部《臺灣客語辭典》原始釋義（保留官方原意） */
  definition: string;
  /** 學習解說與腔調／部首提示 */
  explanation: string;
  strokeTip?: string;
  /** 教育部官典原始音檔檔名（如 hk0000000092-1-1） */
  audioId?: string;
  /** 教育部官典序號 */
  moeSerial?: string;
  /** 完整詞語（便於對齊與查辭典） */
  word: string;
  /** 該詞完整客語拼音（調型，以空白分隔） */
  wordPinyin: string;
  source: string;
}

export interface WrongWordEntry {
  questionId: string;
  wrongCount: number;
  consecutiveCorrect: number;
  nextReviewAt: string;
  lastWrongAt: string;
  status: 'active' | 'mastered';
}

export type PracticeMode =
  | 'quick'
  | 'mock200'
  | 'paper200'
  | 'pinyinBuild'
  | 'strokeDrill'
  | 'wrongReview'
  | 'toneTwin'
  | 'shapeTwin';

export interface PracticeRecord {
  recordId: string;
  timestamp: string;
  dialect: HakkaDialect;
  mode: PracticeMode;
  soundCorrect: number;
  soundTotal: number;
  shapeCorrect: number;
  shapeTotal: number;
  score: number;
  durationSec: number;
  speedQpm: number;
  wrongIds: string[];
}

export interface PrintJobConfig {
  kind: 'mock200' | 'answer200' | 'wrongSheet' | 'customQuiz';
  dialect: HakkaDialect;
  title: string;
  subtitle?: string;
  questions: Question[];
  showAnswers: boolean;
  studentLabel?: string;
  headerOrg?: string;
  layout?: 'horizontal' | 'vertical';
}
