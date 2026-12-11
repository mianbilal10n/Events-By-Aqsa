import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export const CustomCursor: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [cursorMode, setCursorMode] = useState<'default' | 'view' | 'interactive'>('default');

  useEffect(() => {
    if (typeof window === 'undefined' || shouldReduceMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const wideViewport = window.matchMedia('(min-width: 1024px)').matches;
    if (!finePointer || !wideViewport) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-cursor="view"]')) {
        setCursorMode('view');
      } else if (target.closest('a, button, input, select, textarea, [role="slider"]')) {
        setCursorMode('interactive');
      } else {
        setCursorMode('default');
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [shouldReduceMotion]);

  if (!enabled || !visible || shouldReduceMotion) return null;

  const isView = cursorMode === 'view';
  const isInteractive = cursorMode === 'interactive';

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 hidden lg:flex items-center justify-center rounded-full"
      animate={{
        x: pos.x - (isView ? 34 : isInteractive ? 18 : 11),
        y: pos.y - (isView ? 34 : isInteractive ? 18 : 11),
        width: isView ? 68 : isInteractive ? 36 : 22,
        height: isView ? 68 : isInteractive ? 36 : 22,
        backgroundColor: isView ? 'rgba(84, 28, 50, 0.9)' : 'rgba(198, 164, 106, 0.12)',
        borderColor: isView ? '#E5D3A5' : '#C6A46A',
      }}
      transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.45 }}
      style={{ borderWidth: '1px', borderStyle: 'solid' }}
    >
      {isView && (
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#FFFDF8]">
          {t.portfolio.viewLabel}
        </span>
      )}
    </motion.div>
  );
};
