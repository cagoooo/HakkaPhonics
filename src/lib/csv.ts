import type { GradeLevel, HakkaDialect, Question, QuestionCategory, QuestionType } from '../types';
import { isHakkaDialect } from './dialectLevel';

function escapeCsvCell(v: string | number | undefined): string {
  const s = String(v ?? '');
  if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function exportQuestionsToCsv(questions: Question[]): string {
  const header = [
    'id', 'dialect', 'level', 'type', 'category', 'difficulty',
    'phrase', 'targetChar', 'answer', 'choice2', 'choice3', 'choice4',
    'definition', 'explanation', 'strokeTip', 'word', 'wordPinyin',
  ];
  const rows = questions.map((q) => {
    const wrong = q.choices.filter((c) => c !== q.answer);
    return [
      q.id,
      q.dialect,
      q.level,
      q.type,
      q.category,
      q.difficulty,
      q.phrase,
      q.targetChar,
      q.answer,
      wrong[0] || '',
      wrong[1] || '',
      wrong[2] || '',
      q.definition,
      q.explanation,
      q.strokeTip || '',
      q.word,
      q.wordPinyin,
    ]
      .map(escapeCsvCell)
      .join(',');
  });
  return `\uFEFF${header.join(',')}\n${rows.join('\n')}`;
}

function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      out.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

export function parseCsvToQuestions(
  csvText: string,
  defaultDialect: HakkaDialect,
): { questions: Question[]; errors: string[] } {
  const lines = csvText
    .replace(/^\uFEFF/, '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) {
    return { questions: [], errors: ['CSV 內容至少需包含標題列與 1 筆題目'] };
  }
  const headers = parseCsvLine(lines[0]).map((h) => h.trim());
  const idx = (name: string) => headers.indexOf(name);
  const questions: Question[] = [];
  const errors: string[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    const get = (name: string) => (idx(name) >= 0 ? (cols[idx(name)] || '').trim() : '');
    const phrase = get('phrase');
    const targetChar = get('targetChar');
    const answer = get('answer');
    const c2 = get('choice2');
    const c3 = get('choice3');
    const c4 = get('choice4');
    if (!phrase || !targetChar || !answer || !c2 || !c3 || !c4) {
      errors.push(`第 ${i + 1} 列缺少必要欄位（phrase / targetChar / answer / choice2~4）`);
      continue;
    }
    const rawDialect = get('dialect').toLowerCase();
    const dialect: HakkaDialect = isHakkaDialect(rawDialect) ? rawDialect : defaultDialect;
    const level: GradeLevel = get('level') === 'junior' ? 'junior' : 'elementary';
    const type: QuestionType = get('type') === 'shape' ? 'shape' : 'sound';
    const category = (get('category') || '校本自訂') as QuestionCategory;
    const diffNum = Number(get('difficulty'));
    const difficulty = (diffNum === 1 || diffNum === 2 || diffNum === 3 ? diffNum : 2) as 1 | 2 | 3;
    const word = get('word') || (type === 'shape' ? phrase.replace(/（\s*）/, answer) : phrase);
    questions.push({
      id: get('id') || `HKC${Date.now().toString(36).toUpperCase()}${i}`,
      dialect,
      level,
      type,
      category,
      difficulty,
      phrase,
      targetChar,
      answer,
      choices: [answer, c2, c3, c4],
      definition: get('definition') || '校本補充客語詞彙',
      explanation: get('explanation') || '校本自訂補充題',
      strokeTip: get('strokeTip') || undefined,
      word,
      wordPinyin: get('wordPinyin') || (type === 'sound' ? answer : targetChar),
      source: '本機自訂題庫',
    });
  }
  return { questions, errors };
}
