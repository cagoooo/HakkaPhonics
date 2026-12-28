import { describe, expect, it } from 'vitest';
import {
  assembleHakkaSyllable,
  compareHakkaPinyin,
  getFinalsForDialect,
  getInitialsForDialect,
  getToneButtonsForBase,
  isEnteringBase,
  isValidHakkaSyllable,
  numericToCompetitionSyllable,
} from '../hakkaPinyin';

describe('臺灣客語拼音方案引擎（五大腔調：四縣・海陸・大埔・饒平・詔安）', () => {
  it('四縣與海陸：數字調值轉競賽調型符號 100% 正確', () => {
    expect(numericToCompetitionSyllable('sog2', 'sixian')).toBe('sogˋ');
    expect(numericToCompetitionSyllable('sog5', 'hailu')).toBe('sog');
    expect(numericToCompetitionSyllable('am24', 'sixian')).toBe('amˊ');
    expect(numericToCompetitionSyllable('am53', 'hailu')).toBe('amˋ');
    expect(numericToCompetitionSyllable('pog5', 'sixian')).toBe('pog');
    expect(numericToCompetitionSyllable('pog2', 'hailu')).toBe('pogˋ');
    expect(numericToCompetitionSyllable('se55', 'sixian')).toBe('se');
    expect(numericToCompetitionSyllable('se11', 'hailu')).toBe('seˇ');
    expect(numericToCompetitionSyllable('hon33', 'hailu')).toBe('hon+');
  });

  it('大埔、饒平、詔安三腔：數字調值轉競賽調型符號 100% 正確', () => {
    // 大埔：33->+、35->ˊ、113->ˇ、31->ˆ、53->ˋ、21->ˆ、54->ˋ
    expect(numericToCompetitionSyllable('di33', 'dapu')).toBe('di+');
    expect(numericToCompetitionSyllable('loi35', 'dapu')).toBe('loiˊ');
    expect(numericToCompetitionSyllable('loi113', 'dapu')).toBe('loiˇ');
    expect(numericToCompetitionSyllable('giu31', 'dapu')).toBe('giuˆ');
    expect(numericToCompetitionSyllable('bu53', 'dapu')).toBe('buˋ');
    expect(numericToCompetitionSyllable('sad21', 'dapu')).toBe('sadˆ');
    expect(numericToCompetitionSyllable('shid54', 'dapu')).toBe('shidˋ');

    // 饒平：11->ˇ、55->""、53->ˋ、24->ˊ、2->ˋ、5->""
    expect(numericToCompetitionSyllable('bau11', 'raoping')).toBe('bauˇ');
    expect(numericToCompetitionSyllable('ca55', 'raoping')).toBe('ca');
    expect(numericToCompetitionSyllable('bi53', 'raoping')).toBe('biˋ');
    expect(numericToCompetitionSyllable('ki24', 'raoping')).toBe('kiˊ');
    expect(numericToCompetitionSyllable('zog2', 'raoping')).toBe('zogˋ');
    expect(numericToCompetitionSyllable('chid5', 'raoping')).toBe('chid');

    // 詔安：11->ˇ、53->ˋ、31->ˆ、55->""、24->ˊ、43->ˋ
    expect(numericToCompetitionSyllable('bau11', 'zhaoan')).toBe('bauˇ');
    expect(numericToCompetitionSyllable('ca53', 'zhaoan')).toBe('caˋ');
    expect(numericToCompetitionSyllable('bi31', 'zhaoan')).toBe('biˆ');
    expect(numericToCompetitionSyllable('ki55', 'zhaoan')).toBe('ki');
    expect(numericToCompetitionSyllable('bbu24', 'zhaoan')).toBe('bbuˊ');
    expect(numericToCompetitionSyllable('bud24', 'zhaoan')).toBe('budˊ');
    expect(numericToCompetitionSyllable('chid43', 'zhaoan')).toBe('chidˋ');
  });

  it('正確區分 -ng 鼻音尾與 -b/-d/-g 入聲尾，不把 -ng 誤判為入聲', () => {
    expect(isEnteringBase('gung')).toBe(false);
    expect(isEnteringBase('tong')).toBe(false);
    expect(isEnteringBase('mang')).toBe(false);
    expect(isEnteringBase('sog')).toBe(true);
    expect(isEnteringBase('siid')).toBe(true);
    expect(isEnteringBase('hab')).toBe(true);
  });

  it('五大腔調各自聲母、韻母與合法調型完全隔離正確', () => {
    expect(isValidHakkaSyllable('hon+', 'sixian')).toBe(false);
    expect(isValidHakkaSyllable('hon+', 'hailu')).toBe(true);
    expect(isValidHakkaSyllable('di+', 'dapu')).toBe(true);
    expect(isValidHakkaSyllable('sadˆ', 'dapu')).toBe(true);
    expect(isValidHakkaSyllable('sadˆ', 'sixian')).toBe(false);
    expect(isValidHakkaSyllable('bbuˊ', 'zhaoan')).toBe(true);
    expect(isValidHakkaSyllable('budˊ', 'zhaoan')).toBe(true);
    expect(isValidHakkaSyllable('budˊ', 'raoping')).toBe(false);

    expect(getInitialsForDialect('sixian')).not.toContain('zh');
    expect(getInitialsForDialect('hailu')).toContain('zh');
    expect(getInitialsForDialect('dapu')).toContain('rh');
    expect(getInitialsForDialect('raoping')).toContain('sh');
    expect(getInitialsForDialect('zhaoan')).toContain('bb');
    expect(getFinalsForDialect('zhaoan', 'open')).toContain('ee');
    expect(getFinalsForDialect('zhaoan', 'open')).toContain('oo');
    expect(getFinalsForDialect('zhaoan', 'nasal')).toContain('ann');
    expect(getFinalsForDialect('sixian', 'open')).not.toContain('ee');

    expect(getToneButtonsForBase('sixian', 'am')).toHaveLength(4);
    expect(getToneButtonsForBase('hailu', 'am')).toHaveLength(5);
    expect(getToneButtonsForBase('dapu', 'di')).toHaveLength(5);
    expect(getToneButtonsForBase('dapu', 'sad')).toHaveLength(2);
    expect(getToneButtonsForBase('raoping', 'bau')).toHaveLength(4);
    expect(getToneButtonsForBase('zhaoan', 'bau')).toHaveLength(5);
    expect(getToneButtonsForBase('zhaoan', 'bud')).toHaveLength(2);
  });

  it('拼組與正規化比對容錯（大小寫、半形引號、全形加號與 ASCII ^ 轉 ˆ）', () => {
    expect(assembleHakkaSyllable('s', 'iid', '')).toBe('siid');
    expect(assembleHakkaSyllable('bb', 'u', 'ˊ')).toBe('bbuˊ');
    expect(compareHakkaPinyin("AM'", 'amˊ')).toBe(true);
    expect(compareHakkaPinyin('hon＋', 'hon+')).toBe(true);
    expect(compareHakkaPinyin('sog`', 'sogˋ')).toBe(true);
    expect(compareHakkaPinyin('sad^', 'sadˆ')).toBe(true);
  });
});
