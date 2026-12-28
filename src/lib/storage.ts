import type { HakkaDialect, LevelScope, PracticeRecord, Question, WrongWordEntry } from '../types';
import { isHakkaDialect, isLevelScope } from './dialectLevel';

const KEYS = {
  records: 'hakka_phonics_records_v1',
  wrongBook: 'hakka_phonics_wrong_book_v1',
  customQuestions: 'hakka_phonics_custom_questions_v1',
  soundOn: 'hakka_phonics_sound_on_v1',
  dialect: 'hakka_phonics_dialect_v1',
  levelScope: 'hakka_phonics_level_scope_v1',
  printHeaderOrg: 'hakka_phonics_print_header_org_v1',
  studentLabel: 'hakka_phonics_student_label_v1',
} as const;

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues silently
  }
}

export function loadRecords(): PracticeRecord[] {
  return safeRead<PracticeRecord[]>(KEYS.records, []);
}

export function saveRecords(records: PracticeRecord[]): void {
  safeWrite(KEYS.records, records.slice(-200));
}

export function loadWrongBook(): WrongWordEntry[] {
  return safeRead<WrongWordEntry[]>(KEYS.wrongBook, []);
}

export function saveWrongBook(book: WrongWordEntry[]): void {
  safeWrite(KEYS.wrongBook, book);
}

export function loadCustomQuestions(): Question[] {
  return safeRead<Question[]>(KEYS.customQuestions, []);
}

export function saveCustomQuestions(questions: Question[]): void {
  safeWrite(KEYS.customQuestions, questions);
}

export function loadSoundEnabled(): boolean {
  return safeRead<boolean>(KEYS.soundOn, true);
}

export function saveSoundEnabled(on: boolean): void {
  safeWrite(KEYS.soundOn, on);
}

export function loadDialect(): HakkaDialect {
  const raw = safeRead<string>(KEYS.dialect, 'sixian');
  return isHakkaDialect(raw) ? raw : 'sixian';
}

export function saveDialect(dialect: HakkaDialect): void {
  safeWrite(KEYS.dialect, dialect);
}

export function loadLevelScope(): LevelScope {
  const raw = safeRead<string>(KEYS.levelScope, 'elementary');
  return isLevelScope(raw) ? raw : 'elementary';
}

export function saveLevelScope(scope: LevelScope): void {
  safeWrite(KEYS.levelScope, scope);
}

export function loadPrintHeaderOrg(): string {
  try {
    return localStorage.getItem(KEYS.printHeaderOrg) || '';
  } catch {
    return '';
  }
}

export function savePrintHeaderOrg(org: string): void {
  try {
    if (org.trim()) localStorage.setItem(KEYS.printHeaderOrg, org.trim());
    else localStorage.removeItem(KEYS.printHeaderOrg);
  } catch {
    // ignore
  }
}

export function loadStudentLabel(): string {
  try {
    return localStorage.getItem(KEYS.studentLabel) || '';
  } catch {
    return '';
  }
}

export function saveStudentLabel(label: string): void {
  try {
    if (label.trim()) localStorage.setItem(KEYS.studentLabel, label.trim());
    else localStorage.removeItem(KEYS.studentLabel);
  } catch {
    // ignore
  }
}
