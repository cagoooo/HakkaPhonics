import { describe, expect, it } from 'vitest';
import {
  SIXIAN_QUESTIONS,
  HAILU_QUESTIONS,
  DAPU_QUESTIONS,
  RAOPING_QUESTIONS,
  ZHAOAN_QUESTIONS,
} from '../../data/questions';
import { gradeAnswers } from '../grading';
import { calculateCompetitionScore, calculateSpeedQpm, TARGET_SPEED_QPM } from '../scoring';
import { recordCorrectReview, recordWrongAttempt } from '../srs';
import { buildScopeShareUrl, parseDialectFromSearch, parseLevelFromSearch } from '../dialectLevel';
import { isNewerSwVersion, createTakeoverGate } from '../swVersionGate';
import { exportQuestionsToCsv, parseCsvToQuestions } from '../csv';

describe('客語平台核心計分、SRS、網址解析與 CSV 測試', () => {
  it('15 分鐘 200 題配分與速度達標門檻計算正確', () => {
    expect(TARGET_SPEED_QPM).toBe(13.4);
    expect(calculateCompetitionScore(92, 100, 88, 100)).toBe(90);
    expect(calculateSpeedQpm(200, 900)).toBe(13.3);
    expect(calculateSpeedQpm(200, 890)).toBe(13.5);
  });

  it('批改引擎支援客語拼音正規化與盲寫自評記錄', () => {
    const qSound = SIXIAN_QUESTIONS.find((q) => q.type === 'sound')!;
    const qShape = SIXIAN_QUESTIONS.find((q) => q.type === 'shape')!;
    const res = gradeAnswers(
      [qSound, qShape],
      { [qSound.id]: qSound.answer.toUpperCase(), [qShape.id]: '（手寫自評待加強）' },
      new Set([qSound.id]),
    );
    expect(res.soundCorrect).toBe(1);
    expect(res.shapeCorrect).toBe(0);
    expect(res.wrong.map((q) => q.id)).toEqual([qShape.id]);
    expect(res.reviewedCorrectIds).toEqual([qSound.id]);
  });

  it('艾賓浩斯錯字本需連對 3 次才移入已攻克', () => {
    const t0 = new Date('2026-12-29T00:00:00Z');
    let book = recordWrongAttempt([], 'SES001', t0);
    expect(book[0].status).toBe('active');
    book = recordCorrectReview(book, 'SES001', t0);
    expect(book[0].status).toBe('active');
    book = recordCorrectReview(book, 'SES001', t0);
    expect(book[0].status).toBe('active');
    book = recordCorrectReview(book, 'SES001', t0);
    expect(book[0].status).toBe('mastered');
  });

  it('支援解析與建立五大腔調與組別直達網址', () => {
    expect(parseDialectFromSearch('?dialect=hailu&level=junior')).toBe('hailu');
    expect(parseDialectFromSearch('?dialect=dapu')).toBe('dapu');
    expect(parseDialectFromSearch('?dialect=raoping')).toBe('raoping');
    expect(parseDialectFromSearch('?dialect=zhaoan&level=elementary')).toBe('zhaoan');
    expect(parseLevelFromSearch('?dialect=hailu&level=junior')).toBe('junior');
    expect(parseDialectFromSearch('?dialect=unknown')).toBeNull();
    expect(buildScopeShareUrl('https://cagoooo.github.io/HakkaPhonics/', 'zhaoan', 'junior')).toBe(
      'https://cagoooo.github.io/HakkaPhonics/?dialect=zhaoan&level=junior',
    );
  });

  it('SW 版本閘門避免假更新循環與首次安裝誤重整', () => {
    expect(isNewerSwVersion('1.0.0-abc12345-r2', '1.0.0-abc12345-r1')).toBe(false);
    expect(isNewerSwVersion('1.0.1-def67890-r2', '1.0.0-abc12345-r1')).toBe(true);
    const firstVisit = createTakeoverGate(false);
    expect(firstVisit()).toBe(false);
    expect(firstVisit()).toBe(true);
  });

  it('CSV 匯出與再匯入五大腔調完整往返無漏欄', () => {
    const sample = [
      SIXIAN_QUESTIONS[0],
      HAILU_QUESTIONS[100],
      DAPU_QUESTIONS[0],
      RAOPING_QUESTIONS[0],
      ZHAOAN_QUESTIONS[0],
    ];
    const csv = exportQuestionsToCsv(sample);
    const parsed = parseCsvToQuestions(csv, 'sixian');
    expect(parsed.errors).toEqual([]);
    expect(parsed.questions).toHaveLength(5);
    expect(parsed.questions.map((q) => q.dialect)).toEqual([
      'sixian',
      'hailu',
      'dapu',
      'raoping',
      'zhaoan',
    ]);
  });
});
