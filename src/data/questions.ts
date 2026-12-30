import type { HakkaDialect, LevelScope, Question, QuestionCategory, QuestionType } from '../types';
import { filterByDialectAndLevel } from '../lib/dialectLevel';
import { pickWeighted } from '../lib/srs';
import { SIXIAN_QUESTIONS } from './sixianQuestions';
import { HAILU_QUESTIONS } from './hailuQuestions';
import { DAPU_QUESTIONS } from './dapuQuestions';
import { RAOPING_QUESTIONS } from './raopingQuestions';
import { ZHAOAN_QUESTIONS } from './zhaoanQuestions';

export {
  SIXIAN_QUESTIONS,
  HAILU_QUESTIONS,
  DAPU_QUESTIONS,
  RAOPING_QUESTIONS,
  ZHAOAN_QUESTIONS,
};

export const BUILTIN_QUESTIONS: Question[] = [
  ...SIXIAN_QUESTIONS,
  ...HAILU_QUESTIONS,
  ...DAPU_QUESTIONS,
  ...RAOPING_QUESTIONS,
  ...ZHAOAN_QUESTIONS,
];
export const SOUND_QUESTIONS: Question[] = BUILTIN_QUESTIONS.filter((q) => q.type === 'sound');
export const SHAPE_QUESTIONS: Question[] = BUILTIN_QUESTIONS.filter((q) => q.type === 'shape');

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function withShuffledChoices<T extends { choices: string[] }>(item: T): T {
  return { ...item, choices: shuffleArray(item.choices) };
}

export interface QuizFilterOptions {
  dialect?: HakkaDialect;
  level?: LevelScope;
  type: QuestionType | 'mixed';
  category: QuestionCategory | 'all';
  difficulty: 0 | 1 | 2 | 3;
  count: number;
  focus?: Map<string, number>;
}

export function buildQuizSet(pool: Question[], opts: QuizFilterOptions): Question[] {
  let base = pool;
  if (opts.dialect) {
    base = filterByDialectAndLevel(base, opts.dialect, opts.level ?? 'all');
  }

  const matchFilter = (q: Question) => {
    if (opts.category !== 'all' && q.category !== opts.category) return false;
    if (opts.difficulty !== 0 && q.difficulty !== opts.difficulty) return false;
    return true;
  };

  if (opts.type === 'mixed') {
    const sounds = base.filter((q) => q.type === 'sound' && matchFilter(q));
    const shapes = base.filter((q) => q.type === 'shape' && matchFilter(q));
    const halfSound = Math.ceil(opts.count / 2);
    const halfShape = opts.count - halfSound;

    const pickedSounds = pickWeighted(sounds, halfSound, opts.focus);
    const pickedShapes = pickWeighted(shapes, halfShape, opts.focus);
    let result = [...pickedSounds, ...pickedShapes];

    // 若單邊題數不足，用另一邊補齊
    if (result.length < opts.count) {
      const pickedIds = new Set(result.map((q) => q.id));
      const leftover = base.filter((q) => matchFilter(q) && !pickedIds.has(q.id));
      result = [...result, ...pickWeighted(leftover, opts.count - result.length, opts.focus)];
    }

    // 200 題模擬考固定前半字音、後半字形（比照全國賽正式試卷編排）
    if (opts.count === 200) {
      return [
        ...result.filter((q) => q.type === 'sound'),
        ...result.filter((q) => q.type === 'shape'),
      ];
    }
    return shuffleArray(result);
  }

  const filtered = base.filter((q) => q.type === opts.type && matchFilter(q));
  return pickWeighted(filtered, opts.count, opts.focus);
}

export function getMoeHakkaDictHomeUrl(): string {
  return 'https://hakkadict.moe.edu.tw/';
}

export function getMoeDictLookupUrl(word: string): string {
  return `https://www.moedict.tw/:${encodeURIComponent(word)}`;
}

export function getMoeStrokeUrl(char: string): string {
  return `https://stroke-order.learningweb.moe.edu.tw/dictView.jsp?ID=${char.codePointAt(0) ?? ''}`;
}
