import { contactUrl } from "@/data/navigation";

/** Invitation to get in touch, below the projects. */
export function ContactBanner() {
  return (
    <section aria-labelledby="contact-heading" className="dark-grid border-t-[3px] border-yellow">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start gap-8 px-5 py-14 md:px-8 md:py-16 min-[901px]:flex-row min-[901px]:items-center min-[901px]:justify-between min-[901px]:gap-14">
        <div className="max-w-[760px]">
          <h2
            id="contact-heading"
            className="font-display text-[clamp(26px,3vw,36px)] leading-[1.15] font-black tracking-[-0.02em] text-balance"
          >
            See how we can transform your documentation
          </h2>
          <p className="mt-4 leading-[1.75] text-slate-300">
            Schedule a portfolio review session to explore case studies most relevant to your
            industry and challenges. Get detailed ROI projections and implementation timelines based
            on proven success patterns from similar organizations.
          </p>
        </div>
        <a
          href={contactUrl}
          className="group inline-flex min-h-12 shrink-0 items-center gap-2 bg-yellow px-6 font-semibold text-ink transition-colors hover:bg-white"
        >
          Contact us
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>
    </section>
  );
}
