import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface ElectricLineProps {
  orientation: 'vertical' | 'horizontal';
  className?: string;
  variant?: 'dark' | 'light';
  /** Optional staggered delay (seconds) for subtle automatic ambient pulses */
  autoDelay?: number;
  /** Repeat interval (seconds) for automatic ambient pulses */
  autoInterval?: number;
  /** Direction of automatic ambient pulse */
  autoReverse?: boolean;
}

interface PulseState {
  id: number;
  origin: number; // 0 to 1
}

export function ElectricLine({
  orientation,
  className = '',
  variant = 'dark',
  autoDelay,
  autoInterval = 3.2,
  autoReverse = false,
}: ElectricLineProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const lastTriggerRef = useRef<number>(0);
  const [pulse, setPulse] = useState<PulseState | null>(null);
  const [hovered, setHovered] = useState(false);
  const [ambientTick, setAmbientTick] = useState(0);

  // Subtle automatic ambient electric pulse
  useEffect(() => {
    if (prefersReducedMotion || autoDelay === undefined) return;

    let intervalId: ReturnType<typeof setInterval> | undefined;
    const startTimer = setTimeout(() => {
      setAmbientTick((t) => t + 1);
      intervalId = setInterval(() => {
        setAmbientTick((t) => t + 1);
      }, autoInterval * 1000);
    }, autoDelay * 1000);

    return () => {
      clearTimeout(startTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [prefersReducedMotion, autoDelay, autoInterval]);

  const handleMouseEnter = (e: MouseEvent<HTMLDivElement>) => {
    setHovered(true);
    if (prefersReducedMotion) return;

    const now = Date.now();
    if (now - lastTriggerRef.current < 260) return;
    lastTriggerRef.current = now;

    const rect = containerRef.current?.getBoundingClientRect();
    let origin = 0.5;
    if (rect) {
      if (orientation === 'vertical' && rect.height > 0) {
        origin = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      } else if (orientation === 'horizontal' && rect.width > 0) {
        origin = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      }
    }

    setPulse({ id: now, origin });
  };

  const handleMouseLeave = () => {
    setHovered(false);
  };

  const isVertical = orientation === 'vertical';

  const baseLineColor =
    variant === 'dark'
      ? hovered
        ? 'bg-[#ff933d]/35'
        : 'bg-white/10'
      : hovered
        ? 'bg-[#d07000]/35'
        : 'bg-[#000d34]/10';

  const glowShadow =
    variant === 'dark'
      ? '0 0 10px rgba(255, 147, 61, 0.9), 0 0 20px rgba(255, 244, 240, 0.5)'
      : '0 0 8px rgba(208, 112, 0, 0.8), 0 0 16px rgba(0, 59, 165, 0.45)';

  const ambientShadow =
    variant === 'dark'
      ? '0 0 8px rgba(255, 147, 61, 0.65)'
      : '0 0 6px rgba(0, 59, 165, 0.35)';

  const sparkGradientForward = isVertical
    ? variant === 'dark'
      ? 'linear-gradient(180deg, transparent 0%, #ff933d 45%, #ffffff 85%, transparent 100%)'
      : 'linear-gradient(180deg, transparent 0%, #003ba5 40%, #ff933d 85%, transparent 100%)'
    : variant === 'dark'
      ? 'linear-gradient(90deg, transparent 0%, #ff933d 45%, #ffffff 85%, transparent 100%)'
      : 'linear-gradient(90deg, transparent 0%, #003ba5 40%, #ff933d 85%, transparent 100%)';

  const sparkGradientBackward = isVertical
    ? variant === 'dark'
      ? 'linear-gradient(0deg, transparent 0%, #ff933d 45%, #ffffff 85%, transparent 100%)'
      : 'linear-gradient(0deg, transparent 0%, #003ba5 40%, #ff933d 85%, transparent 100%)'
    : variant === 'dark'
      ? 'linear-gradient(270deg, transparent 0%, #ff933d 45%, #ffffff 85%, transparent 100%)'
      : 'linear-gradient(270deg, transparent 0%, #003ba5 40%, #ff933d 85%, transparent 100%)';

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-hidden="true"
      className={`pointer-events-auto absolute flex ${
        isVertical
          ? '-ml-[7px] w-[15px] justify-center'
          : '-mt-[7px] h-[15px] items-center'
      } ${className}`}
    >
      {/* 1px visible architectural line */}
      <div
        className={`relative overflow-hidden transition-colors duration-200 ${
          isVertical ? 'h-full w-px' : 'h-px w-full'
        } ${baseLineColor}`}
      >
        {/* Automatic ambient electric current */}
        {ambientTick > 0 && !prefersReducedMotion && (
          <motion.div
            key={`ambient-${ambientTick}`}
            initial={
              isVertical
                ? { top: autoReverse ? '105%' : '-15%', opacity: 0 }
                : { left: autoReverse ? '105%' : '-15%', opacity: 0 }
            }
            animate={
              isVertical
                ? { top: autoReverse ? '-15%' : '105%', opacity: [0, 0.75, 0.75, 0] }
                : { left: autoReverse ? '-15%' : '105%', opacity: [0, 0.75, 0.75, 0] }
            }
            transition={{ duration: 2.8, ease: [0.25, 0.1, 0.25, 1] }}
            style={{
              background: autoReverse ? sparkGradientBackward : sparkGradientForward,
              boxShadow: ambientShadow,
            }}
            className={`absolute ${
              isVertical ? 'left-0 h-[84px] w-full' : 'top-0 h-full w-[120px]'
            }`}
          />
        )}

        {/* Interactive hover electric surge */}
        {pulse && !prefersReducedMotion && (
          <>
            <motion.div
              key={`${pulse.id}-fwd`}
              initial={
                isVertical
                  ? { top: `${pulse.origin * 100}%`, opacity: 1 }
                  : { left: `${pulse.origin * 100}%`, opacity: 1 }
              }
              animate={
                isVertical
                  ? { top: '105%', opacity: 0 }
                  : { left: '105%', opacity: 0 }
              }
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: sparkGradientForward,
                boxShadow: glowShadow,
              }}
              className={`absolute ${
                isVertical ? 'left-0 h-[96px] w-full' : 'top-0 h-full w-[110px]'
              }`}
            />

            <motion.div
              key={`${pulse.id}-bwd`}
              initial={
                isVertical
                  ? { top: `${pulse.origin * 100}%`, opacity: 1 }
                  : { left: `${pulse.origin * 100}%`, opacity: 1 }
              }
              animate={
                isVertical
                  ? { top: '-20%', opacity: 0 }
                  : { left: '-20%', opacity: 0 }
              }
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: sparkGradientBackward,
                boxShadow: glowShadow,
              }}
              className={`absolute ${
                isVertical ? 'left-0 h-[96px] w-full' : 'top-0 h-full w-[110px]'
              }`}
            />
          </>
        )}
      </div>
    </div>
  );
}
