import type { StepVisualSpec } from './types';
import { module1Visuals } from './module1Visuals';
import { module2Visuals } from './module2Visuals';
import { module3Visuals } from './module3Visuals';
import { module4Visuals } from './module4Visuals';
import { module5Visuals } from './module5Visuals';

/** 全站 38 个步骤的视觉编排、分镜子步、规约/代码聚光灯与双语助读注册表 */
export const stepVisualRegistry: Record<string, StepVisualSpec> = {
  ...module1Visuals,
  ...module2Visuals,
  ...module3Visuals,
  ...module4Visuals,
  ...module5Visuals,
};
