export function LogoBar() {
  return (
    <section
      className="relative flex w-full items-center justify-center overflow-hidden bg-[#0b0a0a] py-[27px]"
      style={{ marginTop: 100 }}
      data-node-id="64:707"
      aria-label="Trusted partners"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/assets/logos-backdrop.png"
          alt=""
          className="absolute left-0 top-[16.67%] h-[66.67%] w-full max-w-none object-cover"
        />
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-center gap-[40px] px-[24px]">
        <div className="relative h-[27px] w-[147px] shrink-0">
          <img
            src="/assets/logo-active-capital.svg"
            alt="Active Capital"
            className="size-full object-contain"
          />
        </div>

        <div className="relative h-[35px] w-[132px] shrink-0 overflow-hidden">
          <img
            src="/assets/logo-2-mark.svg"
            alt=""
            className="absolute left-[3.03%] top-[8.57%] h-[81.4%] w-[14.18%]"
          />
          <img
            src="/assets/logo-2-type.svg"
            alt="Logoipsum"
            className="absolute left-[22.14%] top-[34.29%] h-[30.18%] w-[74.34%]"
          />
        </div>

        <div className="relative h-[19px] w-[152px] shrink-0 overflow-hidden">
          <img
            src="/assets/logo-3-type.svg"
            alt="Logoipsum"
            className="absolute left-[0.99%] top-[13.08%] h-[74.16%] w-[98.01%]"
          />
        </div>

        <div className="relative h-[30px] w-[140px] shrink-0">
          <img
            src="/assets/logo-4.svg"
            alt="Logoipsum"
            className="size-full object-contain"
          />
        </div>

        <div className="relative h-[22px] w-[139px] shrink-0 overflow-hidden">
          <div
            className="absolute inset-[0_0.26%_0.73%_0]"
            style={{
              WebkitMaskImage: 'url("/assets/logo-converge-mask.svg")',
              maskImage: 'url("/assets/logo-converge-mask.svg")',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskSize: '138.637px 21.84px',
              maskSize: '138.637px 21.84px',
            }}
          >
            <img
              src="/assets/logo-converge.svg"
              alt="Converge"
              className="size-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
