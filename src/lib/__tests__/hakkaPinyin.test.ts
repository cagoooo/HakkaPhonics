import { describe, expect, it } from 'vitest';
import {
  assembleHakkaSyllable,
  compareHakkaPinyin,
  getInitialsForDialect,
  getToneButtonsForBase,
  isEnteringBase,
  isValidHakkaSyllable,
  numericToCompetitionSyllable,
} from '../hakkaPinyin';

describe('臺灣客語拼音方案引擎（四縣 6 調 & 海陸 7 調）', () => {
  it('對齊 114 年全國語文競賽實例：數字調值轉競賽調型符號 100% 正確', () => {
    // 嗍汗：四縣 sog2 -> sogˋ；海陸 sog5 -> sog
    expect(numericToCompetitionSyllable('sog2', 'sixian')).toBe('sogˋ');
    expect(numericToCompetitionSyllable('sog5', 'hailu')).toBe('sog');

    // 醃瓜仔：四縣 am24 -> amˊ；海陸 am53 -> amˋ
    expect(numericToCompetitionSyllable('am24', 'sixian')).toBe('amˊ');
    expect(numericToCompetitionSyllable('am53', 'hailu')).toBe('amˋ');

    // 冰雹：四縣 pog5 -> pog；海陸 pog2 -> pogˋ
    expect(numericToCompetitionSyllable('pog5', 'sixian')).toBe('pog');
    expect(numericToCompetitionSyllable('pog2', 'hailu')).toBe('pogˋ');

    // 細妹仔：四縣 se55 -> se；海陸 se11 -> seˇ
    expect(numericToCompetitionSyllable('se55', 'sixian')).toBe('se');
    expect(numericToCompetitionSyllable('se11', 'hailu')).toBe('seˇ');

    // 海陸陽去 33 -> +
    expect(numericToCompetitionSyllable('hon33', 'hailu')).toBe('hon+');
  });

  it('正確區分 -ng 鼻音尾與 -b/-d/-g 入聲尾，不把 -ng 誤判為入聲', () => {
    expect(isEnteringBase('gung')).toBe(false);
    expect(isEnteringBase('tong')).toBe(false);
    expect(isEnteringBase('mang')).toBe(false);
    expect(isEnteringBase('sog')).toBe(true);
    expect(isEnteringBase('siid')).toBe(true);
    expect(isEnteringBase('hab')).toBe(true);
  });

  it('四縣腔不允許 + 調號，海陸腔允許 + 調號且聲母含 zh/ch/sh/rh', () => {
    expect(isValidHakkaSyllable('hon+', 'sixian')).toBe(false);
    expect(isValidHakkaSyllable('hon+', 'hailu')).toBe(true);
    expect(isValidHakkaSyllable('sogˊ', 'sixian')).toBe(false);
    expect(isValidHakkaSyllable('sogˋ', 'sixian')).toBe(true);

    expect(getInitialsForDialect('sixian')).not.toContain('zh');
    expect(getInitialsForDialect('hailu')).toContain('zh');
    expect(getInitialsForDialect('hailu')).toContain('rh');

    expect(getToneButtonsForBase('sixian', 'am')).toHaveLength(4);
    expect(getToneButtonsForBase('sixian', 'sog')).toHaveLength(2);
    expect(getToneButtonsForBase('hailu', 'am')).toHaveLength(5);
    expect(getToneButtonsForBase('hailu', 'sog')).toHaveLength(2);
  });

  it('拼組與正規化比對容錯（大小寫、半形引號與全形加號）', () => {
    expect(assembleHakkaSyllable('s', 'iid', '')).toBe('siid');
    expect(compareHakkaPinyin("AM'", 'amˊ')).toBe(true);
    expect(compareHakkaPinyin('hon＋', 'hon+')).toBe(true);
    expect(compareHakkaPinyin('sog`', 'sogˋ')).toBe(true);
  });
});
