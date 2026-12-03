import type { StageMode } from '../../components/stage/BlueprintStage';
import type { BlueprintTone } from '../../components/stage/IsoPrimitives';

export interface SpecRow {
  label: string;
  value: string;
  zh?: string;
  highlight?: boolean;
}

export interface CodeBlockSpec {
  filename: string;
  language: string;
  lines: string[];
  /** 1-based line numbers spotlighted with cyanotype focus bar */
  focusLines: number[];
}

export interface TelemetryRow {
  metric: string;
  value: string;
  zh?: string;
  tone?: BlueprintTone;
  active?: boolean;
}

export interface SubBeatSpec {
  id: string;
  label: string;
  labelZh: string;
  badge: string;
  summaryEn: string;
  summaryZh: string;
  calloutLabel: string;
  calloutEn: string;
  calloutZh: string;
  inspectorTitle: string;
  specRows?: SpecRow[];
  codeBlock?: CodeBlockSpec;
  telemetryTitle: string;
  telemetry: TelemetryRow[];
}

export interface StepVisualSpec {
  stepId: string;
  stageMode: StageMode;
  stageTag: string;
  interactiveHint: string;
  subBeats: SubBeatSpec[];
}
