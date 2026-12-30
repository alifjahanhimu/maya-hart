import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { TESTIMONIALS, VALUE_PILLARS } from '../data/landingData';

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 28 : -28,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -28 : 28,
  }),
};

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const current = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-[#0b0a0a]"
      style={{ minHeight: 936 }}
      data-node-id="117:917"
    >
      {/* Background artwork */}
      <div className="pointer-events-none absolute left-0 top-0 h-[901px] w-full">
        <img
          src="/assets/testimonials-bg.png"
          alt=""
          className="size-full object-cover"
        />
      </div>

      {/* Blur overlay */}
      <div className="relative mx-auto flex min-h-[901px] w-full max-w-[1440px] flex-col items-center bg-[rgba(25,24,24,0.04)] px-[16px] pt-[60px] pb-[77px] backdrop-blur-[30px] xl:px-0">
        {/* Header block */}
        <div
          className="flex w-full max-w-[552px] flex-col items-center gap-[16px]"
          data-node-id="123:1027"
        >
          {/* Glowing Pill Badge */}
          <div
            className="relative flex items-center justify-center gap-[4px] rounded-[12px] border border-white px-[10px] py-[6px] shadow-[0px_42px_107px_0px_rgba(255,88,0,0.34)]"
            data-node-id="123:1019"
          >
            <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[12px]">
              <div className="absolute inset-0 rounded-[12px] bg-gradient-to-b from-[rgba(255,87,0,0.26)] to-[rgba(239,82,0,0.26)]" />
              <div
                className="absolute inset-0 rounded-[12px] bg-[length:307.2px_307.2px] bg-left-top opacity-40 mix-blend-plus-lighter"
                style={{ backgroundImage: 'url("/assets/badge-noise.png")' }}
              />
            </div>
            <img
              src="/assets/icon-badge-spark.svg"
              alt=""
              className="relative z-10 size-[13px]"
            />
            <span className="font-mono-body relative z-10 text-center text-[12px] leading-[1.4] text-[#fff4f0] whitespace-nowrap">
              Customer Stories
            </span>
            <span className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_1px_18px_0px_#ffeddb,inset_0px_1px_4px_0px_#ffeddb]" />
          </div>

          <h2 className="font-display text-center text-[28px] font-normal capitalize leading-[1.2] text-white sm:text-[32px]">
            Real partnerships. Meaningful results.
          </h2>
        </div>

        {/* Testimonial Carousel Stage */}
        <div
          className="relative mt-[24px] flex w-full max-w-[1082px] items-center justify-center lg:h-[513px]"
          data-node-id="119:941"
        >
          {/* Far-left stacked pill */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous customer story"
            className="absolute left-[74px] top-[128.74px] hidden h-[205px] w-[74px] cursor-pointer items-center justify-center opacity-63 transition-opacity hover:opacity-90 lg:flex"
          >
            <div className="relative h-[205px] w-[74px] rounded-[64px] bg-white shadow-[0px_4px_24px_0px_rgba(95,109,119,0.06)]">
              <div className="p-[16px]">
                <div className="h-[173px] w-[42px] overflow-hidden rounded-[40px] bg-[#f5f3ee]">
                  <img
                    src="/assets/testimonial-side-1.png"
                    alt=""
                    className="size-full object-cover"
                  />
                </div>
              </div>
              <img
                src="/assets/icon-chevron-sm.svg"
                alt=""
                className="absolute right-[-17px] top-[88.5px] h-[28px] w-[18px] rotate-180"
              />
            </div>
          </button>

          {/* Near-left stacked pill */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous customer story"
            className="absolute left-[194.5px] top-[70.5px] hidden h-[321px] w-[100px] cursor-pointer items-center justify-center transition-transform hover:scale-[1.02] lg:flex"
          >
            <div className="relative h-[321px] w-[100px] rounded-[64px] bg-white shadow-[0px_4px_24px_0px_rgba(95,109,119,0.06)]">
              <div className="p-[16px]">
                <div className="h-[289px] w-[68px] overflow-hidden rounded-[40px] bg-[#f5f3ee]">
                  <img
                    src="/assets/testimonial-side-2.png"
                    alt=""
                    className="size-full object-cover"
                  />
                </div>
              </div>
              <img
                src="/assets/icon-chevron-lg.svg"
                alt=""
                className="absolute right-[-20.93px] top-[139.5px] h-[42px] w-[22px] rotate-180"
              />
            </div>
          </button>

          {/* Center Main Card */}
          <div className="relative z-10 w-full max-w-[653px] overflow-hidden rounded-[40px] bg-white shadow-[0px_4px_12px_rgba(95,109,119,0.06)] lg:h-[485px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col justify-between gap-[24px] p-[24px] lg:block lg:h-full lg:p-0"
              >
                {/* Quote & Author */}
                <div className="flex flex-col justify-between gap-[24px] lg:absolute lg:left-[20.49px] lg:top-[40px] lg:h-[405px] lg:w-[353px]">
                  <div className="flex flex-col gap-[20px]">
                    <div className="flex items-center gap-[4px]">
                      {[0, 1, 2, 3, 4].map((star) => (
                        <img
                          key={star}
                          src="/assets/icon-star.svg"
                          alt=""
                          className="size-[24px]"
                        />
                      ))}
                    </div>
                    <p className="font-mono-body text-[16px] font-medium leading-[1.3] text-[#d07000]">
                      {current.quote}
                    </p>
                  </div>

                  <div className="flex flex-col gap-[4px]">
                    <p className="font-mono-body text-[18px] font-medium leading-[1.3] text-[#191919]">
                      {current.name}
                    </p>
                    <p className="font-mono-body text-[14px] leading-[1.5] text-[#535353]">
                      {current.role}
                    </p>
                  </div>
                </div>

                {/* Portrait */}
                <div className="relative h-[320px] w-full overflow-hidden rounded-[24px] bg-[#f5f3ee] lg:absolute lg:left-[393.49px] lg:top-[16px] lg:h-[453px] lg:w-[244px]">
                  <img
                    src={current.image}
                    alt={current.name}
                    className="size-full object-cover"
                  />
                </div>

                {/* Experience Badge */}
                <div className="absolute right-[32px] bottom-[32px] flex flex-col items-start rounded-[16px] bg-[#003ba5] p-[12px] lg:left-[470.49px] lg:right-auto lg:top-[392.01px] lg:bottom-auto">
                  <p className="font-display text-[20px] capitalize leading-[1.2] text-white">
                    {current.badgeValue}
                  </p>
                  <p className="font-mono-body text-[14px] leading-[1.5] text-[#cfcfcf] whitespace-nowrap">
                    {current.badgeLabel}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Near-right stacked pill */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next customer story"
            className="absolute right-[95.06px] top-[96px] hidden h-[321px] w-[100px] cursor-pointer items-center justify-center transition-transform hover:scale-[1.02] lg:flex"
          >
            <div className="relative h-[321px] w-[100px] rounded-[64px] bg-white shadow-[0px_4px_24px_0px_rgba(95,109,119,0.06)]">
              <div className="p-[16px]">
                <div className="h-[289px] w-[68px] overflow-hidden rounded-[40px] bg-[#f5f3ee]">
                  <img
                    src="/assets/testimonial-side-3.png"
                    alt=""
                    className="size-full object-cover"
                  />
                </div>
              </div>
              <img
                src="/assets/icon-chevron-lg.svg"
                alt=""
                className="absolute left-[-20.93px] top-[139.5px] h-[42px] w-[22px]"
              />
            </div>
          </button>

          {/* Far-right stacked pill */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next customer story"
            className="absolute right-[0.15px] top-[154px] hidden h-[205px] w-[74px] cursor-pointer items-center justify-center opacity-63 transition-opacity hover:opacity-90 lg:flex"
          >
            <div className="relative h-[205px] w-[74px] rounded-[64px] bg-white shadow-[0px_4px_24px_0px_rgba(95,109,119,0.06)]">
              <div className="p-[16px]">
                <div className="h-[173px] w-[42px] overflow-hidden rounded-[40px] bg-[#f5f3ee]">
                  <img
                    src="/assets/testimonial-side-4.png"
                    alt=""
                    className="size-full object-cover"
                  />
                </div>
              </div>
              <img
                src="/assets/icon-chevron-sm.svg"
                alt=""
                className="absolute left-[-17px] top-[88.5px] h-[28px] w-[18px]"
              />
            </div>
          </button>
        </div>

        {/* Mobile carousel dots */}
        <div className="mt-[16px] flex items-center gap-[8px] lg:hidden">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View testimonial ${idx + 1}`}
              className={`h-[8px] rounded-full transition-all ${
                idx === activeIndex ? 'w-[24px] bg-[#ff933d]' : 'w-[8px] bg-white/30'
              }`}
            />
          ))}
        </div>

        {/* Bottom 3 Value Pillars */}
        <div
          className="mt-[60px] grid w-full max-w-[946px] grid-cols-1 gap-[20px] md:grid-cols-3"
          data-node-id="123:1158"
        >
          {VALUE_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.title}
              className={`flex flex-col items-start gap-[16px] pr-[16px] ${
                idx < VALUE_PILLARS.length - 1
                  ? 'md:border-r md:border-[#683500]'
                  : ''
              }`}
            >
              <div className="flex size-[32px] items-center justify-center rounded-[8px] bg-[#3b1b00]">
                <img src={pillar.icon} alt="" className="size-[20px]" />
              </div>
              <div className="flex flex-col gap-[4px]">
                <h3 className="font-mono-body text-[18px] font-medium leading-[1.3] text-[#f9f9f9]">
                  {pillar.title}
                </h3>
                <p className="font-mono-body text-[14px] leading-[1.5] text-[#cfcfcf]">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
