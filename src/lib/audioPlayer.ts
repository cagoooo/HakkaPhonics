/** 教育部《臺灣客語辭典》官方原始音檔直連播放器（CC BY-ND 3.0 TW，不轉檔不改作） */
const MOE_AUDIO_BASE = 'https://hakkadict.moe.edu.tw/static/audio/';

let currentAudio: HTMLAudioElement | null = null;

export function getMoeHakkaAudioUrl(audioId?: string): string | null {
  if (!audioId || !audioId.trim()) return null;
  const clean = audioId.trim().replace(/\.mp3$/i, '');
  if (!/^hk[0-9a-z_-]+$/i.test(clean)) return null;
  return `${MOE_AUDIO_BASE}${encodeURIComponent(clean)}.mp3`;
}

export function stopHakkaAudio(): void {
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {
      // ignore
    }
    currentAudio = null;
  }
}

export async function playMoeHakkaAudio(audioId?: string): Promise<boolean> {
  const url = getMoeHakkaAudioUrl(audioId);
  if (!url) return false;
  stopHakkaAudio();
  try {
    const audio = new Audio(url);
    currentAudio = audio;
    await audio.play();
    return true;
  } catch {
    return false;
  }
}
