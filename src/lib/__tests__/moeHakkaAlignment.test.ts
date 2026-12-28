import { describe, expect, it } from 'vitest';
import {
  BUILTIN_QUESTIONS,
  DAPU_QUESTIONS,
  HAILU_QUESTIONS,
  RAOPING_QUESTIONS,
  SHAPE_QUESTIONS,
  SIXIAN_QUESTIONS,
  SOUND_QUESTIONS,
  ZHAOAN_QUESTIONS,
  buildQuizSet,
} from '../../data/questions';
import { TONE_TWIN_PAIRS } from '../../data/toneTwinPairs';
import { SHAPE_TWIN_PAIRS } from '../../data/shapeTwinPairs';
import { MOE_HAKKA_EVIDENCE } from '../../data/moeHakkaEvidence';
import { isValidHakkaSyllable } from '../hakkaPinyin';
import { filterByDialectAndLevel } from '../dialectLevel';

const ALL_DIALECTS = ['sixian', 'hailu', 'dapu', 'raoping', 'zhaoan'] as const;

describe('教育部《臺灣客語辭典》五大腔調題庫查驗把關', () => {
  it('四縣、海陸、大埔、饒平、詔安各 400 題（共 2,000 題）與 200 組雙胞胎規模完整', () => {
    expect(SIXIAN_QUESTIONS).toHaveLength(400);
    expect(HAILU_QUESTIONS).toHaveLength(400);
    expect(DAPU_QUESTIONS).toHaveLength(400);
    expect(RAOPING_QUESTIONS).toHaveLength(400);
    expect(ZHAOAN_QUESTIONS).toHaveLength(400);
    expect(BUILTIN_QUESTIONS).toHaveLength(2000);
    expect(SOUND_QUESTIONS).toHaveLength(1000);
    expect(SHAPE_QUESTIONS).toHaveLength(1000);
    expect(TONE_TWIN_PAIRS).toHaveLength(100);
    expect(SHAPE_TWIN_PAIRS).toHaveLength(100);
    expect(new Set(BUILTIN_QUESTIONS.map((q) => q.id)).size).toBe(2000);

    for (const dialect of ALL_DIALECTS) {
      expect(TONE_TWIN_PAIRS.filter((p) => p.dialect === dialect)).toHaveLength(20);
      expect(SHAPE_TWIN_PAIRS.filter((p) => p.dialect === dialect)).toHaveLength(20);
      for (const level of ['elementary', 'junior'] as const) {
        const sub = filterByDialectAndLevel(BUILTIN_QUESTIONS, dialect, level);
        expect(sub).toHaveLength(200);
        expect(sub.filter((q) => q.type === 'sound')).toHaveLength(100);
        expect(sub.filter((q) => q.type === 'shape')).toHaveLength(100);
      }
    }
  });

  it('每一題與每組雙胞胎（共 2,400 筆）皆有教育部《臺灣客語辭典》查證依據且欄位完全吻合', () => {
    const items: Array<[string, string, string, string]> = [
      ...BUILTIN_QUESTIONS.map((q): [string, string, string, string] => [
        q.id,
        q.word,
        q.type === 'sound' ? q.answer : q.targetChar,
        q.dialect,
      ]),
      ...TONE_TWIN_PAIRS.flatMap((p): Array<[string, string, string, string]> => [
        [`${p.id}a`, p.a.phrase, p.a.answer, p.dialect],
        [`${p.id}b`, p.b.phrase, p.b.answer, p.dialect],
      ]),
      ...SHAPE_TWIN_PAIRS.flatMap((p): Array<[string, string, string, string]> => [
        [`${p.id}a`, p.a.word, p.a.zhuyin, p.dialect],
        [`${p.id}b`, p.b.word, p.b.zhuyin, p.dialect],
      ]),
    ];

    const bad: string[] = [];
    for (const [id, word, reading, dialect] of items) {
      const ev = MOE_HAKKA_EVIDENCE[id];
      if (!ev) bad.push(`${id}: 缺少官典查證紀錄`);
      else if (ev[0] !== word) bad.push(`${id}: 詞目 ${word} != ${ev[0]}`);
      else if (ev[1] !== reading) bad.push(`${id}: 音讀 ${reading} != ${ev[1]}`);
      else if (ev[3] !== dialect) bad.push(`${id}: 腔調 ${dialect} != ${ev[3]}`);
    }
    expect(bad).toEqual([]);
    expect(Object.keys(MOE_HAKKA_EVIDENCE)).toHaveLength(2400);
  });

  it('所有字音題正解與干擾選項皆通過該腔調《臺灣客語拼音方案》合法性檢驗', () => {
    const bad: string[] = [];
    for (const q of SOUND_QUESTIONS) {
      if (!isValidHakkaSyllable(q.answer, q.dialect)) {
        bad.push(`${q.id} answer=${q.answer}`);
      }
      if (q.choices.length !== 4 || new Set(q.choices).size !== 4 || !q.choices.includes(q.answer)) {
        bad.push(`${q.id} choices invalid: ${q.choices.join(',')}`);
      }
      for (const ch of q.choices) {
        if (!isValidHakkaSyllable(ch, q.dialect)) {
          bad.push(`${q.id} bad choice=${ch} (${q.dialect})`);
        }
      }
    }
    for (const p of TONE_TWIN_PAIRS) {
      for (const ch of p.choices) {
        if (!isValidHakkaSyllable(ch, p.dialect)) {
          bad.push(`${p.id} bad twin choice=${ch} (${p.dialect})`);
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it('所有字形題只有單一空格、不洩漏正解、無罕用字或缺字方框', () => {
    const bad: string[] = [];
    for (const q of SHAPE_QUESTIONS) {
      const blanks = q.phrase.match(/（\s*）/g) ?? [];
      if (blanks.length !== 1) bad.push(`${q.id} blanks=${blanks.length}`);
      if (q.phrase.includes(q.answer)) bad.push(`${q.id} giveaway=${q.phrase}`);
      if (q.choices.length !== 4 || new Set(q.choices).size !== 4 || !q.choices.includes(q.answer)) {
        bad.push(`${q.id} choices invalid`);
      }
      if (!q.strokeTip?.trim()) bad.push(`${q.id} missing strokeTip`);
    }
    for (const q of BUILTIN_QUESTIONS) {
      if (/□|[\u{10000}-\u{10FFFF}]/u.test(`${q.phrase}${q.definition}${q.explanation}`)) {
        bad.push(`${q.id} contains rare char or □`);
      }
    }
    expect(bad).toEqual([]);
  });

  it('五大腔調各組別皆可獨立組出不重複的 200 題全國賽正式模擬卷（前半字音、後半字形）', () => {
    for (const dialect of ALL_DIALECTS) {
      for (const level of ['elementary', 'junior'] as const) {
        const mock200 = buildQuizSet(BUILTIN_QUESTIONS, {
          dialect,
          level,
          type: 'mixed',
          category: 'all',
          difficulty: 0,
          count: 200,
        });
        expect(mock200).toHaveLength(200);
        expect(new Set(mock200.map((q) => q.id)).size).toBe(200);
        expect(mock200.slice(0, 100).every((q) => q.type === 'sound')).toBe(true);
        expect(mock200.slice(100, 200).every((q) => q.type === 'shape')).toBe(true);
      }
    }
  });
});
