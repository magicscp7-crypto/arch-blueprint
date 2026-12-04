import { useEffect, useState, type ReactNode } from 'react';
import Navbar from './Navbar';
import CourseDrawer from './CourseDrawer';
import SearchModal from './SearchModal';
import RewardFeedbackLayer from '../gamification/RewardFeedbackLayer';

interface AppShellProps {
  /** 宽屏双栏工作台（学习页）vs 标准内容容器（速查/练习/进度页） */
  wide?: boolean;
  children: ReactNode;
}

/** 全局工作台外壳：固定顶栏 + 目录抽屉 + ⌘K 检索弹窗 */
export default function AppShell({ wide = false, children }: AppShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-bp-canvas text-bp-ink">
      <Navbar
        onOpenDrawer={() => setDrawerOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main
        className={[
          'mx-auto px-3 pb-10 pt-[70px] sm:px-5',
          wide ? 'max-w-[1440px]' : 'max-w-5xl',
        ].join(' ')}
      >
        {children}
      </main>

      <CourseDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <RewardFeedbackLayer />
    </div>
  );
}
