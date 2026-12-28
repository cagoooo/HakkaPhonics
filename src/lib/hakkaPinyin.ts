import type { HakkaDialect } from '../types';

export interface ToneSpec {
  mark: string;
  label: string;
  toneValue: string;
  entering: boolean;
  example: string;
}

export interface DialectConfig {
  value: HakkaDialect;
  label: string;
  shortLabel: string;
  icon: string;
  badge: string;
  toneCount: number;
  description: string;
  toneSummary: string;
  tones: ToneSpec[];
  /** 教育部 ODS 數字調值 → 全國賽調型符號 */
  numericToMark: Record<string, string>;
}

export const DIALECT_META: Record<HakkaDialect, DialectConfig> = {
  sixian: {
    value: 'sixian',
    label: '四縣腔',
    shortLabel: '四縣',
    icon: '🏮',
    badge: '6 調系統',
    toneCount: 6,
    description: '苗栗・桃園・屏東六堆主流腔調｜陰平 ˊ(24)、陽平 ˇ(11)、上聲 ˋ(31)、去聲無調(55)、陰入 ˋ(2)、陽入無調(5)',
    toneSummary: '四縣 6 調：陰平 ˊ / 陽平 ˇ / 上聲 ˋ / 去聲無調 / 陰入 ˋ / 陽入無調',
    tones: [
      { mark: 'ˊ', label: '陰平 (24)', toneValue: '24', entering: false, example: 'amˊ' },
      { mark: 'ˇ', label: '陽平 (11)', toneValue: '11', entering: false, example: 'ieuˇ' },
      { mark: 'ˋ', label: '上聲 (31)', toneValue: '31', entering: false, example: 'eˋ' },
      { mark: '', label: '去聲 (55 無調)', toneValue: '55', entering: false, example: 'ge' },
      { mark: 'ˋ', label: '陰入 (2 促調)', toneValue: '2', entering: true, example: 'sogˋ' },
      { mark: '', label: '陽入 (5 無調)', toneValue: '5', entering: true, example: 'pog' },
    ],
    numericToMark: {
      '24': 'ˊ',
      '11': 'ˇ',
      '31': 'ˋ',
      '55': '',
      '2': 'ˋ',
      '5': '',
    },
  },
  hailu: {
    value: 'hailu',
    label: '海陸腔',
    shortLabel: '海陸',
    icon: '🌊',
    badge: '7 調系統',
    toneCount: 7,
    description: '新竹・桃園觀音新屋龍潭常見腔調｜陰平 ˋ(53)、陽平無調(55)、上聲 ˊ(24)、陰去 ˇ(11)、陽去 +(33)、陰入無調(5)、陽入 ˋ(2)',
    toneSummary: '海陸 7 調：陰平 ˋ / 陽平無調 / 上聲 ˊ / 陰去 ˇ / 陽去 + / 陰入無調 / 陽入 ˋ',
    tones: [
      { mark: 'ˋ', label: '陰平 (53)', toneValue: '53', entering: false, example: 'amˋ' },
      { mark: '', label: '陽平 (55 無調)', toneValue: '55', entering: false, example: 'rhau' },
      { mark: 'ˊ', label: '上聲 (24)', toneValue: '24', entering: false, example: 'giˊ' },
      { mark: 'ˇ', label: '陰去 (11)', toneValue: '11', entering: false, example: 'seˇ' },
      { mark: '+', label: '陽去 (33)', toneValue: '33', entering: false, example: 'hon+' },
      { mark: '', label: '陰入 (5 無調)', toneValue: '5', entering: true, example: 'sog' },
      { mark: 'ˋ', label: '陽入 (2 促調)', toneValue: '2', entering: true, example: 'pogˋ' },
    ],
    numericToMark: {
      '53': 'ˋ',
      '55': '',
      '24': 'ˊ',
      '11': 'ˇ',
      '33': '+',
      '5': '',
      '2': 'ˋ',
    },
  },
};

export const DIALECT_OPTIONS: DialectConfig[] = [DIALECT_META.sixian, DIALECT_META.hailu];

/** 臺灣客語拼音聲母（四縣與海陸共用基礎，海陸額外有 zh / ch / sh / rh） */
export const HAKKA_INITIALS_COMMON = [
  'b', 'p', 'm', 'f', 'v',
  'd', 't', 'n', 'l',
  'g', 'k', 'ng', 'h',
  'j', 'q', 'x',
  'z', 'c', 's',
] as const;

export const HAKKA_INITIALS_HAILU_EXTRA = ['zh', 'ch', 'sh', 'rh'] as const;

export function getInitialsForDialect(dialect: HakkaDialect): string[] {
  return dialect === 'hailu'
    ? [...HAKKA_INITIALS_COMMON, ...HAKKA_INITIALS_HAILU_EXTRA]
    : [...HAKKA_INITIALS_COMMON];
}

/** 常用韻母分組：開尾韻、鼻尾韻（-m/-n/-ng）、入聲促尾韻（-b/-d/-g） */
export const HAKKA_FINALS_OPEN = [
  'a', 'e', 'i', 'ii', 'o', 'u', 'er',
  'ai', 'au', 'eu', 'ia', 'iai', 'iau', 'ie', 'ieu', 'io', 'iu', 'iui', 'oi', 'ua', 'uai', 'ue', 'ui',
] as const;

export const HAKKA_FINALS_NASAL = [
  'm', 'n', 'ng',
  'am', 'an', 'ang', 'em', 'en', 'iam', 'ian', 'iang', 'iem', 'ien', 'im', 'in',
  'iim', 'iin', 'iong', 'iun', 'iung', 'on', 'ong', 'uan', 'uang', 'uen', 'un', 'ung',
] as const;

export const HAKKA_FINALS_ENTERING = [
  'ab', 'ad', 'ag', 'eb', 'ed',
  'iab', 'iad', 'iag', 'ieb', 'ied', 'ib', 'id',
  'iib', 'iid', 'iog', 'iud', 'iug', 'od', 'og', 'uad', 'uag', 'ued', 'ud', 'ug',
] as const;

export function isEnteringBase(base: string): boolean {
  const s = base.trim().toLowerCase();
  return s.endsWith('b') || s.endsWith('d') || (s.endsWith('g') && !s.endsWith('ng'));
}

/** 將教育部 ODS 數字標調音節轉為全國語文競賽「調型符號」拼音 */
export function numericToCompetitionSyllable(raw: string, dialect: HakkaDialect): string {
  const s = raw.trim().toLowerCase();
  const m = s.match(/^([a-z]+)(24|11|31|55|53|33|2|5)$/);
  if (!m) return s;
  const [, base, toneNum] = m;
  const mark = DIALECT_META[dialect].numericToMark[toneNum];
  if (mark === undefined) return s;
  return `${base}${mark}`;
}

export function normalizeHakkaPinyin(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/'/g, 'ˊ')
    .replace(/`/g, 'ˋ')
    .replace(/＋/g, '+')
    .replace(/\^/g, 'ˆ');
}

export function assembleHakkaSyllable(initial: string, finalPart: string, toneMark: string): string {
  const base = `${initial}${finalPart}`.trim().toLowerCase();
  if (!base) return '';
  return `${base}${toneMark}`;
}

export function compareHakkaPinyin(a: string, b: string): boolean {
  return normalizeHakkaPinyin(a) === normalizeHakkaPinyin(b);
}

/** 驗證音節是否符合指定腔調《臺灣客語拼音方案》基本合法格式 */
export function isValidHakkaSyllable(syl: string, dialect: HakkaDialect): boolean {
  const s = normalizeHakkaPinyin(syl);
  const m = s.match(/^([a-z]+)([ˊˇˋ+]?)$/);
  if (!m) return false;
  const [, base, mark] = m;
  const entering = isEnteringBase(base);
  if (entering) {
    // 兩腔入聲都只有「無調」與「ˋ」兩種調型（四縣 陰入ˋ/陽入無；海陸 陰入無/陽入ˋ）
    return mark === '' || mark === 'ˋ';
  }
  if (dialect === 'sixian') {
    // 四縣舒聲不應出現 +
    return mark === '' || mark === 'ˊ' || mark === 'ˇ' || mark === 'ˋ';
  }
  // 海陸舒聲含 ˋ / 無調 / ˊ / ˇ / +
  return mark === '' || mark === 'ˊ' || mark === 'ˇ' || mark === 'ˋ' || mark === '+';
}

/** 取得該腔調拼音鍵盤可用的調型按鈕（自動區分入聲尾與舒聲尾） */
export function getToneButtonsForBase(dialect: HakkaDialect, finalPart: string): ToneSpec[] {
  const entering = isEnteringBase(finalPart);
  return DIALECT_META[dialect].tones.filter((t) => t.entering === entering);
}

/** 產生易混淆的同韻／同聲調干擾音節（供程式測試與自訂題輔助） */
export function describeToneOfSyllable(syl: string, dialect: HakkaDialect): string {
  const s = normalizeHakkaPinyin(syl);
  const m = s.match(/^([a-z]+)([ˊˇˋ+]?)$/);
  if (!m) return '';
  const [, base, mark] = m;
  const entering = isEnteringBase(base);
  const match = DIALECT_META[dialect].tones.find((t) => t.entering === entering && t.mark === mark);
  return match ? match.label : '';
}
