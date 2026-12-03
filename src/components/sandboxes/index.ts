import type { ComponentType } from 'react';
import type { SandboxId } from '../../data/schema';
import LayeredDependencyLab from './LayeredDependencyLab';
import ArchStyleSimulator from './ArchStyleSimulator';
import DesignMetricsLab from './DesignMetricsLab';
import QualityTradeoffMatrix from './QualityTradeoffMatrix';
import UmlSequenceAnimator from './UmlSequenceAnimator';

/**
 * 5 大交互沙盒注册表：sandboxId -> React 组件。
 * LayeredDependencyLab / ArchStyleSimulator / DesignMetricsLab /
 * QualityTradeoffMatrix / UmlSequenceAnimator 依次实现后在此挂载。
 */
export const sandboxRegistry: Partial<Record<SandboxId, ComponentType>> = {
  'layered-dependency': LayeredDependencyLab,
  'arch-style-simulator': ArchStyleSimulator,
  'design-metrics-lab': DesignMetricsLab,
  'quality-tradeoff-matrix': QualityTradeoffMatrix,
  'uml-sequence-animator': UmlSequenceAnimator,
};
