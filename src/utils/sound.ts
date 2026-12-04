/**
 * 零依赖 Web Audio 轻量合成音效引擎：
 * 为互动学习提供清脆克制的工程蓝图听觉反馈（支持全局静音开关）。
 */

let audioCtx: AudioContext | null = null;
let enabled = true;

export function setSoundEnabled(value: boolean) {
  enabled = value;
}

export function isSoundEnabled(): boolean {
  return enabled;
}

function getContext(): AudioContext | null {
  if (!enabled || typeof window === 'undefined') return null;
  try {
    if (!audioCtx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      audioCtx = new Ctor();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.08,
  delay = 0,
) {
  const ctx = getContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    /* ignore audio errors */
  }
}

/** 轻快点击/开关反馈 */
export function playPop() {
  playTone(540, 0.07, 'triangle', 0.055);
}

/** 答对 / 任务达成：明亮上升双音和弦 */
export function playSuccess() {
  playTone(523.25, 0.14, 'triangle', 0.075, 0);
  playTone(659.25, 0.16, 'triangle', 0.08, 0.075);
  playTone(783.99, 0.24, 'sine', 0.085, 0.15);
}

/** 答错 / 架构违规：温和低沉双音提示 */
export function playError() {
  playTone(230, 0.12, 'sawtooth', 0.045, 0);
  playTone(185, 0.18, 'triangle', 0.055, 0.08);
}

/** 升级 / 解锁勋章：清脆蓝图琶音 */
export function playLevelUp() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, 0.22, 'triangle', 0.075, idx * 0.07);
  });
}
