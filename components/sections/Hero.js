import { heroStats } from '@/data/content';

function Stats({ className }: { className: string }) {
  return (
    <dl className={`grid-cols-3 divide-x divide-line ${className}`}>
      {heroStats.map(([v, l]) => (
        <div key={l} className="text-center">
          <dt className="font-bold md:text-2xl">{v}</dt>
          <dd className="text-[9px] tracking-[.18em] text-mute md:text-xs">{l}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function Hero() {
  return (
    <section className="relative flex h-svh min-h-[660px] flex-col pt-16">
      <div className="mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col md:max-w-none md:justify-center">
        {/* خلفية الأنيميشن */}
        <div className="relative min-h-[200px] flex-1 overflow-hidden bg-[#08080c] md:absolute md:inset-x-0 md:bottom-0 md:top-16 md:min-h-0">
          <iframe
            src="/prism.html"
            title="WAHM animated background"
            aria-hidden="true"
            tabIndex={-1}
            className="pointer-events-none absolute inset-0 h-full w-full border-0"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-bg to-transparent md:hidden" />
        </div>

        <div className="px-5 pb-5 pt-4 text-center md:relative md:z-10 md:mx-auto md:w-full md:max-w-6xl md:px-8 md:pb-24 md:text-left">
          <div className="md:max-w-[46%]">
            <p className="fade-up text-[10px] tracking-[.25em] text-mute md:text-xs">WAHM | VFX · CGI · MOTION · FILM</p>
            <h1 className="fade-up d1 mt-2 text-[1.85rem] font-bold leading-[1.1] md:mt-6 md:text-[clamp(2rem,3.2vw,3.25rem)]">
              The eye sees what is there. <span className="grad-text md:block">Wahm perceives what isn’t.</span>
            </h1>
            <p className="fade-up d2 mt-2 text-sm text-mute md:mt-6 md:text-lg">We create what doesn’t exist.</p>
            <Stats className="fade-up d3 mt-4 grid border-y border-line py-2.5 md:hidden" />
            <div className="fade-up d4 mt-4 grid grid-cols-2 gap-3 md:mt-6 md:flex md:gap-4">
              <a href="#work" className="btn-p sweep relative overflow-hidden md:px-12">View work ↓</a>
              <a href="#contact" className="btn-o md:hidden">Start a project</a>
              <a href="#reel" className="btn-o hidden md:inline-flex md:items-center md:px-9">Showreel ▶</a>
            </div>
          </div>
        </div>
      </div>
      <Stats className="relative z-10 hidden border-t border-line py-6 md:grid" />
    </section>
  );
}
