import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EXPERTISE_ITEMS } from '../data/landingData';

export function ExpertiseSection() {
  const [activeId, setActiveId] = useState<string>(EXPERTISE_ITEMS[0].id);
  const activeItem =
    EXPERTISE_ITEMS.find((item) => item.id === activeId) ?? EXPERTISE_ITEMS[0];

  return (
    <section
      id="services"
      className="mx-auto w-full max-w-[1280px] px-[16px] xl:px-0"
      style={{ marginTop: 100 }}
      data-node-id="35:8499"
    >
      <div className="flex flex-col items-stretch gap-[8px] lg:h-[583px] lg:flex-row">
        {/* Left Accordion Panel */}
        <div
          className="flex w-full shrink-0 flex-col justify-between gap-[24px] rounded-[12px] border border-[#2c2c2c] bg-[#191919] p-[24px] lg:w-[740px]"
          data-node-id="35:8500"
        >
          <h2
            className="font-display text-[28px] font-normal capitalize leading-[1.2] text-white sm:text-[32px]"
            data-node-id="35:8509"
          >
            Everything your business needs to operate smarter.
          </h2>

          <div className="flex w-full flex-col gap-[12px]" data-node-id="35:8510">
            {EXPERTISE_ITEMS.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  aria-expanded={isActive}
                  className={`relative w-full cursor-pointer overflow-hidden rounded-[12px] p-[20px] text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff933d] ${
                    isActive
                      ? 'bg-[#000314]'
                      : 'border border-[#2c2c2c] bg-[#2c2c2c] hover:border-[#3d3d3d] hover:bg-[#333333]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="expertise-active-indicator"
                      aria-hidden
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute bottom-[14px] left-0 top-[14px] w-[3px] rounded-r-full bg-[#ff933d]"
                    />
                  )}
                  <div className="flex w-full items-center justify-between gap-[8px]">
                    <span
                      className={`font-display text-[20px] font-medium capitalize leading-[1.2] transition-colors ${
                        isActive ? 'text-[#ff933d]' : 'text-[#e5e5e5]'
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="font-mono-body pt-[8px] text-[16px] leading-[1.6] text-[#fff4f0]">
                          {item.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Preview Card */}
        <div
          className="relative flex min-h-[420px] w-full shrink-0 flex-col items-center justify-center overflow-hidden rounded-[12px] px-[24px] py-[48px] lg:h-full lg:w-[532px] lg:px-[82px] lg:pt-[185px] lg:pb-[189px]"
          data-node-id="35:8551"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[12px]"
          >
            <img
              src="/assets/expertise-card-bg.png"
              alt=""
              className="size-full rounded-[12px] object-cover"
            />
            <div className="absolute inset-0 rounded-[12px] bg-black/20" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0.6, y: 6, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0.6, y: -6, scale: 0.985 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex w-full max-w-[437.115px] flex-col items-start rounded-[24.507px] bg-white/10 p-[6.127px] backdrop-blur-xs"
              data-node-id="39:9339"
            >
            <div className="relative aspect-[1278/846] w-full overflow-hidden rounded-[18px]">
              <img
                src="/assets/expertise-dashboard.png"
                alt={`${activeItem.title} dashboard preview`}
                className="absolute left-[-10.02%] top-[-9.1%] h-[121.04%] w-[120.19%] max-w-none"
              />
            </div>

            {activeItem.id !== 'back-office' && (
              <div className="mt-[6px] flex w-full items-center justify-between rounded-[14px] bg-[#000314]/85 px-[12px] py-[8px] text-[12px] text-[#fff4f0]">
                <span className="font-mono-body text-[#ff933d]">
                  {activeItem.metricLabel}
                </span>
                <span className="font-mono-body font-medium">
                  {activeItem.metricValue} · {activeItem.status}
                </span>
              </div>
            )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
