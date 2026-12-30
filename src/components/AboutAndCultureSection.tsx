import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import {
  COMPANY_STATS,
  JOIN_CRITERIA,
  SERVICE_PILLARS,
} from '../data/landingData';
import { ElectricLine } from './ElectricLine';

function CountUpStat({
  value,
  accent,
  label,
}: {
  value: string;
  accent: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();

  const match = value.match(/^(\d+)(.*)$/);
  const targetNum = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : '';

  const [displayNum, setDisplayNum] = useState(
    prefersReducedMotion ? targetNum : 0,
  );

  useEffect(() => {
    if (!inView || prefersReducedMotion) {
      if (inView) setDisplayNum(targetNum);
      return;
    }

    let rafId = 0;
    const duration = 800;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNum(Math.round(eased * targetNum));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, targetNum, prefersReducedMotion]);

  return (
    <div ref={ref} className="flex w-[221px] flex-col items-start">
      <p className="font-display text-[32px] capitalize leading-[1.2] text-[#2c2c2c] tabular-nums">
        {displayNum}
        {suffix}
        <span className="text-[#d07000]">{accent}</span>
      </p>
      <p className="font-mono-body text-[16px] leading-[1.6] text-[#666666] whitespace-nowrap">
        {label}
      </p>
    </div>
  );
}

export function AboutAndCultureSection() {
  return (
    <section
      id="company"
      className="relative w-full overflow-hidden bg-[#f7f7f2] text-[#191919]"
      style={{ marginTop: 100 }}
      data-node-id="93:294"
    >
      {/* Full-bleed horizontal electric lines for About & Culture (extend to viewport edges) */}
      <div className="pointer-events-none absolute inset-0 z-[5] hidden lg:block">
        <ElectricLine variant="light" orientation="horizontal" autoDelay={0.3} autoInterval={3.5} className="left-0 right-0 top-[60px]" />
        <ElectricLine variant="light" orientation="horizontal" autoDelay={1.4} autoInterval={3.9} autoReverse className="left-0 right-0 top-[121px]" />
        <ElectricLine variant="light" orientation="horizontal" autoDelay={0.8} autoInterval={3.4} className="left-[calc(50%+9px)] right-0 top-[403px]" />
        <ElectricLine variant="light" orientation="horizontal" autoDelay={1.9} autoInterval={3.8} autoReverse className="left-0 right-[calc(50%-640px)] top-[561px]" />
        <ElectricLine variant="light" orientation="horizontal" autoDelay={2.6} autoInterval={4.2} className="left-[calc(50%+9px)] right-[calc(50%-640px)] top-[701px]" />
        <ElectricLine variant="light" orientation="horizontal" autoDelay={1.0} autoInterval={3.6} className="left-0 right-[calc(50%-8px)] top-[859px]" />
        <ElectricLine variant="light" orientation="horizontal" autoDelay={2.2} autoInterval={4.1} autoReverse className="left-[calc(50%+9px)] right-[calc(50%-641px)] top-[859px]" />
        <ElectricLine variant="light" orientation="horizontal" autoDelay={2.9} autoInterval={4.0} autoReverse className="left-0 right-[calc(50%-640px)] top-[986px]" />

        <ElectricLine variant="light" orientation="horizontal" autoDelay={0.6} autoInterval={3.6} className="left-0 right-0 top-[2096px]" />
        <ElectricLine variant="light" orientation="horizontal" autoDelay={2.1} autoInterval={4.0} autoReverse className="left-0 right-0 top-[2709px]" />
      </div>

      {/* Desktop 1440px exact stage */}
      <div className="relative mx-auto hidden h-[3472px] w-full max-w-[1440px] lg:block">
        {/* Top Architectural Vertical Lines with electric hover + ambient pulse */}
        <div className="pointer-events-none absolute inset-0 z-[5]">
          <ElectricLine variant="light" orientation="vertical" autoDelay={0.5} autoInterval={3.7} className="left-[80px] top-0 h-[986px]" />
          <ElectricLine variant="light" orientation="vertical" autoDelay={1.6} autoInterval={4.0} autoReverse className="left-[728px] top-0 h-[986px]" />
          <ElectricLine variant="light" orientation="vertical" autoDelay={2.5} autoInterval={3.8} className="left-[1360px] top-0 h-[986px]" />
          <ElectricLine variant="light" orientation="vertical" className="left-[234px] top-0 h-[161px]" />
          <ElectricLine variant="light" orientation="vertical" autoDelay={1.2} autoInterval={3.5} className="left-[1044px] top-[561px] h-[298px]" />
        </div>

        {/* Care Guide Wordmark Badge */}
        <div className="absolute left-[95px] top-[75px] h-[31.5px] w-[124.5px]">
          <p className="font-display absolute left-px top-px text-[24px] capitalize leading-[1.2] text-[#000d34] whitespace-nowrap">
            Care Guide
          </p>
          <img
            src="/assets/care-guide-corner.svg"
            alt=""
            className="absolute left-0 top-0 size-[5.5px]"
          />
        </div>

        {/* Dhaka Quote */}
        <p className="font-mono-body absolute left-[784px] top-[77px] text-[16px] italic leading-[1.6] text-[#00246b] whitespace-nowrap">
          “We Have Been Serving in Dhaka, Bangladesh Since 2022”
        </p>

        {/* Left Office Photo */}
        <div className="absolute left-[88px] top-[129px] h-[722px] w-[632px] overflow-hidden rounded-[12px] bg-[#d9d9d9]">
          <img
            src="/assets/about-office.png"
            alt="Care Guide Dhaka office workspace"
            className="absolute left-0 top-[-13.85%] h-[116.2%] w-full max-w-none object-cover"
          />
        </div>

        {/* Right Copy & CTA */}
        <div className="absolute left-[752px] top-[145px] flex w-[584px] flex-col items-start gap-[24px]">
          <div className="flex w-full flex-col items-start gap-[8px]">
            <h2 className="font-display text-[32px] font-normal capitalize leading-[1.2] text-[#191919]">
              A reliable partner for operations, technology &amp;{' '}
              <span className="text-[#d07000]">business growth</span>.
            </h2>
            <p className="font-mono-body text-[16px] leading-[1.6] text-[#535353]">
              Care Guide brings people, processes, and technology together to help businesses streamline operations, improve productivity, and scale with confidence.
            </p>
          </div>

          <a
            href="#services"
            className="group relative flex h-[40px] w-[180px] items-center justify-between overflow-hidden rounded-[100px] py-[8px] pl-[20px] pr-[2px] shadow-[0px_0px_0px_1.5px_#9c5200] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[100px] bg-gradient-to-b from-[#ff933d] to-[#d07000]"
            />
            <span className="font-mono-body relative z-10 text-[16px] font-semibold leading-[1.2] text-[#191919] whitespace-nowrap">
              Learn More
            </span>
            <span className="relative z-10 flex size-[36px] shrink-0 items-center justify-center rounded-[100px] bg-[#000d34]">
              <img
                src="/assets/icon-arrow-right.svg"
                alt=""
                className="size-[24px] transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </span>
            <span className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.25)]" />
          </a>
        </div>

        {/* 4 Service Pillars (01-04) */}
        <div className="absolute left-[728px] top-[553px] flex w-[632px] items-center gap-[8px]">
          {SERVICE_PILLARS.slice(0, 2).map((pillar) => (
            <div
              key={pillar.number}
              className="flex h-[144px] flex-1 flex-col items-start justify-between rounded-[12px] p-[20px]"
            >
              <div className="flex size-[32px] items-center justify-center rounded-[8px] bg-[#191919]">
                <span className="font-display text-[16px] font-medium leading-[1.2] text-white">
                  {pillar.number}
                </span>
              </div>
              <p className="font-display text-[20px] capitalize leading-[1.2] text-[#191919]">
                {pillar.title}
              </p>
            </div>
          ))}
        </div>

        <div className="absolute left-[728px] top-[705px] flex w-[632px] items-center gap-[8px]">
          {SERVICE_PILLARS.slice(2, 4).map((pillar) => (
            <div
              key={pillar.number}
              className="flex h-[144px] flex-1 flex-col items-start justify-between rounded-[12px] p-[20px]"
            >
              <div className="flex size-[32px] items-center justify-center rounded-[8px] bg-[#191919]">
                <span className="font-display text-[16px] font-medium leading-[1.2] text-white">
                  {pillar.number}
                </span>
              </div>
              <p className="font-display text-[20px] capitalize leading-[1.2] text-[#191919]">
                {pillar.title}
              </p>
            </div>
          ))}
        </div>

        {/* 4 Stats */}
        <div className="absolute left-[163px] top-[891px] z-10 flex items-center gap-[40px]">
          {COMPANY_STATS.slice(0, 2).map((stat) => (
            <CountUpStat
              key={stat.label}
              value={stat.value}
              accent={stat.accent}
              label={stat.label}
            />
          ))}
        </div>

        <div className="absolute left-[798px] top-[891px] z-10 flex items-center gap-[40px]">
          {COMPANY_STATS.slice(2, 4).map((stat) => (
            <CountUpStat
              key={stat.label}
              value={stat.value}
              accent={stat.accent}
              label={stat.label}
            />
          ))}
        </div>

        {/* Leadership Message Section (93:347) */}
        <div
          id="leadership"
          className="absolute left-0 top-[1066px] z-10 h-[800px] w-[1440px]"
          data-node-id="93:347"
        >
          <img
            src="/assets/leadership-bg.png"
            alt=""
            className="size-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-[rgba(25,24,24,0.04)] backdrop-blur-[30px]">
            <div className="flex w-[1252px] items-center justify-between rounded-[12px] bg-[#191919] p-[40px]">
              <div className="flex w-[584px] flex-col items-start gap-[286px]">
                <div className="flex w-[533px] flex-col items-start gap-[16px]">
                  {/* Glowing Pill */}
                  <div className="relative flex items-center justify-center gap-[4px] rounded-[12px] border border-white px-[10px] py-[6px] shadow-[0px_42px_107px_0px_rgba(255,88,0,0.34)]">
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
                      A MESSAGE FROM LEADERSHIP
                    </span>
                    <span className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_1px_18px_0px_#ffeddb,inset_0px_1px_4px_0px_#ffeddb]" />
                  </div>

                  <h2 className="font-display text-[32px] font-normal capitalize leading-[1.2] text-white">
                    Building Scalable Business Solutions
                  </h2>
                </div>

                <div className="flex w-full flex-col items-start gap-[32px]">
                  <p className="font-mono-body text-[16px] font-medium leading-[1.3] text-[#d07000]">
                    “At Care Guide, we help businesses grow smarter and stronger by transforming their operations into scalable and impactful solutions.”
                  </p>
                  <div className="flex flex-col items-start gap-[4px]">
                    <div className="flex items-center gap-[4px]">
                      <span className="h-px w-[21px] bg-[#f7f7f2]" aria-hidden />
                      <p className="font-display text-[20px] capitalize leading-[1.2] text-[#f7f7f2] whitespace-nowrap">
                        Nusrat Shova
                      </p>
                    </div>
                    <p className="font-mono-body text-[14px] leading-[1.5] text-[#cfcfcf]">
                      CEO &amp; Founder
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative h-[434px] w-[388px] shrink-0 overflow-hidden rounded-[9.091px]">
                <img
                  src="/assets/ceo-nusrat.png"
                  alt="Nusrat Shova, CEO & Founder"
                  className="absolute left-0 top-[-1.57%] h-[111.62%] w-full max-w-none object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Culture Section Vertical Hairlines with electric hover */}
        <div className="pointer-events-none absolute inset-0 z-[5]">
          <ElectricLine variant="light" orientation="vertical" autoDelay={0.9} autoInterval={3.8} className="left-[70px] top-[1866px] h-[953px]" />
          <ElectricLine variant="light" orientation="vertical" autoDelay={2.3} autoInterval={4.1} autoReverse className="left-[1370px] top-[1866px] h-[943px]" />
        </div>

        {/* Culture Heading */}
        <h2
          id="team"
          className="font-display absolute left-[104px] top-[1966px] w-[584px] text-[32px] font-normal capitalize leading-[1.2] text-[#191919]"
        >
          Care Guide Culture,Team Events and Company Journey
        </h2>

        {/* Culture Bento Collage */}
        <img
          src="/assets/culture-1.png"
          alt="Care Guide team event"
          className="absolute left-[81px] top-[2121px] h-[402px] w-[214px] rounded-[12px] object-cover"
        />
        <img
          src="/assets/culture-2.png"
          alt="Team collaboration"
          className="absolute left-[303px] top-[2141px] h-[234px] w-[215px] rounded-[12px] object-cover"
        />
        <img
          src="/assets/culture-5.png"
          alt="Team celebration"
          className="absolute left-[303px] top-[2383px] h-[234px] w-[215px] rounded-[12px] object-cover"
        />

        {/* Better Together Blue Typographic Card */}
        <div
          className="absolute left-[526px] top-[2159px] h-[216px] w-[293px] overflow-hidden rounded-[12px] bg-[#00246b]"
          data-node-id="100:650"
        >
          <p className="font-display absolute left-[16px] top-[16px] w-[151px] text-[32px] font-bold italic capitalize leading-[1.2] text-white">
            Better together.{' '}
            <span className="text-[#ff933d]">Stronger together.</span>
          </p>
          <p className="font-mono-body absolute left-[125px] top-[183px] text-[12px] leading-[1.4] text-[#cfcfcf] whitespace-nowrap">
            PEOPLE FIRST. ALWAYS.
          </p>
          <ElectricLine variant="dark" orientation="horizontal" className="left-0 top-[173px] w-[293px]" />
          <ElectricLine variant="dark" orientation="horizontal" className="left-px top-[193px] w-[121px]" />
          <ElectricLine variant="dark" orientation="horizontal" className="left-[167px] top-[67px] w-[126px]" />
          <ElectricLine variant="dark" orientation="vertical" className="left-[167px] top-0 h-[173px]" />
        </div>

        <img
          src="/assets/culture-6.png"
          alt="Care Guide team smiling"
          className="absolute left-[526px] top-[2383px] h-[315px] w-[293px] rounded-[12px] object-cover"
        />
        <img
          src="/assets/culture-7.png"
          alt="Care Guide studio gathering"
          className="absolute left-[827px] top-[2121px] h-[549px] w-[320px] rounded-[12px] object-cover"
        />
        <img
          src="/assets/culture-3.png"
          alt="Teamwork cheers"
          className="absolute left-[1155px] top-[2106px] h-[204px] w-[205px] rounded-[12px] object-cover"
        />
        <img
          src="/assets/culture-4.png"
          alt="Care Guide colleagues"
          className="absolute left-[1155px] top-[2318px] h-[254px] w-[205px] rounded-[12px] object-cover"
        />

        {/* Grow With People Who Care (111:723) */}
        <div
          className="absolute left-1/2 top-[2809px] flex w-[776px] -translate-x-1/2 flex-col items-center gap-[32px]"
          data-node-id="111:723"
        >
          <div className="flex w-full flex-col items-center gap-[12px]">
            <div className="flex items-center gap-[12px]">
              <span className="font-display text-[40px] capitalize leading-[1.2] tracking-[-0.4px] text-[#191919] whitespace-nowrap">
                Grow with people
              </span>
              <div className="flex items-center">
                <img
                  src="/assets/avatar-1.png"
                  alt=""
                  className="-mr-[18px] size-[40px] rounded-full object-cover"
                />
                <img
                  src="/assets/avatar-2.png"
                  alt=""
                  className="-mr-[18px] size-[40px] rounded-full object-cover"
                />
                <img
                  src="/assets/avatar-3.png"
                  alt=""
                  className="size-[40px] rounded-full object-cover"
                />
              </div>
              <span className="font-display text-[40px] capitalize leading-[1.2] tracking-[-0.4px] text-[#191919] whitespace-nowrap">
                who care,
              </span>
            </div>

            <p className="font-display text-center text-[40px] capitalize leading-[1.2] tracking-[-0.4px] text-[#191919]">
              collaborate, and build{' '}
              <span className="text-[#d07000]">meaningful solutions</span> together.
            </p>
          </div>

          <a
            href="#join"
            className="group relative flex h-[40px] w-[282px] items-center justify-between overflow-hidden rounded-[100px] py-[8px] pl-[20px] pr-[2px] shadow-[0px_0px_0px_1.5px_#9c5200] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[100px] bg-gradient-to-b from-[#ff933d] to-[#d07000]"
            />
            <span className="font-mono-body relative z-10 text-[16px] font-semibold leading-[1.2] text-[#191919] whitespace-nowrap">
              Explore Open Position
            </span>
            <span className="relative z-10 flex size-[36px] shrink-0 items-center justify-center rounded-[100px] bg-[#000d34]">
              <img
                src="/assets/icon-arrow-right.svg"
                alt=""
                className="size-[24px] transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </span>
            <span className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.25)]" />
          </a>
        </div>

        {/* Why Join Care Guide? (114:746) */}
        <div
          id="join"
          className="absolute left-[80px] top-[3085px] flex w-[1280px] flex-col items-start gap-[44px]"
          data-node-id="114:746"
        >
          <div className="flex w-[584px] flex-col items-start gap-[8px]">
            <h3 className="font-display text-[20px] capitalize leading-[1.2] text-[#191919]">
              Why Join Care Guide?
            </h3>
            <p className="font-mono-body text-[16px] leading-[1.6] text-[#2c2c2c]">
              Care Guide seeks motivated individuals fluent in English and Hindi to join our team. We value strong communication and client support skills, whether you&apos;re experienced or new. Join us to make a difference!
            </p>
          </div>

          <div className="flex w-full items-stretch gap-[12px]">
            {JOIN_CRITERIA.map((item, idx) => (
              <div key={item.title} className="flex flex-1 items-stretch gap-[12px]">
                <div className="flex flex-1 flex-col gap-[4px]">
                  <h4 className="font-mono-body text-[18px] font-medium leading-[1.3] text-[#191919]">
                    {item.title}
                  </h4>
                  <p className="font-mono-body text-[14px] leading-[1.5] text-[#2c2c2c]">
                    {item.description}
                  </p>
                </div>
                {idx < JOIN_CRITERIA.length - 1 && (
                  <div className="h-[107px] w-px shrink-0 bg-[#000d34]/15" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Responsive Mobile/Tablet Layout (< lg) */}
      <div className="flex flex-col gap-[48px] px-[20px] py-[48px] lg:hidden">
        <div className="flex flex-col gap-[16px]">
          <div className="relative inline-flex w-fit items-center">
            <img
              src="/assets/care-guide-corner.svg"
              alt=""
              className="mr-[4px] size-[6px] self-start"
            />
            <span className="font-display text-[22px] text-[#000d34]">
              Care Guide
            </span>
          </div>
          <p className="font-mono-body text-[14px] italic text-[#00246b]">
            “We Have Been Serving in Dhaka, Bangladesh Since 2022”
          </p>
          <img
            src="/assets/about-office.png"
            alt="Care Guide Dhaka office"
            className="h-[320px] w-full rounded-[12px] object-cover"
          />
          <h2 className="font-display text-[28px] capitalize leading-[1.2] text-[#191919]">
            A reliable partner for operations, technology &amp;{' '}
            <span className="text-[#d07000]">business growth</span>.
          </h2>
          <p className="font-mono-body text-[15px] leading-[1.6] text-[#535353]">
            Care Guide brings people, processes, and technology together to help businesses streamline operations, improve productivity, and scale with confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
          {SERVICE_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="flex flex-col gap-[16px] rounded-[12px] border border-[#000d34]/10 p-[16px]"
            >
              <div className="flex size-[32px] items-center justify-center rounded-[8px] bg-[#191919] text-white">
                {pillar.number}
              </div>
              <p className="font-display text-[18px] text-[#191919]">
                {pillar.title}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-[20px]">
          {COMPANY_STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-[28px] text-[#2c2c2c]">
                {stat.value}
                <span className="text-[#d07000]">{stat.accent}</span>
              </p>
              <p className="font-mono-body text-[14px] text-[#666666]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile Leadership Card */}
        <div className="rounded-[12px] bg-[#191919] p-[24px] text-white">
          <p className="font-mono-body text-[12px] text-[#ff933d]">
            A MESSAGE FROM LEADERSHIP
          </p>
          <h2 className="font-display mt-[8px] text-[26px] leading-[1.2]">
            Building Scalable Business Solutions
          </h2>
          <img
            src="/assets/ceo-nusrat.png"
            alt="Nusrat Shova"
            className="mt-[20px] h-[280px] w-full rounded-[10px] object-cover object-top"
          />
          <p className="font-mono-body mt-[20px] text-[15px] leading-[1.4] text-[#d07000]">
            “At Care Guide, we help businesses grow smarter and stronger by transforming their operations into scalable and impactful solutions.”
          </p>
          <p className="font-display mt-[16px] text-[18px]">— Nusrat Shova</p>
          <p className="font-mono-body text-[13px] text-[#cfcfcf]">
            CEO &amp; Founder
          </p>
        </div>

        {/* Mobile Culture */}
        <div className="flex flex-col gap-[16px]">
          <h2 className="font-display text-[26px] capitalize leading-[1.2] text-[#191919]">
            Care Guide Culture, Team Events and Company Journey
          </h2>
          <div className="grid grid-cols-2 gap-[10px]">
            <img
              src="/assets/culture-1.png"
              alt="Team event"
              className="h-[180px] w-full rounded-[12px] object-cover"
            />
            <img
              src="/assets/culture-6.png"
              alt="Team celebration"
              className="h-[180px] w-full rounded-[12px] object-cover"
            />
            <div className="col-span-2 rounded-[12px] bg-[#00246b] p-[20px] text-white">
              <p className="font-display text-[24px] font-bold italic">
                Better together.{' '}
                <span className="text-[#ff933d]">Stronger together.</span>
              </p>
              <p className="font-mono-body mt-[8px] text-[12px] text-[#cfcfcf]">
                PEOPLE FIRST. ALWAYS.
              </p>
            </div>
          </div>
        </div>

        {/* Mobile Join */}
        <div className="flex flex-col gap-[16px]">
          <h3 className="font-display text-[28px] leading-[1.2] text-[#191919]">
            Grow with people who care, collaborate, and build{' '}
            <span className="text-[#d07000]">meaningful solutions</span> together.
          </h3>
          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
            {JOIN_CRITERIA.map((item) => (
              <div
                key={item.title}
                className="border-l-2 border-[#00246b]/20 pl-[12px]"
              >
                <h4 className="font-mono-body text-[16px] font-medium text-[#191919]">
                  {item.title}
                </h4>
                <p className="font-mono-body text-[14px] text-[#2c2c2c]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
