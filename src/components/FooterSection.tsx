import { type FormEvent, useState } from 'react';
import { ElectricLine } from './ElectricLine';

export function FooterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      id="newsletter"
      className="relative w-full overflow-hidden bg-[#03020b]"
      style={{ marginTop: 120, minHeight: 1040 }}
      data-node-id="128:1274"
    >
      {/* Background gradient */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[#03020b]" />
        <img
          src="/assets/footer-bg.png"
          alt=""
          className="absolute left-[-75.79%] top-0 h-[137.88%] w-[251.58%] max-w-none object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0a0a] to-[#823114]" />
      </div>

      {/* Centered 1440px stage */}
      <div className="relative z-10 mx-auto h-full max-w-[1440px] pb-[40px]">
        {/* Decorative top corner grids */}
        <img
          src="/assets/footer-grid-left.svg"
          alt=""
          aria-hidden
          className="pointer-events-none absolute left-0 top-[-3px] hidden h-[243px] w-[191px] lg:block"
        />
        <img
          src="/assets/footer-grid-right.svg"
          alt=""
          aria-hidden
          className="pointer-events-none absolute right-0 top-[-10px] hidden h-[243px] w-[191px] lg:block"
        />

        {/* Newsletter Header + Input */}
        <div className="flex flex-col items-center px-[16px] pt-[54px]">
          <h2
            className="font-display text-center text-[32px] font-medium capitalize leading-[1.2] tracking-[-0.96px] text-white sm:text-[48px]"
            data-node-id="128:1417"
          >
            Subscribe to our Newsletter
          </h2>

          <form
            onSubmit={handleSubmit}
            className="relative mt-[40px] flex h-[52px] w-full max-w-[450px] items-center justify-between rounded-[12px] border border-white/15 bg-white/[0.03] pl-[16px] pr-[8px] backdrop-blur-xs"
            data-node-id="128:1465"
          >
            <div className="flex min-w-0 flex-1 items-center gap-[8px]">
              <img
                src="/assets/icon-mail.svg"
                alt=""
                className="size-[20px] shrink-0"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Enter your email"
                aria-label="Email address"
                className="font-mono-body w-full bg-transparent text-[16px] leading-[1.6] text-white placeholder:text-[#cfcfcf] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="relative flex h-[36px] w-[107px] shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-[8px] px-[16px] py-[8px] shadow-[0px_0px_0px_1px_#000520] transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[8px] bg-gradient-to-b from-[#00246b] to-[#000d34]"
              />
              <span className="font-display relative z-10 text-[16px] font-medium leading-none text-white">
                Career
              </span>
              <span className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.25)]" />
            </button>
          </form>

          {subscribed && (
            <p className="font-mono-body mt-[10px] text-[13px] text-[#ff933d]">
              Thanks for subscribing! We&apos;ll keep you updated.
            </p>
          )}
        </div>

        {/* Footer Columns */}
        <div
          className="mx-auto mt-[80px] flex max-w-[1280px] flex-col justify-between gap-[48px] px-[24px] lg:flex-row lg:gap-[124px] xl:px-0"
          data-node-id="130:2115"
        >
          {/* Left Brand Column */}
          <div className="flex w-full max-w-[416px] flex-col justify-between gap-[24px] lg:h-[260px]">
            <img
              src="/assets/logo-care-guide-footer.svg"
              alt="Care Guide"
              className="h-[40px] w-[156.563px]"
            />

            <div className="flex flex-col gap-[16px]">
              <p className="font-mono-body text-[16px] leading-[1.6] text-white">
                Care Guide delivers comprehensive digital, creative, and operational solutions to help businesses enhance efficiency, elevate their brand, and scale with confidence.
              </p>

              <div className="flex items-center gap-[8px]">
                {[
                  { src: '/assets/social-fb.png', label: 'Facebook' },
                  { src: '/assets/social-li.png', label: 'LinkedIn' },
                  { src: '/assets/social-ig.png', label: 'Instagram' },
                  { src: '/assets/social-wa.png', label: 'WhatsApp' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#newsletter"
                    aria-label={social.label}
                    className="flex items-center justify-center rounded-[22px] bg-[#27272a] p-[8px] transition-transform hover:scale-105 hover:bg-[#3f3f46]"
                  >
                    <img
                      src={social.src}
                      alt=""
                      className="size-[24px] object-cover"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Link Columns */}
          <div className="grid w-full max-w-[740px] grid-cols-2 gap-[32px] sm:grid-cols-3">
            <div className="flex flex-col gap-[16px]">
              <h3 className="font-mono-body text-[16px] font-medium leading-[1.3] text-white">
                Company
              </h3>
              <ul className="font-mono-body flex flex-col gap-[8px] text-[16px] leading-[1.6] text-[#cfcfcf]">
                <li>
                  <a href="#home" className="transition-colors hover:text-[#ff933d]">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#company" className="transition-colors hover:text-[#ff933d]">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#newsletter" className="transition-colors hover:text-[#ff933d]">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-[#ff933d]">
                    Service
                  </a>
                </li>
                <li>
                  <a href="#team" className="transition-colors hover:text-[#ff933d]">
                    Our Team
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-[16px]">
              <h3 className="font-mono-body text-[16px] font-medium leading-[1.3] text-white">
                Services
              </h3>
              <ul className="font-mono-body flex flex-col gap-[8px] text-[16px] leading-[1.6] text-[#cfcfcf]">
                <li>
                  <a href="#services" className="transition-colors hover:text-[#ff933d]">
                    Web Development
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-[#ff933d]">
                    Digital Marketing
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-[#ff933d]">
                    Back Office Support
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-[#ff933d]">
                    Image/Video Editing
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-[#ff933d]">
                    SEO
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-[16px]">
              <h3 className="font-mono-body text-[16px] font-medium leading-[1.3] text-white">
                Policies
              </h3>
              <ul className="font-mono-body flex flex-col gap-[8px] text-[16px] leading-[1.6] text-[#cfcfcf]">
                <li>
                  <a href="#newsletter" className="transition-colors hover:text-[#ff933d]">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#newsletter" className="transition-colors hover:text-[#ff933d]">
                    Terms &amp; Conditions
                  </a>
                </li>
                <li>
                  <a href="#newsletter" className="transition-colors hover:text-[#ff933d]">
                    Disclaimer
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Full-bleed horizontal electric hairline bands */}
        <div className="relative left-1/2 mt-[60px] h-[18px] w-screen -translate-x-1/2">
          <ElectricLine orientation="horizontal" autoDelay={0.5} autoInterval={3.6} className="left-0 right-0 top-0" />
          <ElectricLine orientation="horizontal" autoDelay={2.1} autoInterval={4.0} autoReverse className="left-0 right-0 bottom-0" />
        </div>
        <div className="relative left-1/2 mt-[40px] h-[18px] w-screen -translate-x-1/2">
          <ElectricLine orientation="horizontal" autoDelay={1.3} autoInterval={3.8} className="left-0 right-0 top-0" />
          <ElectricLine orientation="horizontal" autoDelay={2.9} autoInterval={4.2} autoReverse className="left-0 right-0 bottom-0" />
        </div>

        {/* Giant Watermark Typography */}
        <div
          aria-hidden
          className="relative mt-[16px] hidden h-[360px] w-full overflow-hidden lg:block"
        >
          <p className="font-display footer-watermark-text absolute left-[calc(50%-395px)] top-[-30px] -translate-x-1/2 text-center text-[257.303px] font-medium capitalize leading-[1.2] tracking-[-5.1461px] whitespace-nowrap">
            CARE
          </p>
          <p className="font-display footer-watermark-text absolute left-[calc(50%+329px)] top-[145px] -translate-x-1/2 text-center text-[257.303px] font-medium capitalize leading-[1.2] tracking-[-5.1461px] whitespace-nowrap">
            GUIDE
          </p>
        </div>
      </div>
    </footer>
  );
}
