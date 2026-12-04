import Module1Scene from './Module1Scene';
import Module2Scene from './Module2Scene';
import Module3Scene from './Module3Scene';
import Module4Scene from './Module4Scene';
import Module5Scene from './Module5Scene';
import type { StageExperimentState } from '../experiments/types';

export interface StageSceneDirectorProps {
  moduleId: string;
  stepId: string;
  beatIndex: number;
  onSelectBeat: (idx: number) => void;
  quizSelectedId?: string | null;
  experiment?: StageExperimentState;
  onExperimentAction?: (action: string, payload?: number) => void;
}

/** 统一舞台场景导演：按 moduleId 调度对应模块的 2.5D 等轴测 / 2D CAD SVG 动画场景 */
export default function StageSceneDirector(props: StageSceneDirectorProps) {
  switch (props.moduleId) {
    case 'module-1':
      return <Module1Scene {...props} />;
    case 'module-2':
      return <Module2Scene {...props} />;
    case 'module-3':
      return <Module3Scene {...props} />;
    case 'module-4':
      return <Module4Scene {...props} />;
    case 'module-5':
      return <Module5Scene {...props} />;
    default:
      return null;
  }
}
