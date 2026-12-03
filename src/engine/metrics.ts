/**
 * Design metrics engine — exact formulas from SPEC.md §3.2.
 * Pure functions only, no side effects.
 */

export interface MethodDesign {
  name: string;
  /** 本方法访问的本地字段集合 S_i */
  accessedFields: string[];
  /** 本方法引用的外部类名 */
  externalRefs: string[];
}

export interface ClassDesign {
  name: string;
  /** 本地字段 F */
  fields: string[];
  methods: MethodDesign[];
}

/**
 * 耦合度 CBO (Coupling Between Objects):
 * 统计当前类的方法中，引用了其他类字段或方法的外部类去重数量。
 */
export function calculateCbo(cls: ClassDesign): number {
  const external = new Set<string>();
  for (const method of cls.methods) {
    for (const ref of method.externalRefs) {
      if (ref && ref !== cls.name) {
        external.add(ref);
      }
    }
  }
  return external.size;
}

/**
 * 内聚度 Cohesion (%):
 * 若类中有 M 个方法、F 个本地字段，每个方法访问的本地字段集合为 S_i，则
 * Cohesion = round( (Σ|S_i|) / (M × max(1, F)) × 100 )
 */
export function calculateCohesion(cls: ClassDesign): number {
  const m = cls.methods.length;
  const f = cls.fields.length;
  if (m === 0) return 0;
  const accessedSum = cls.methods.reduce((sum, method) => {
    const distinct = new Set(method.accessedFields.filter((field) => cls.fields.includes(field)));
    return sum + distinct.size;
  }, 0);
  return Math.round((accessedSum / (m * Math.max(1, f))) * 100);
}

/**
 * 包级不稳定性 I = Ce / (Ca + Ce)
 * Ce = 传出耦合 (efferent), Ca = 传入耦合 (afferent)；分母为 0 时取 0。
 */
export function calculateInstability(afferentCouplings: number, efferentCouplings: number): number {
  const denominator = afferentCouplings + efferentCouplings;
  if (denominator === 0) return 0;
  return efferentCouplings / denominator;
}

/**
 * 包级抽象度 A = Na / Nc
 * Na = 抽象类（接口/抽象类）数量, Nc = 总类数。
 */
export function calculateAbstractness(abstractClasses: number, totalClasses: number): number {
  if (totalClasses === 0) return 0;
  return abstractClasses / totalClasses;
}

/**
 * 距离主序列 D = |A + I - 1|
 * D = 0 表示包正好落在主序列上（抽象度与不稳定性平衡）。
 */
export function calculateDistance(abstractness: number, instability: number): number {
  return Math.abs(abstractness + instability - 1);
}
