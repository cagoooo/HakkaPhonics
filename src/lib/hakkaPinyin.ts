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
  accentColor: string;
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
    accentColor: '#1b3b5a',
    description: '苗栗・桃園・屏東六堆主流腔調｜陰平 ˊ(24)、陽平 ˇ(11)、上聲 ˋ(31)、去聲無調(55)、陰入 ˋ(2)、陽入無調(5)',
    toneSummary: '四縣 6 調：陰平 ˊ / 陽平 ˇ / 上聲 ˋ / 去聲無調 / 陰入 ˋ / 陽入無調',
    tones: [
      { mark: 'ˊ', label: '陰平 (24)', toneValue: '24', entering: false, example: 'amˊ' },
      { mark: 'ˇ', label: '陽平 (11)', toneValue: '11', entering: false, example: 'ieuˇ' },
      { mark: 'ˋ', label: '上聲 (31)', toneValue: '31', entering: false, example: 'eˋ' },
      { mark: '', label: '去聲 (55 無調)', toneValue: '55', entering: false, example: 'se' },
      { mark: 'ˋ', label: '陰入 (2 促調)', toneValue: '2', entering: true, example: 'sogˋ' },
      { mark: '', label: '陽入 (5 無調)', toneValue: '5', entering: true, example: 'siid' },
    ],
    numericToMark: { '24': 'ˊ', '11': 'ˇ', '31': 'ˋ', '55': '', '2': 'ˋ', '5': '' },
  },
  hailu: {
    value: 'hailu',
    label: '海陸腔',
    shortLabel: '海陸',
    icon: '🌊',
    badge: '7 調系統',
    toneCount: 7,
    accentColor: '#2d6a4f',
    description: '新竹・桃園觀音新屋龍潭常見腔調｜陰平 ˋ(53)、陽平無調(55)、上聲 ˊ(24)、陰去 ˇ(11)、陽去 +(33)、陰入無調(5)、陽入 ˋ(2)',
    toneSummary: '海陸 7 調：陰平 ˋ / 陽平無調 / 上聲 ˊ / 陰去 ˇ / 陽去 + / 陰入無調 / 陽入 ˋ',
    tones: [
      { mark: 'ˋ', label: '陰平 (53)', toneValue: '53', entering: false, example: 'amˋ' },
      { mark: '', label: '陽平 (55 無調)', toneValue: '55', entering: false, example: 'rhau' },
      { mark: 'ˊ', label: '上聲 (24)', toneValue: '24', entering: false, example: 'giˊ' },
      { mark: 'ˇ', label: '陰去 (11)', toneValue: '11', entering: false, example: 'seˇ' },
      { mark: '+', label: '陽去 (33)', toneValue: '33', entering: false, example: 'hon+' },
      { mark: '', label: '陰入 (5 無調)', toneValue: '5', entering: true, example: 'sog' },
      { mark: 'ˋ', label: '陽入 (2 促調)', toneValue: '2', entering: true, example: 'shidˋ' },
    ],
    numericToMark: { '53': 'ˋ', '55': '', '24': 'ˊ', '11': 'ˇ', '33': '+', '5': '', '2': 'ˋ' },
  },
  dapu: {
    value: 'dapu',
    label: '大埔腔',
    shortLabel: '大埔',
    icon: '⛰️',
    badge: '6 調＋超陰平',
    toneCount: 7,
    accentColor: '#7c3aed',
    description: '臺中東勢・石岡・新社・和平代表腔調｜陰平 +(33)、超陰平 ˊ(35)、陽平 ˇ(113)、上聲 ˆ(31)、去聲 ˋ(53)、陰入 ˆ(21)、陽入 ˋ(54)',
    toneSummary: '大埔 6 調＋超陰平：陰平 + / 超陰平 ˊ / 陽平 ˇ / 上聲 ˆ / 去聲 ˋ / 陰入 ˆ / 陽入 ˋ',
    tones: [
      { mark: '+', label: '陰平 (33)', toneValue: '33', entering: false, example: 'di+' },
      { mark: 'ˊ', label: '超陰平 (35)', toneValue: '35', entering: false, example: 'loiˊ' },
      { mark: 'ˇ', label: '陽平 (113)', toneValue: '113', entering: false, example: 'loiˇ' },
      { mark: 'ˆ', label: '上聲 (31)', toneValue: '31', entering: false, example: 'giuˆ' },
      { mark: 'ˋ', label: '去聲 (53)', toneValue: '53', entering: false, example: 'buˋ' },
      { mark: 'ˆ', label: '陰入 (21 促調)', toneValue: '21', entering: true, example: 'rhidˆ' },
      { mark: 'ˋ', label: '陽入 (54 促調)', toneValue: '54', entering: true, example: 'shibˋ' },
    ],
    numericToMark: { '33': '+', '35': 'ˊ', '113': 'ˇ', '31': 'ˆ', '53': 'ˋ', '21': 'ˆ', '54': 'ˋ' },
  },
  raoping: {
    value: 'raoping',
    label: '饒平腔',
    shortLabel: '饒平',
    icon: '🍃',
    badge: '6 調系統',
    toneCount: 6,
    accentColor: '#0f766e',
    description: '新竹芎林竹北・苗栗卓蘭・桃園中壢平鎮常見腔調｜陰平 ˇ(11)、陽平無調(55)、上聲 ˋ(53)、去聲 ˊ(24)、陰入 ˋ(2)、陽入無調(5)',
    toneSummary: '饒平 6 調：陰平 ˇ / 陽平無調 / 上聲 ˋ / 去聲 ˊ / 陰入 ˋ / 陽入無調',
    tones: [
      { mark: 'ˇ', label: '陰平 (11)', toneValue: '11', entering: false, example: 'bauˇ' },
      { mark: '', label: '陽平 (55 無調)', toneValue: '55', entering: false, example: 'ca' },
      { mark: 'ˋ', label: '上聲 (53)', toneValue: '53', entering: false, example: 'biˋ' },
      { mark: 'ˊ', label: '去聲 (24)', toneValue: '24', entering: false, example: 'kiˊ' },
      { mark: 'ˋ', label: '陰入 (2 促調)', toneValue: '2', entering: true, example: 'bodˋ' },
      { mark: '', label: '陽入 (5 無調)', toneValue: '5', entering: true, example: 'chid' },
    ],
    numericToMark: { '11': 'ˇ', '55': '', '53': 'ˋ', '24': 'ˊ', '2': 'ˋ', '5': '' },
  },
  zhaoan: {
    value: 'zhaoan',
    label: '詔安腔',
    shortLabel: '詔安',
    icon: '🌾',
    badge: '6 調＋bb/ee/oo',
    toneCount: 6,
    accentColor: '#b45309',
    description: '雲林崙背・二崙・西螺及桃園大溪八德代表腔調｜陰平 ˇ(11)、陽平 ˋ(53)、上聲 ˆ(31)、去聲無調(55)、陰入 ˊ(24)、陽入 ˋ(43)，具特有 bb / ee / oo / nn',
    toneSummary: '詔安 6 調：陰平 ˇ / 陽平 ˋ / 上聲 ˆ / 去聲無調 / 陰入 ˊ / 陽入 ˋ',
    tones: [
      { mark: 'ˇ', label: '陰平 (11)', toneValue: '11', entering: false, example: 'bauˇ' },
      { mark: 'ˋ', label: '陽平 (53)', toneValue: '53', entering: false, example: 'caˋ' },
      { mark: 'ˆ', label: '上聲 (31)', toneValue: '31', entering: false, example: 'biˆ' },
      { mark: '', label: '去聲 (55 無調)', toneValue: '55', entering: false, example: 'ki' },
      { mark: 'ˊ', label: '舒化陰入 (24)', toneValue: '24', entering: false, example: 'baˊ' },
      { mark: 'ˊ', label: '陰入 (24 促調)', toneValue: '24', entering: true, example: 'budˊ' },
      { mark: 'ˋ', label: '陽入 (43 促調)', toneValue: '43', entering: true, example: 'chidˋ' },
    ],
    numericToMark: { '11': 'ˇ', '53': 'ˋ', '31': 'ˆ', '55': '', '24': 'ˊ', '43': 'ˋ' },
  },
};

export const DIALECT_OPTIONS: DialectConfig[] = [
  DIALECT_META.sixian,
  DIALECT_META.hailu,
  DIALECT_META.dapu,
  DIALECT_META.raoping,
  DIALECT_META.zhaoan,
];

/** 臺灣客語拼音聲母 */
export const HAKKA_INITIALS_COMMON = [
  'b', 'p', 'm', 'f', 'v',
  'd', 't', 'n', 'l',
  'g', 'k', 'ng', 'h',
  'j', 'q', 'x',
  'z', 'c', 's',
] as const;

export const HAKKA_INITIALS_POSTALVEOLAR = ['zh', 'ch', 'sh', 'rh'] as const;
export const HAKKA_INITIALS_ZHAOAN_EXTRA = ['bb'] as const;

export function getInitialsForDialect(dialect: HakkaDialect): string[] {
  if (dialect === 'sixian') return [...HAKKA_INITIALS_COMMON];
  const baseNoJqx = HAKKA_INITIALS_COMMON.filter((x) => x !== 'j' && x !== 'q' && x !== 'x');
  if (dialect === 'zhaoan') {
    return ['b', ...HAKKA_INITIALS_ZHAOAN_EXTRA, ...baseNoJqx.slice(1), ...HAKKA_INITIALS_POSTALVEOLAR];
  }
  return [...baseNoJqx, ...HAKKA_INITIALS_POSTALVEOLAR];
}

export const HAKKA_FINALS_OPEN = [
  'a', 'e', 'i', 'ii', 'o', 'u', 'er',
  'ai', 'au', 'eu', 'ia', 'iai', 'iau', 'ie', 'ieu', 'io', 'iu', 'iui', 'oi', 'ua', 'uai', 'ue', 'ui',
] as const;

export const HAKKA_FINALS_OPEN_ZHAOAN = ['ee', 'eeu', 'oo', 'ioo'] as const;

export const HAKKA_FINALS_NASAL = [
  'm', 'n', 'ng',
  'am', 'an', 'ang', 'em', 'en', 'iam', 'ian', 'iang', 'iem', 'ien', 'im', 'in',
  'iim', 'iin', 'iong', 'iun', 'iung', 'on', 'ong', 'uan', 'uang', 'uen', 'un', 'ung',
] as const;

export const HAKKA_FINALS_NASAL_ZHAOAN = ['ann', 'enn', 'inn', 'onn', 'iann', 'ienn', 'ionn'] as const;

export const HAKKA_FINALS_ENTERING = [
  'ab', 'ad', 'ag', 'eb', 'ed',
  'iab', 'iad', 'iag', 'ieb', 'ied', 'ib', 'id',
  'iib', 'iid', 'iog', 'iud', 'iug', 'od', 'og', 'uad', 'uag', 'ued', 'ud', 'ug',
] as const;

export function getFinalsForDialect(
  dialect: HakkaDialect,
  group: 'open' | 'nasal' | 'entering',
): string[] {
  if (group === 'entering') return [...HAKKA_FINALS_ENTERING];
  if (group === 'open') {
    return dialect === 'zhaoan'
      ? [...HAKKA_FINALS_OPEN, ...HAKKA_FINALS_OPEN_ZHAOAN]
      : [...HAKKA_FINALS_OPEN];
  }
  return dialect === 'zhaoan'
    ? [...HAKKA_FINALS_NASAL, ...HAKKA_FINALS_NASAL_ZHAOAN]
    : [...HAKKA_FINALS_NASAL];
}

export function isEnteringBase(base: string): boolean {
  const s = base.trim().toLowerCase();
  return s.endsWith('b') || s.endsWith('d') || (s.endsWith('g') && !s.endsWith('ng'));
}

/** 將教育部 ODS 數字標調音節轉為全國語文競賽「調型符號」拼音 */
export function numericToCompetitionSyllable(raw: string, dialect: HakkaDialect): string {
  const s = raw.trim().toLowerCase();
  const m = s.match(/^([a-z]+)(113|24|11|31|55|53|33|35|21|54|43|2|5)$/);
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
  const m = s.match(/^([a-z]+)([ˊˇˋ+ˆ]?)$/);
  if (!m) return false;
  const [, base, mark] = m;
  const entering = isEnteringBase(base);
  const allowedMarks = new Set(
    DIALECT_META[dialect].tones.filter((t) => t.entering === entering).map((t) => t.mark),
  );
  return allowedMarks.has(mark);
}

/** 取得該腔調拼音鍵盤可用的調型按鈕（自動區分入聲尾與舒聲尾） */
export function getToneButtonsForBase(dialect: HakkaDialect, finalPart: string): ToneSpec[] {
  const entering = isEnteringBase(finalPart);
  return DIALECT_META[dialect].tones.filter((t) => t.entering === entering);
}
