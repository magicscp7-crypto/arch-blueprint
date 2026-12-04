import type { BadgeId } from '../data/gamification';

export interface RewardEvent {
  id: number;
  xp: number;
  label?: string;
  celebrate?: boolean;
  newBadges?: BadgeId[];
  leveledUpTo?: {
    level: number;
    titleEn: string;
    titleZh: string;
  };
}

type Listener = (event: RewardEvent) => void;

const listeners = new Set<Listener>();
let seq = 1;

export function emitReward(payload: Omit<RewardEvent, 'id'>) {
  const event: RewardEvent = { id: seq++, ...payload };
  listeners.forEach((fn) => fn(event));
}

export function subscribeRewards(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
