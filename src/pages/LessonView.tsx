import { useCallback, useEffect, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { FlaskConical } from 'lucide-react';
import { modules } from '../data/courses';
import { stepVisualRegistry } from '../data/visuals';
import type { LessonStep } from '../data/schema';
import { useProgress } from '../hooks/useProgress';
import { useLanguage } from '../hooks/useLanguage';
import { getAccent } from '../utils/accent';
import { getModuleTitle, getStepTitle, MODULE_ZH, STEP_TITLE_ZH } from '../data/i18n';
import { sandboxRegistry } from '../components/sandboxes';
import AppShell from '../components/layout/AppShell';
import BlueprintStage from '../components/stage/BlueprintStage';
import { ModuleMiniBadge } from '../components/stage/CadPrimitives';
import StageSceneDirector from '../components/stage/scenes';
import StepBeatCard from '../components/lesson/StepBeatCard';
import AdaptiveInspectorCard from '../components/lesson/AdaptiveInspectorCard';
import TelemetryCard from '../components/lesson/TelemetryCard';
import HorizontalStepper from '../components/lesson/HorizontalStepper';
import QuizCard from '../components/lesson/QuizCard';
import StageExperimentBar from '../components/stage/experiments/StageExperimentBar';
import {
  EXPERIMENT_STEPS,
  FOUR_PLUS_ONE_TICKETS,
  INITIAL_EXPERIMENT_STATE,
  UML_DYNAMIC_CHALLENGES,
  type StageExperimentState,
} from '../components/stage/experiments/types';
import { playError, playPop, playSuccess } from '../utils/sound';

/**
 * ArchBlueprint 双栏学习工作台：
 * - 左侧（~60%）：模块头 + 持久化 2.5D/2D 青金石蓝图舞台（或嵌入式沙盒）+ 底部水平步进条
 * - 右侧（~40%）：三向同步卡组（微课分镜卡 / 自适应规约与代码聚光灯 / 实时遥测卡）
 * - 支持 Sub-beat 顺滑推进、点击舞台热区联动、ArrowLeft/ArrowRight 翻页与自动续学记忆
 */
export default function LessonView() {
  const { moduleId, stepIndex } = useParams();
  const navigate = useNavigate();
  const { progress, markStepComplete, setLastVisited, completeMission } = useProgress();
  const { lang } = useLanguage();

  const sortedModules = [...modules].sort((a, b) => a.order - b.order);
  const moduleIndex = sortedModules.findIndex((m) => m.id === moduleId);
  const module = sortedModules[moduleIndex];

  const rawIndex = Number.parseInt(stepIndex ?? '0', 10);
  const validIndex = Number.isInteger(rawIndex) && rawIndex > 0 ? rawIndex : 0;
  const stepPos = module ? Math.min(validIndex, module.steps.length - 1) : 0;
  const step: LessonStep | undefined = module?.steps[stepPos];

  const [beatIndex, setBeatIndex] = useState(0);
  const [quizSelectedId, setQuizSelectedId] = useState<string | null>(null);
  const [expState, setExpState] = useState<StageExperimentState>(INITIAL_EXPERIMENT_STATE);

  // 切换主步骤时重置分镜子步、测验高亮与微实验状态
  useEffect(() => {
    setBeatIndex(0);
    setQuizSelectedId(null);
    setExpState(INITIAL_EXPERIMENT_STATE);
    window.scrollTo({ top: 0 });
  }, [moduleId, stepPos]);

  // 记录当前访问位置（供首页 #/ 自动续学）与步骤完成状态
  useEffect(() => {
    if (!module || !step) return;
    setLastVisited(module.id, stepPos);
    if (step.type !== 'quiz') {
      markStepComplete(module.id, step.id);
    }
  }, [module, step, stepPos, markStepComplete, setLastVisited]);

  const visualSpec = step ? stepVisualRegistry[step.id] : undefined;
  const subBeats = visualSpec?.subBeats ?? [];
  const safeBeatIndex = Math.min(beatIndex, Math.max(0, subBeats.length - 1));
  const activeBeat = subBeats[safeBeatIndex];

  const goToStep = useCallback(
    (pos: number) => {
      if (!module) return;
      navigate(`/module/${module.id}/step/${pos}`);
    },
    [module, navigate],
  );

  const handleNext = useCallback(() => {
    if (!module) return;
    // 若当前步骤还有后续分镜子步，先顺滑推进到下一个子步
    if (safeBeatIndex < subBeats.length - 1) {
      setBeatIndex((b) => b + 1);
      return;
    }
    if (stepPos < module.steps.length - 1) {
      goToStep(stepPos + 1);
      return;
    }
    const nextModule = sortedModules[moduleIndex + 1];
    if (nextModule) {
      navigate(`/module/${nextModule.id}/step/0`);
    } else {
      navigate('/progress');
    }
  }, [module, moduleIndex, safeBeatIndex, sortedModules, stepPos, subBeats.length, goToStep, navigate]);

  const handlePrev = useCallback(() => {
    if (!module) return;
    if (safeBeatIndex > 0) {
      setBeatIndex((b) => b - 1);
      return;
    }
    if (stepPos > 0) {
      goToStep(stepPos - 1);
    } else if (moduleIndex > 0) {
      const prevModule = sortedModules[moduleIndex - 1];
      navigate(`/module/${prevModule.id}/step/${prevModule.steps.length - 1}`);
    }
  }, [module, moduleIndex, safeBeatIndex, sortedModules, stepPos, goToStep, navigate]);

  // 键盘左右方向键翻页（表单控件聚焦时不劫持）
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev]);

  if (!module || !step || !visualSpec || !activeBeat) {
    return <Navigate to="/module/module-1/step/0" replace />;
  }

  const accent = getAccent(module.accentColor);
  const completedIds = progress.completedSteps[module.id] ?? [];
  const canGoBack = safeBeatIndex > 0 || stepPos > 0 || moduleIndex > 0;

  // 预告式主按钮文案（复刻 Algo Lab "Next: <下一拍标题>"）
  let nextCtaLabel = lang === 'zh' ? '完成课程 · 查看总览' : 'Finish · View Progress';
  if (safeBeatIndex < subBeats.length - 1) {
    const nextBeat = subBeats[safeBeatIndex + 1];
    nextCtaLabel =
      lang === 'zh'
        ? `下一拍：${nextBeat.labelZh}`
        : lang === 'bi'
          ? `Next: ${nextBeat.label} · ${nextBeat.labelZh}`
          : `Next: ${nextBeat.label}`;
  } else if (stepPos < module.steps.length - 1) {
    const nextStep = module.steps[stepPos + 1];
    nextCtaLabel =
      lang === 'zh'
        ? `下一步：${getStepTitle(nextStep.id, nextStep.title, 'zh')}`
        : `Next: ${nextStep.title}`;
  } else if (sortedModules[moduleIndex + 1]) {
    const nextMod = sortedModules[moduleIndex + 1];
    nextCtaLabel =
      lang === 'zh'
        ? `下一模块：0${nextMod.order} ${MODULE_ZH[nextMod.id]?.title ?? nextMod.title}`
        : `Next module: ${nextMod.title}`;
  }

  const displayWeeks = lang === 'zh' ? (MODULE_ZH[module.id]?.weeks ?? module.weeks) : module.weeks;
  const displayStepTitle = getStepTitle(step.id, step.title, lang);
  const stepTitleBiSub = lang === 'bi' ? STEP_TITLE_ZH[step.id] : undefined;
  const displayModuleTitle = getModuleTitle(module.id, module.title, lang);

  const SandboxComponent =
    step.type === 'sandbox' && step.sandboxId ? sandboxRegistry[step.sandboxId] : undefined;

  const handleQuizAnswered = (correct: boolean, optionId?: string) => {
    if (optionId) setQuizSelectedId(optionId);
    if (correct) markStepComplete(module.id, step.id);
  };

  const handleExperimentAction = useCallback(
    (action: string, payload?: number) => {
      if (action === 'blast-node' && payload !== undefined) {
        const modeKey: 'tangled' | 'modular' = safeBeatIndex === 1 ? 'modular' : 'tangled';
        if (modeKey === 'tangled') {
          playError();
        } else {
          playPop();
        }
        setExpState((prev) => {
          const tested = prev.blastTestedModes.includes(modeKey)
            ? prev.blastTestedModes
            : [...prev.blastTestedModes, modeKey];
          if (tested.includes('tangled') && tested.includes('modular')) {
            queueMicrotask(() => {
              completeMission(
                'exp:m1-why-important',
                'complete',
                30,
                lang === 'zh' ? '完成变更爆炸对比实验' : 'Blast Radius Lab Complete',
              );
            });
          }
          return { ...prev, blastNodeIdx: payload, blastTestedModes: tested };
        });
        return;
      }

      if (action === 'dispatch-pick' && payload !== undefined) {
        setExpState((prev) => {
          const ticket = FOUR_PLUS_ONE_TICKETS[prev.dispatchIndex];
          if (!ticket) return prev;
          if (payload === ticket.targetBeat) {
            playSuccess();
            const nextIdx = prev.dispatchIndex + 1;
            const finished = nextIdx >= FOUR_PLUS_ONE_TICKETS.length;
            if (finished) {
              queueMicrotask(() => {
                completeMission(
                  'exp:m1-four-plus-one',
                  'complete',
                  30,
                  lang === 'zh' ? '4+1 工单派发全通关' : '4+1 View Dispatch Clear',
                );
              });
            }
            return {
              ...prev,
              dispatchIndex: finished ? prev.dispatchIndex : nextIdx,
              dispatchFeedback: 'correct',
              dispatchDone: finished,
            };
          }
          playError();
          return { ...prev, dispatchFeedback: 'wrong' };
        });
        return;
      }

      if (action === 'uml-pick' && payload !== undefined) {
        setExpState((prev) => {
          const item = UML_DYNAMIC_CHALLENGES[prev.umlChallengeIndex];
          if (!item) return prev;
          if (payload === item.targetIdx) {
            playSuccess();
            const nextIdx = prev.umlChallengeIndex + 1;
            const finished = nextIdx >= UML_DYNAMIC_CHALLENGES.length;
            if (finished) {
              queueMicrotask(() => {
                completeMission(
                  'exp:m5-dynamic-notations',
                  'complete',
                  30,
                  lang === 'zh' ? 'UML 行为图选型全通关' : 'UML Picker Challenge Clear',
                );
              });
            }
            return {
              ...prev,
              umlChallengeIndex: finished ? prev.umlChallengeIndex : nextIdx,
              umlChallengeFeedback: 'correct',
              umlChallengeDone: finished,
            };
          }
          playError();
          return { ...prev, umlChallengeFeedback: 'wrong' };
        });
      }
    },
    [safeBeatIndex, completeMission, lang],
  );

  const hasStageExperiment = EXPERIMENT_STEPS.has(step.id);

  return (
    <AppShell wide>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-5">
        {/* 左侧主舞台列（~60%） */}
        <div className="min-w-0 flex-1 space-y-3.5">
          {/* 课程标题条 + 模块等轴测微缩徽标 */}
          <header className="bp-card flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 shadow-sm sm:px-5">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${accent.badge}`}>
                  0{module.order} · {displayWeeks}
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-bp-subtle">
                  {step.type === 'sandbox'
                    ? lang === 'zh'
                      ? '交互工程沙盒'
                      : 'INTERACTIVE LAB'
                    : step.type === 'quiz'
                      ? lang === 'zh'
                        ? '随堂知识测验'
                        : 'KNOWLEDGE CHECK'
                      : lang === 'zh'
                        ? `第 ${stepPos + 1} 课 / 共 ${module.steps.length} 课`
                        : `LESSON ${stepPos + 1} OF ${module.steps.length}`}
                </span>
              </div>
              <h1 className="mt-1 truncate text-xl font-extrabold tracking-tight text-bp-ink sm:text-2xl">
                {displayStepTitle}
              </h1>
              {stepTitleBiSub && (
                <p className="truncate text-xs font-semibold text-sky-700 dark:text-sky-400">
                  {stepTitleBiSub}
                </p>
              )}
              <p className="truncate text-xs text-bp-muted">{displayModuleTitle}</p>
            </div>
            <ModuleMiniBadge moduleId={module.id} />
          </header>

          {/* 持久化蓝图舞台（Concept/Quiz 为 SVG 交互导演；Sandbox 为原生交互沙盒） */}
          {step.type === 'sandbox' && SandboxComponent ? (
            <BlueprintStage
              mode={visualSpec.stageMode}
              stageTag={visualSpec.stageTag}
              interactiveHint={visualSpec.interactiveHint}
              customContent={
                <div>
                  <div className="mb-3 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                    <FlaskConical className="h-3.5 w-3.5" />
                    <span>
                      {lang === 'zh'
                        ? '交互式软件架构实验沙盒'
                        : lang === 'bi'
                          ? 'Interactive Architecture Sandbox · 交互式架构沙盒'
                          : 'Interactive Architecture Sandbox'}
                    </span>
                  </div>
                  <SandboxComponent />
                </div>
              }
            />
          ) : (
            <BlueprintStage
              mode={visualSpec.stageMode}
              stageTag={visualSpec.stageTag}
              interactiveHint={visualSpec.interactiveHint}
              subBeats={subBeats.map((b) => ({
                id: b.id,
                label: lang === 'zh' ? b.labelZh : b.label,
              }))}
              activeBeatIndex={safeBeatIndex}
              onSelectBeat={setBeatIndex}
              svgContent={
                <StageSceneDirector
                  moduleId={module.id}
                  stepId={step.id}
                  beatIndex={safeBeatIndex}
                  onSelectBeat={setBeatIndex}
                  quizSelectedId={quizSelectedId}
                  experiment={expState}
                  onExperimentAction={handleExperimentAction}
                />
              }
              experimentSlot={
                hasStageExperiment ? (
                  <StageExperimentBar
                    stepId={step.id}
                    beatIndex={safeBeatIndex}
                    onSelectBeat={setBeatIndex}
                    exp={expState}
                    setExp={setExpState}
                  />
                ) : undefined
              }
            />
          )}

          {/* 底部水平进度轨道 */}
          <HorizontalStepper
            steps={module.steps}
            currentPos={stepPos}
            completedIds={completedIds}
            onSelectStep={goToStep}
          />
        </div>

        {/* 右侧同步信息栏（~40%） */}
        <aside className="w-full shrink-0 space-y-3.5 lg:w-[400px] xl:w-[430px]">
          {step.type === 'quiz' ? (
            <>
              <QuizCard
                key={step.id}
                step={step}
                stepPos={stepPos}
                totalSteps={module.steps.length}
                explanationZh={activeBeat.calloutZh}
                nextCtaLabel={nextCtaLabel}
                canGoBack={canGoBack}
                onPrev={handlePrev}
                onNext={handleNext}
                onAnswered={handleQuizAnswered}
              />
              <TelemetryCard beat={activeBeat} />
            </>
          ) : (
            <>
              <StepBeatCard
                step={step}
                stepPos={stepPos}
                totalSteps={module.steps.length}
                beat={activeBeat}
                beatIndex={safeBeatIndex}
                totalBeats={subBeats.length}
                nextCtaLabel={nextCtaLabel}
                canGoBack={canGoBack}
                onPrev={handlePrev}
                onNext={handleNext}
              />
              <AdaptiveInspectorCard beat={activeBeat} />
              <TelemetryCard beat={activeBeat} />
            </>
          )}
        </aside>
      </div>
    </AppShell>
  );
}
