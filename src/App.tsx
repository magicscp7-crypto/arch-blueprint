import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useProgress } from './hooks/useProgress';
import Home from './pages/Home';
import LessonView from './pages/LessonView';
import QuickReview from './pages/QuickReview';
import Cheatsheets from './pages/Cheatsheets';

/** 首页 #/ 秒进互动舞台（自动续学上次停留进度，新用户默认进入 Module 1 Step 1） */
function ResumeRedirect() {
  const { progress } = useProgress();
  const target = progress.lastVisited
    ? `/module/${progress.lastVisited.moduleId}/step/${progress.lastVisited.stepIndex}`
    : '/module/module-1/step/0';
  return <Navigate to={target} replace />;
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<ResumeRedirect />} />
        <Route path="/module/:moduleId" element={<LessonView />} />
        <Route path="/module/:moduleId/step/:stepIndex" element={<LessonView />} />
        <Route path="/review" element={<QuickReview />} />
        <Route path="/cheatsheets" element={<Cheatsheets />} />
        <Route path="/progress" element={<Home />} />
        <Route path="*" element={<ResumeRedirect />} />
      </Routes>
    </HashRouter>
  );
}
