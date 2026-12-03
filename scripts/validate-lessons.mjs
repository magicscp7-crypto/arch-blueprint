import fs from 'node:fs';
import path from 'node:path';

const coursesDir = path.resolve('src/data/courses');
const visualsDir = path.resolve('src/data/visuals');
const srcDir = path.resolve('src');

// 1. 扫描整个 src/ 目录，严禁出现 TODO 或 FIXME
function scanTodos(dir) {
  let errors = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      errors = errors.concat(scanTodos(full));
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      const content = fs.readFileSync(full, 'utf8');
      if (/\b(TODO|FIXME)\b/.test(content)) {
        errors.push(`Found forbidden TODO/FIXME in ${full}`);
      }
    }
  }
  return errors;
}

const todoErrors = scanTodos(srcDir);
if (todoErrors.length > 0) {
  console.error('❌ Validation Failed (TODOs found):\n' + todoErrors.join('\n'));
  process.exit(1);
}

// 2. 检查已存在的 module*.ts 文件内容完整度，并收集所有 step.id
const allStepIds = [];
if (fs.existsSync(coursesDir)) {
  const files = fs.readdirSync(coursesDir).filter((f) => /^module\d+\.ts$/.test(f));
  for (const file of files) {
    const content = fs.readFileSync(path.join(coursesDir, file), 'utf8');
    const stepMatches = content.match(/type:\s*'(concept|sandbox|quiz)'/g) || [];
    const quizMatches = content.match(/type:\s*'quiz'/g) || [];
    const sandboxMatches = content.match(/type:\s*'sandbox'/g) || [];
    const cardMatches = content.match(/front:\s*['"`]/g) || [];

    const idRegex = /id:\s*'(m\d+-[a-z0-9-]+)'/g;
    let m;
    while ((m = idRegex.exec(content)) !== null) {
      allStepIds.push(m[1]);
    }

    if (stepMatches.length < 6) {
      console.error(`❌ ${file}: Expected >= 6 steps, found ${stepMatches.length}`);
      process.exit(1);
    }
    if (quizMatches.length < 2) {
      console.error(`❌ ${file}: Expected >= 2 quiz steps, found ${quizMatches.length}`);
      process.exit(1);
    }
    if (sandboxMatches.length < 1) {
      console.error(`❌ ${file}: Expected >= 1 sandbox step, found ${sandboxMatches.length}`);
      process.exit(1);
    }
    if (cardMatches.length < 4) {
      console.error(`❌ ${file}: Expected >= 4 flashcards, found ${cardMatches.length}`);
      process.exit(1);
    }
  }

  // 3. 校验 100% 的步骤都已注册可视化舞台与双语编排（杜绝纯文字闪卡）
  if (fs.existsSync(visualsDir)) {
    const visualFiles = fs
      .readdirSync(visualsDir)
      .filter((f) => /^module\d+Visuals\.ts$/.test(f));
    const combinedVisuals = visualFiles
      .map((f) => fs.readFileSync(path.join(visualsDir, f), 'utf8'))
      .join('\n');

    const missing = allStepIds.filter((id) => !combinedVisuals.includes(`stepId: '${id}'`));
    if (missing.length > 0) {
      console.error('❌ Missing visual stage specs for steps:\n' + missing.join('\n'));
      process.exit(1);
    }
    const zhCount = (combinedVisuals.match(/summaryZh:/g) || []).length;
    if (zhCount < allStepIds.length) {
      console.error(`❌ Expected >= ${allStepIds.length} bilingual summaryZh entries, found ${zhCount}`);
      process.exit(1);
    }
    console.log(
      `✅ Validated ${files.length} module file(s), ${allStepIds.length}/${allStepIds.length} interactive visual specs (${zhCount} bilingual sub-beats), & 0 TODOs found.`,
    );
  } else {
    console.log(`✅ Validated ${files.length} module file(s) & 0 TODOs found.`);
  }
} else {
  console.log('✅ 0 TODOs found (courses directory not created yet).');
}
