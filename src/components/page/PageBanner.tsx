import { Reveal } from "@/components/Reveal";
import { asset } from "@/lib/asset";

type Props = {
  kicker?: string;
  title: string;
  lead?: string;
};

export function PageBanner({ kicker, title, lead }: Props) {
  return (
    <div className="page-banner relative overflow-hidden bg-[#2a2a2a] text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage:
            `url(${asset("/assets/slider/ddocsign-slider.jpg")})`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/55 to-black/70" />
      <div className="container-ddoc relative py-14 text-center md:py-20">
        <Reveal delay={40}>
          <div className="mx-auto mb-5 h-10 w-px bg-brand" />
        </Reveal>
        <Reveal delay={100}>
          <div className="mx-auto mb-4 h-2 w-2 rounded-full bg-brand" />
        </Reveal>
        {kicker ? (
          <Reveal delay={140}>
            <p className="mb-2 text-[12px] font-medium uppercase tracking-[2px] text-white/70">
              {kicker}
            </p>
          </Reveal>
        ) : null}
        <Reveal delay={200}>
          <h1 className="mx-auto max-w-4xl text-[28px] font-semibold leading-tight md:text-[40px]">
            {title}
          </h1>
        </Reveal>
        {lead ? (
          <Reveal delay={280}>
            <p className="mx-auto mt-5 max-w-3xl text-[15px] leading-relaxed text-white/90 md:text-[16px]">
              {lead}
            </p>
          </Reveal>
        ) : null}
      </div>
    </div>
  );
}
