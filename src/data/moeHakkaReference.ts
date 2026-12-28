import type { Question } from '../types';
import { DIALECT_META } from '../lib/hakkaPinyin';
import { MOE_HAKKA_EVIDENCE } from './moeHakkaEvidence';
import { getMoeDictLookupUrl, getMoeHakkaDictHomeUrl } from './questions';

export function getQuestionDictUrl(q: Question): string {
  const ev = MOE_HAKKA_EVIDENCE[q.id];
  if (!ev) return getMoeHakkaDictHomeUrl();
  return getMoeDictLookupUrl(ev[0]);
}

export function getMoeEvidenceText(q: Question): string | null {
  const ev = MOE_HAKKA_EVIDENCE[q.id];
  if (!ev) return null;
  const [word, , serial, dialect] = ev;
  return `教育部《臺灣客語辭典》${DIALECT_META[dialect].label}「${word}」（#${serial}）`;
}
