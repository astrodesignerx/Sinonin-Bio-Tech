import type { Metadata } from "next";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  CheckSquare,
  CurrencyEur,
  Desktop,
  DownloadSimple,
  Handshake,
  Key,
  Leaf,
  Lightbulb,
  LockSimple,
  MagicWand,
} from "@phosphor-icons/react/ssr";
import { seoMetadata } from "@/lib/meta";
import { SINOTAM_FORMS_ENDPOINT } from "@/lib/config";
import { CARD, CARD_SURFACE } from "@/components/ui/card";
import LeadForm from "@/components/forms/lead-form";
import Magnetic from "@/components/ui/magnetic";
import Reveal from "@/components/ui/reveal";
import SectionHeader from "@/components/ui/section-header";
import Screenshot from "@/components/sinotam/screenshot";
import YouTubeEmbed from "@/components/ui/youtube-embed";

/*
  The SinoTam product page, built from the partner deck (Content/
  SinoTam-Formulation-Tool.pdf). After the hero comes the 30-second demo video,
  then the deck's order: benefits, live checks, a worked recipe, special diets,
  privacy, then the founding-partner offer, which is where every "partner" CTA
  on the page points.

  Each screenshot appears once. The deck shows the Check panel twice (cover and
  slide 3); here it leads the hero, and the live-checks section shows the
  recipe editor instead, which is where those checks surface while you work.
*/

type Item = { title: string; body: string };
type Step = Item & { step: string; issues: string; cost: string };

/* Icons by position, matching the order of the copy arrays in en.json. */
const DOES_ICONS = [CheckSquare, MagicWand, CurrencyEur] as const;
const TRUST_ICONS = [Lightbulb, Leaf, LockSimple] as const;
const PRIVACY_ICONS = [Desktop, DownloadSimple, Key] as const;

/* "#SinoTam - #petfood #formulation in 30 seconds", on the company's own
   YouTube channel (@SinoninBiotech). The poster is its thumbnail, self-hosted. */
const DEMO_VIDEO_ID = "UI2J9EVwTaM";

const LABEL = "font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted";
const BADGE = "flex h-11 w-11 shrink-0 items-center justify-center rounded-full";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pageMeta.sinotam" });
  return seoMetadata({
    path: "/sinotam",
    title: t("title"),
    description: t("description"),
    image: "/images/sinotam/og.png",
  });
}

export default async function SinoTamPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <SinoTamContent />;
}

function SinoTamContent() {
  const t = useTranslations("sinotamPage");
  const does = t.raw("does") as Item[];
  const trust = t.raw("trust") as Item[];
  const checks = t.raw("checks") as Item[];
  const steps = t.raw("steps") as Step[];
  const diets = t.raw("diets") as Item[];
  const privacy = t.raw("privacy") as Item[];

  return (
    <>
      {/* Hero: the product lockup and promise, with the Check panel beside it. */}
      <section className="mx-auto max-w-7xl px-4 pt-12 pb-20 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-6">
            <div className="flex items-center gap-4">
              {/* Decorative: the product name sits right beside it as text. */}
              <Image
                src="/images/sinotam/icon.webp"
                alt=""
                width={64}
                height={64}
                priority
                className="h-16 w-16 drop-shadow-[0_2px_6px_rgba(16,31,56,0.14)]"
              />
              <div>
                <p className="font-display text-2xl font-semibold tracking-tight">
                  {t("name")}
                </p>
                <p className={LABEL}>{t("maker")}</p>
              </div>
            </div>
            <h1 className="heading-page mt-8">{t("title")}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted">
              {t("tagline")}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#partner"
                  className="inline-flex items-center gap-2 rounded-full bg-leaf px-6 py-3 text-sm font-semibold text-white transition motion-press hover:bg-forest active:translate-y-px"
                >
                  {t("ctaPrimary")}
                  <ArrowRight size={16} weight="bold" />
                </a>
              </Magnetic>
              <a
                href="#video"
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition motion-press hover:border-ink/40 active:translate-y-px"
              >
                {t("ctaSecondary")}
                <ArrowDown size={16} weight="bold" />
              </a>
            </div>
          </Reveal>

          <Reveal order={1} className="lg:col-span-6">
            <Screenshot
              src="/images/sinotam/check.webp"
              alt={t("heroImageAlt")}
              width={1622}
              height={1460}
              sizes="(max-width: 1024px) 100vw, 600px"
              priority
            />
          </Reveal>
        </div>
      </section>

      {/*
        The demo video, where "See it in action" lands. A mist band, which also
        keeps the hero and the Why section from running together on paper. It
        sits in the same white frame as the screenshots.
      */}
      <section id="video" className="scroll-mt-28 bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <SectionHeader
            eyebrow={t("videoEyebrow")}
            title={t("videoTitle")}
            intro={t("videoIntro")}
          />

          <Reveal order={1} className="mx-auto mt-12 max-w-5xl">
            <div className="rounded-2xl border border-line bg-white p-2 shadow-card sm:p-3">
              <YouTubeEmbed
                videoId={DEMO_VIDEO_ID}
                title={t("videoTitle")}
                poster="/images/sinotam/video-poster.webp"
                playLabel={t("videoPlay")}
                sizes="(max-width: 1024px) 100vw, 1000px"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <p className="text-xs leading-relaxed text-ink-muted">{t("videoNote")}</p>
              <a
                href={`https://www.youtube.com/watch?v=${DEMO_VIDEO_ID}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-leaf transition motion-press hover:text-forest"
              >
                {t("videoWatch")}
                <ArrowUpRight size={14} weight="bold" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/*
        Why SinoTam. The deck splits its six claims into two rows, what the
        tool does and why to trust it, and tells them apart by colour. Same
        here: white cards for the features, forest for the trust row.
      */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <SectionHeader eyebrow={t("whyEyebrow")} title={t("whyTitle")} />

        <h3 className={`${LABEL} mt-12`}>{t("doesLabel")}</h3>
        <ul className="reveal-stagger mt-4 grid gap-5 md:grid-cols-3">
          {does.map((item, i) => {
            const Icon = DOES_ICONS[i];
            return (
              <li key={item.title} className={`${CARD} p-7`}>
                <span className={`${BADGE} bg-mist text-leaf`}>
                  <Icon size={20} />
                </span>
                <h4 className="mt-5 font-display text-xl font-semibold tracking-tight">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </li>
            );
          })}
        </ul>

        <h3 className={`${LABEL} mt-10`}>{t("trustLabel")}</h3>
        <ul className="reveal-stagger mt-4 grid gap-5 md:grid-cols-3">
          {trust.map((item, i) => {
            const Icon = TRUST_ICONS[i];
            return (
              <li
                key={item.title}
                className={`${CARD_SURFACE} border border-forest bg-forest p-7 text-paper`}
              >
                <span className={`${BADGE} bg-white/10 text-leaf-on-dark`}>
                  <Icon size={20} />
                </span>
                <h4 className="mt-5 font-display text-xl font-semibold tracking-tight">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-paper/75">
                  {item.body}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Live checks: the deck's "strongest edge", as numbered rows. */}
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <SectionHeader eyebrow={t("checksEyebrow")} title={t("checksTitle")} />

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
            <ol className="reveal-stagger divide-y divide-ink/10 border-y border-ink/10 lg:col-span-7">
              {checks.map((item, i) => (
                <li key={item.title} className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-6">
                  <p className="font-mono text-sm text-leaf sm:col-span-2">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl font-semibold tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <Reveal order={1} className="lg:col-span-5">
              {/* Sticks while the rows scroll past, so the picture stays
                  beside the claims it illustrates. */}
              <figure className="lg:sticky lg:top-28">
                <Screenshot
                  src="/images/sinotam/recipe.webp"
                  alt={t("checksImageAlt")}
                  width={1049}
                  height={1453}
                  sizes="(max-width: 1024px) 100vw, 480px"
                />
                <figcaption className="mt-3 text-xs leading-relaxed text-ink-muted">
                  {t("checksCaption")}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Worked example: three versions of one recipe, then the Suggest result. */}
      <section
        id="example"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
      >
        <SectionHeader
          eyebrow={t("exampleEyebrow")}
          title={t("exampleTitle")}
          intro={t("exampleIntro")}
        />

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <ol className="reveal-stagger space-y-4">
              {steps.map((step, i) => {
                const last = i === steps.length - 1;
                return (
                  <li
                    key={step.step}
                    className={`${CARD} grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-3 p-5 sm:grid-cols-[auto_1fr_auto] sm:p-6`}
                  >
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full font-display text-base font-semibold ${
                        last ? "bg-leaf text-paper" : "bg-mist text-ink"
                      }`}
                    >
                      {step.step}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-semibold tracking-tight sm:text-xl">
                        {step.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-ink-muted">{step.body}</p>
                    </div>
                    {/* Under the title on phones, its own column from `sm`. */}
                    <div className="col-start-2 flex items-baseline gap-3 sm:col-start-auto sm:block sm:text-right">
                      <p
                        className={`font-display text-lg font-semibold tracking-tight sm:text-xl ${
                          last ? "text-leaf" : "text-ink"
                        }`}
                      >
                        {step.issues}
                      </p>
                      <p className="font-mono text-sm text-ink-muted sm:mt-0.5">
                        {step.cost}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
            <Reveal>
              <p className="mt-8 font-display text-xl font-semibold tracking-tight text-leaf">
                {t("exampleSaving")}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {t("exampleNoData")}
              </p>
            </Reveal>
          </div>

          <Reveal order={1} className="lg:col-span-5 lg:col-start-8">
            <Screenshot
              src="/images/sinotam/suggest.webp"
              alt={t("exampleImageAlt")}
              width={1004}
              height={1376}
              sizes="(max-width: 1024px) 100vw, 480px"
            />
          </Reveal>
        </div>
      </section>

      {/* Special diets. Picture on the left this time, so the page alternates. */}
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <SectionHeader eyebrow={t("dietsEyebrow")} title={t("dietsTitle")} />

          <div className="mt-12 grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
            <ul className="reveal-stagger space-y-6 lg:col-span-5 lg:col-start-8 lg:row-start-1">
              {diets.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <CheckCircle
                    size={20}
                    weight="fill"
                    className="mt-1 shrink-0 text-leaf"
                  />
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <Reveal order={1} className="lg:col-span-6 lg:col-start-1 lg:row-start-1">
              <Screenshot
                src="/images/sinotam/diet-checks.webp"
                alt={t("dietsImageAlt")}
                width={1484}
                height={1348}
                sizes="(max-width: 1024px) 100vw, 600px"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Privacy. */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 sm:pt-24 lg:px-8">
        <Reveal>
          <div className="grid gap-10 rounded-2xl bg-forest p-8 text-paper sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <h2 className="heading-section">{t("privacyTitle")}</h2>
              <p className="mt-4 text-sm leading-relaxed text-paper/70">
                {t("privacyNote")}
              </p>
            </div>
            <ul className="space-y-6 lg:col-span-5 lg:col-start-8">
              {privacy.map((item, i) => {
                const Icon = PRIVACY_ICONS[i];
                return (
                  <li key={item.title} className="flex items-start gap-4">
                    <span className={`${BADGE} bg-white/10 text-leaf-on-dark`}>
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-tight">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-paper/75">
                        {item.body}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Founding partners: the offer, the ask, and the request form. */}
      <section
        id="partner"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 pt-20 pb-24 sm:px-6 sm:pt-24 sm:pb-32 lg:px-8"
      >
        <SectionHeader
          eyebrow={t("partnerEyebrow")}
          title={t("partnerTitle")}
          intro={t("partnerIntro")}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <ul className="reveal-stagger space-y-6 lg:col-span-5">
            <li className={`${CARD} p-7`}>
              <span className={`${BADGE} bg-mist text-leaf`}>
                <Key size={20} />
              </span>
              <h3 className="heading-sub mt-5">{t("offerTitle")}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink">{t("offerBody")}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {t("offerNote")}
              </p>
            </li>
            <li className={`${CARD} p-7`}>
              <span className={`${BADGE} bg-mist text-leaf`}>
                <Handshake size={20} />
              </span>
              <h3 className="heading-sub mt-5">{t("askTitle")}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink">{t("askBody")}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {t("askNote")}
              </p>
            </li>
          </ul>

          <Reveal order={1} className="lg:col-span-7">
            <div className={`${CARD} p-7 sm:p-8`}>
              <h3 className="heading-sub">{t("formTitle")}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                {t("formBody")}
              </p>
              <div className="mt-6">
                <LeadForm
                  variant="partner"
                  subject="SinoTam founding partner request"
                  endpoint={SINOTAM_FORMS_ENDPOINT}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
