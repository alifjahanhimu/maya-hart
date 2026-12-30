import { motion } from 'motion/react';
import { NAV_LINKS } from '../data/landingData';
import { ElectricLine } from './ElectricLine';

interface HeroSectionProps {
  onOpenVideo: () => void;
}

export function HeroSection({ onOpenVideo }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[#0b0a0a]"
      style={{ height: 900 }}
      data-node-id="35:8455"
    >
      {/* Background gradient artwork */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/assets/hero-bg.png"
          alt=""
          className="absolute left-0 top-[-7.67%] h-[120%] w-full max-w-none object-cover"
        />
      </div>

      {/* Full-bleed horizontal electric lines (extend to viewport edges) */}
      <div className="pointer-events-none absolute inset-0 z-[5] hidden lg:block">
        <ElectricLine
          orientation="horizontal"
          autoDelay={0.2}
          autoInterval={3.4}
          className="left-[calc(50%-640px)] right-0 top-[277px]"
        />
        <ElectricLine
          orientation="horizontal"
          autoDelay={1.1}
          autoInterval={3.8}
          autoReverse
          className="left-0 right-0 top-[412px]"
        />
        <ElectricLine
          orientation="horizontal"
          autoDelay={2.0}
          autoInterval={4.0}
          className="left-0 right-[calc(50%+180px)] top-[553px]"
        />
        <ElectricLine
          orientation="horizontal"
          autoDelay={0.7}
          autoInterval={3.6}
          autoReverse
          className="left-0 right-[calc(50%+322px)] top-[880px]"
        />
        <ElectricLine
          orientation="horizontal"
          autoDelay={1.6}
          autoInterval={3.2}
          className="left-[calc(50%+61px)] right-0 top-[646px]"
        />
        <ElectricLine
          orientation="horizontal"
          autoDelay={2.5}
          autoInterval={4.2}
          autoReverse
          className="left-[calc(50%-9px)] right-[calc(50%-650px)] top-[836px]"
        />
      </div>

      {/* Centered 1440px vertical architectural lines with electric hover + ambient pulse */}
      <div className="pointer-events-none absolute inset-0 z-[5] mx-auto max-w-[1440px]">
        <ElectricLine orientation="vertical" autoDelay={0.4} autoInterval={3.5} className="left-[70px] top-0 h-[900px]" />
        <ElectricLine orientation="vertical" autoDelay={1.7} autoInterval={3.9} autoReverse className="left-[1370px] top-0 h-[900px]" />
        <ElectricLine orientation="vertical" autoDelay={2.4} autoInterval={4.2} className="left-[230px] top-0 h-[402px]" />
        <ElectricLine orientation="vertical" autoDelay={0.9} autoInterval={3.6} className="left-[580px] top-0 h-[276px]" />
        <ElectricLine orientation="vertical" autoDelay={2.9} autoInterval={4.4} autoReverse className="left-[740px] top-0 h-[276px]" />
        <ElectricLine orientation="vertical" className="left-[880px] top-0 h-[276px]" />
        <ElectricLine orientation="vertical" autoDelay={2.1} autoInterval={3.7} autoReverse className="left-[1180px] top-0 h-[646px]" />
        <ElectricLine orientation="vertical" autoDelay={1.3} autoInterval={4.1} className="left-[1240px] top-[277px] h-[369px]" />

        <ElectricLine orientation="vertical" autoDelay={1.4} autoInterval={3.8} className="left-[540px] top-[412px] h-[488px]" />
        <ElectricLine orientation="vertical" className="left-[580px] top-[412px] h-[488px]" />
        <ElectricLine orientation="vertical" autoDelay={3.0} autoInterval={4.3} className="left-[740px] top-[412px] h-[488px]" />
        <ElectricLine orientation="vertical" autoDelay={2.6} autoInterval={3.6} autoReverse className="left-[780px] top-[412px] h-[488px]" />
        <ElectricLine orientation="vertical" className="left-[943px] top-[412px] h-[488px]" />
        <ElectricLine orientation="vertical" autoDelay={0.6} autoInterval={4.0} className="left-[1075px] top-[412px] h-[234px]" />
        <ElectricLine orientation="vertical" autoDelay={1.8} autoInterval={3.9} autoReverse className="left-[398px] top-[553px] h-[347px]" />
      </div>

      {/* Centered 1440px content stage */}
      <div className="relative z-10 mx-auto h-full max-w-[1440px] pointer-events-none [&>*]:pointer-events-auto">
        {/* Floating Top Navbar */}
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-1/2 top-[16px] z-20 flex w-[calc(100%-32px)] max-w-[1280px] -translate-x-1/2 items-center justify-between"
          data-node-id="36:9309"
        >
          <a
            href="#home"
            className="flex shrink-0 flex-col items-start rounded-[10px] bg-[#2c2c2c] p-[8px] transition-colors hover:bg-[#363636]"
            aria-label="Care Guide Home"
          >
            <img
              src="/assets/logo-care-guide.svg"
              alt="Care Guide"
              className="h-[24px] w-[94px]"
            />
          </a>

          <nav
            aria-label="Primary"
            className="flex shrink-0 items-center justify-between rounded-[8px] bg-[#2c2c2c] p-[8px] lg:w-[758px]"
            data-node-id="35:8472"
          >
            <div className="hidden items-center gap-[8px] md:flex">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="font-mono-body flex h-[24px] items-center justify-center px-[8px] py-[4px] text-[16px] leading-[1.1] text-[#f3f3f3] whitespace-nowrap transition-colors hover:text-[#ff933d]"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="flex shrink-0 items-center gap-[8px]">
              <a
                href="#leadership"
                aria-label="Team Profile"
                className="relative flex size-[36px] shrink-0 items-center justify-center overflow-hidden rounded-[8px] shadow-[0px_0px_0px_1px_#3b1b00] transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[8px] bg-gradient-to-b from-[#683500] to-[#9c5200]"
                />
                <img
                  src="/assets/icon-profile.svg"
                  alt=""
                  className="relative z-10 size-[20px]"
                />
                <span className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.25)]" />
              </a>

              <a
                href="#join"
                className="relative flex h-[36px] w-[107px] shrink-0 items-center justify-center overflow-hidden rounded-[8px] px-[16px] py-[8px] shadow-[0px_0px_0px_1px_#000520] transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[8px] bg-gradient-to-b from-[#00246b] to-[#000d34]"
                />
                <span className="font-display relative z-10 text-[16px] font-medium leading-none text-white">
                  Career
                </span>
                <span className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.25)]" />
              </a>
            </div>
          </nav>
        </motion.header>

        {/* Center Hero Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display absolute left-1/2 top-[286px] w-[90%] max-w-[687px] -translate-x-1/2 text-center text-[36px] font-medium capitalize leading-[1.2] tracking-[-0.96px] text-white md:text-[48px]"
          data-node-id="36:9232"
        >
          Your business deserves a team that thinks beyond the task.
        </motion.h1>

        {/* Bottom-left Video Preview Card */}
        <motion.button
          type="button"
          onClick={onOpenVideo}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="group absolute left-[24px] top-[572px] flex h-[280px] w-[308px] cursor-pointer items-center justify-center rounded-[16px] p-[8px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff933d] md:left-[80px]"
          aria-label="Play the Care Guide introduction video"
          data-node-id="35:8495"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[16px]"
          >
            <img
              src="/assets/hero-video-thumb.png"
              alt=""
              className="size-full rounded-[16px] object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <span className="absolute inset-0 rounded-[16px] bg-[rgba(0,5,32,0.2)] transition-colors group-hover:bg-[rgba(0,5,32,0.1)]" />
          </span>

          <span className="relative flex size-[40px] shrink-0 items-center justify-center rounded-[20px] border-[1.2px] border-dashed border-white transition-transform duration-300 group-hover:scale-110">
            <motion.span
              aria-hidden
              animate={{ scale: [1, 1.22, 1], opacity: [0.55, 0, 0.55] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-[-4px] rounded-full border border-white/60"
            />
            <span className="relative flex size-[32px] items-center justify-center rounded-[16px] bg-white">
              <img
                src="/assets/icon-play.svg"
                alt=""
                className="ml-[1px] size-[16px]"
              />
            </span>
          </span>
        </motion.button>

        {/* Bottom-right Subcopy + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-[48px] left-[24px] right-[24px] flex flex-col items-start gap-[24px] md:bottom-auto md:left-auto md:right-[70px] md:top-[656px] md:w-[417px]"
          data-node-id="39:9321"
        >
          <p className="font-mono-body text-[16px] leading-[1.6] text-[#cfcfcf]">
            We bring people, processes, and technology together to help businesses operate better, work smarter, and grow with confidence.
          </p>

          <a
            href="#services"
            className="group relative flex h-[48px] w-[305px] items-center justify-between overflow-hidden rounded-[100px] py-[8px] pl-[20px] pr-[2px] shadow-[0px_0px_0px_1.5px_#9c5200] transition-transform duration-200 hover:scale-[1.015] active:scale-[0.985]"
            data-node-id="39:9312"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[100px] bg-gradient-to-b from-[#ff933d] to-[#d07000]"
            />
            <span className="font-mono-body relative z-10 text-[16px] font-semibold leading-[1.2] text-[#191919] whitespace-nowrap">
              Explore Our Services
            </span>
            <span className="relative z-10 flex size-[44px] shrink-0 items-center justify-center overflow-hidden rounded-[100px] bg-[#000d34]">
              <img
                src="/assets/icon-arrow-right.svg"
                alt=""
                className="size-[24px] transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </span>
            <span className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.25)]" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
