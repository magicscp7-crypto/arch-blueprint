import type { CourseModule } from '../schema';
import { module1 } from './module1';
import { module2 } from './module2';
import { module3 } from './module3';
import { module4 } from './module4';
import { module5 } from './module5';

/**
 * 全站课程注册表。module1.ts ~ module5.ts 在阶段二依次落地后，
 * 此处按 order 汇总导出全部 5 个模块。
 */
export const modules: CourseModule[] = [module1, module2, module3, module4, module5];
