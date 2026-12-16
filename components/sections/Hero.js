import { heroStats } from '@/data/content';

export default function Hero() {
  return (
    <section className="relative flex h-svh min-h-[660px] flex-col pt-16 md:min-h-0 md:overflow-hidden">
      <div className="mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col md:max-w-none md:justify-end">
        {/* خلفية الأنيميشن | موبايل: فوق الكلام | ديسكتوب: بتملى الشاشة تحت الـ nav */}
        <div className="relative min-h-[200px] flex-1 overflow-hidden bg-[#08080c] md:absolute md:inset-x-0 md:bottom-0 md:top-16 md:min-h-0 md:flex-none">
          <iframe
            src="/prism.html"
            title="WAHM animated background"
            aria-hidden="true"
            tabIndex={-1}
            className="pointer-events-none absolute inset-0 h-full w-full border-0"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-bg to-transparent md:h-3/5 md:via-bg/60" />
        </div>

        <div className="px-5 pb-5 pt-4 text-center md:relative md:z-10 md:mx-auto md:w-full md:max-w-3xl">
          <p className="fade-up text-[10px] tracking-[.25em] text-mute">WAHM | VFX · CGI · MOTION · FILM</p>
          <h1 className="fade-up d1 mt-2 text-[1.85rem] font-bold leading-[1.1] md:text-[clamp(2rem,6vh,3rem)]">
            The eye sees what is there. <span className="grad-text">Wahm perceives what isn’t.</span>
          </h1>
          <p className="fade-up d2 mt-2 text-sm text-mute">We create what doesn’t exist.</p>
          <dl className="fade-up d3 mt-4 grid grid-cols-3 divide-x divide-line border-y border-line py-2.5">
            {heroStats.map(([v, l]) => (
              <div key={l}>
                <dt className="font-bold">{v}</dt>
                <dd className="text-[9px] tracking-[.18em] text-mute">{l}</dd>
              </div>
            ))}
          </dl>
          <div className="fade-up d4 mt-4 grid grid-cols-2 gap-3">
            <a href="#work" className="btn-p sweep relative overflow-hidden">View work ↓</a>
            <a href="#contact" className="btn-o">Start a project</a>
          </div>
        </div>
      </div>
    </section>
  );
}
