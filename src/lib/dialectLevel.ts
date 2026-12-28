import type { GradeLevel, HakkaDialect, LevelScope } from '../types';

export interface LevelMeta {
  value: LevelScope;
  label: string;
  shortLabel: string;
  icon: string;
  description: string;
  paperTitle: (dialectLabel: string) => string;
  paperAnswerTitle: (dialectLabel: string) => string;
}

export const LEVEL_META: Record<LevelScope, LevelMeta> = {
  elementary: {
    value: 'elementary',
    label: '國小組',
    shortLabel: '國小',
    icon: '🏫',
    description: '高頻生活客語、基礎入聲韻尾與常見正字，貼近國小學生組初複賽範圍',
    paperTitle: (d) => `全國語文競賽【臺灣客語・${d}・國小組】字音字形 200 題模擬試卷`,
    paperAnswerTitle: (d) => `全國語文競賽【臺灣客語・${d}・國小組】字音字形 200 題【教師標準解答卷】`,
  },
  junior: {
    value: 'junior',
    label: '國中組',
    shortLabel: '國中',
    icon: '🎓',
    description: '進階客語本字、俗諺慣用語、聲調調型與入聲陷阱，對齊國中學生組難度',
    paperTitle: (d) => `全國語文競賽【臺灣客語・${d}・國中組】字音字形 200 題模擬試卷`,
    paperAnswerTitle: (d) => `全國語文競賽【臺灣客語・${d}・國中組】字音字形 200 題【教師標準解答卷】`,
  },
  all: {
    value: 'all',
    label: '跨組挑戰',
    shortLabel: '跨組',
    icon: '🔥',
    description: '同時混抽國小組與國中組全部審訂題庫，適合校隊衝刺加練',
    paperTitle: (d) => `全國語文競賽【臺灣客語・${d}・跨組】字音字形 200 題模擬試卷`,
    paperAnswerTitle: (d) => `全國語文競賽【臺灣客語・${d}・跨組】字音字形 200 題【教師標準解答卷】`,
  },
};

export const LEVEL_OPTIONS: LevelMeta[] = [
  LEVEL_META.elementary,
  LEVEL_META.junior,
  LEVEL_META.all,
];

export function isHakkaDialect(v: string | null | undefined): v is HakkaDialect {
  return v === 'sixian' || v === 'hailu' || v === 'dapu' || v === 'raoping' || v === 'zhaoan';
}

export function isLevelScope(v: string | null | undefined): v is LevelScope {
  return v === 'elementary' || v === 'junior' || v === 'all';
}

export function parseDialectFromSearch(search: string): HakkaDialect | null {
  const v = new URLSearchParams(search).get('dialect')?.trim().toLowerCase();
  return isHakkaDialect(v) ? v : null;
}

export function parseLevelFromSearch(search: string): LevelScope | null {
  const v = new URLSearchParams(search).get('level')?.trim().toLowerCase();
  return isLevelScope(v) ? v : null;
}

export function filterByDialectAndLevel<T extends { dialect: HakkaDialect; level?: GradeLevel }>(
  items: T[],
  dialect: HakkaDialect,
  levelScope: LevelScope,
): T[] {
  return items.filter((item) => {
    if (item.dialect !== dialect) return false;
    if (levelScope === 'all') return true;
    return (item.level ?? 'elementary') === levelScope;
  });
}

export function getLevelMeta(scope: LevelScope): LevelMeta {
  return LEVEL_META[scope];
}

export function buildScopeShareUrl(baseUrl: string, dialect: HakkaDialect, level: LevelScope): string {
  const url = new URL(baseUrl);
  url.searchParams.set('dialect', dialect);
  if (level !== 'elementary') {
    url.searchParams.set('level', level);
  }
  return url.toString();
}

export function siteBaseUrl(): string {
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  return url.toString();
}
