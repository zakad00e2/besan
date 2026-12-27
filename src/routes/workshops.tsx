import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import workshopCorset from "@/assets/workshop-corset-studio.jpg";
import workshopsHero from "@/assets/workshops-hero-new.webp";
import workshopMiniCourse from "@/assets/workshop-mini-course.jpg";
import workshopMoodboard from "@/assets/workshop-moodboard.jpg";
import workshopPatternFoundation from "@/assets/workshop-pattern-foundation.jpg";
import { Reveal, SiteFooter, SiteNav } from "@/components/site-shell";
import { PublicSite } from "@/features/site-language/public-site";
import { useSiteLanguage } from "@/features/site-language/site-language";
import { WorkshopBookingDialog } from "@/features/workshop-booking/workshop-booking-dialog";
import {
  workshopDiscountPercent,
  workshopOptions,
  type WorkshopOption,
} from "@/features/workshop-booking/workshop-booking";
import type { SiteLocale } from "@/features/seo/site-config";
import { createSeoHead } from "@/features/seo/seo";

export const Route = createFileRoute("/workshops")({
  component: () => <WorkshopsPage locale="ar" />,
  head: () => createSeoHead("workshops", "ar"),
});

const miniCourseDays = [
  {
    title: "Day one",
    body: "We learn how to draft the base pattern from the dress form, with a focused explanation that helps you understand the foundation clearly. I also prepare a sketch catalogue so you can choose the cut we will work on together.",
  },
  {
    title: "Days two to four",
    body: "We continue with the pattern we built and move into practical fabric work. Each day introduces new steps: cutting, machine sewing, corset construction techniques, and the details needed to reach a clean final result.",
  },
];

const corsetWorkshopDetails = [
  {
    title: "All tools and materials",
    body: "",
  },
  {
    title: "Fabrics and patterns",
    body: "",
  },
  {
    title: "Step-by-step guidance throughout the workshop",
    body: "",
  },
  {
    title: "A simple end-of-day celebration for the guest of honor",
    body: "",
  },
];

const [patternFoundation, miniCourse, corsetWorkshop, moodboardWorkshop] = workshopOptions;

type BookWorkshop = (workshop: WorkshopOption) => void;

export function WorkshopsPage({ locale }: { locale: SiteLocale }) {
  return (
    <PublicSite locale={locale}>
      <WorkshopsContent />
    </PublicSite>
  );
}

function WorkshopsContent() {
  const { locale } = useSiteLanguage();
  const [selectedWorkshop, setSelectedWorkshop] = useState<WorkshopOption | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main>
        <WorkshopsHero arabic={locale === "ar"} />
        <MoodboardWorkshop onBook={setSelectedWorkshop} />
        <PatternFoundationWorkshop onBook={setSelectedWorkshop} />
        <MiniCourse onBook={setSelectedWorkshop} />
        <PrivateGathering onBook={setSelectedWorkshop} />
      </main>
      <SiteFooter />
      <WorkshopBookingDialog
        workshop={selectedWorkshop}
        onOpenChange={(open) => {
          if (!open) setSelectedWorkshop(null);
        }}
      />
    </div>
  );
}

function WorkshopsHero({ arabic }: { arabic: boolean }) {
  return (
    <section className="mx-auto max-w-[1400px] border-b border-foreground/70 px-6 pb-10 pt-16 md:px-10 md:pb-8 md:pt-24">
      <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <h1
            className={`max-w-4xl font-serif text-4xl tracking-tighter md:text-6xl ${
              arabic ? "leading-[1.15] pb-1" : "leading-[0.9]"
            }`}
          >
            {arabic ? (
              "ورش الأتيليه"
            ) : (
              <>
                ATELIER
                <br />
                WORKSHOPS
              </>
            )}
          </h1>
        </Reveal>
        <Reveal delay={120} className="mt-3 flex flex-col justify-end md:mt-0">
          <div
            className={`max-w-xl text-sm text-muted-foreground md:text-base ${arabic ? "arabic-name-title leading-5 md:leading-6" : "leading-[1.125rem] md:leading-[1.375rem]"}`}
          >
            <p>
              {arabic
                ? "ورش أتيليه متخصصة لتطوير أفكار مجموعات الأزياء وتعلّم القياسات ورسم الباترون والخياطة العملية. صُمم كل مسار لتغادري بخبرة واضحة ومفيدة قابلة للتطوير."
                : "Focused atelier workshops for developing fashion collections and learning measurements, pattern drafting, and practical sewing. Each format is built so you leave with something clear, useful, and ready to keep developing."}
            </p>
          </div>
        </Reveal>
      </div>
      <Reveal delay={180}>
        <div className="group mt-4 h-[360px] overflow-hidden md:mt-1 md:h-[560px]">
          <img
            src={workshopsHero}
            alt={
              arabic
                ? "ورشة أزياء مع مانيكانات وطاولات قص وماكينات خياطة"
                : "Fashion workshop with dress forms, cutting tables, and sewing machines"
            }
            className="workshop-image h-full w-full object-cover"
            fetchPriority="high"
          />
        </div>
      </Reveal>
    </section>
  );
}

function WorkshopBookingActions({
  workshop,
  onBook,
  price,
  priceLabel,
}: {
  workshop: WorkshopOption;
  onBook: BookWorkshop;
  price: number;
  priceLabel: string;
}) {
  const { locale } = useSiteLanguage();
  return (
    <div className="flex flex-col items-start justify-between pt-7 lg:flex-row lg:items-end lg:gap-4">
      <div>
        <p className="text-sm text-muted-foreground">{priceLabel}</p>
        <p className="mt-2 text-4xl">
          <WorkshopPrice amount={price} />
        </p>
      </div>
      <button
        type="button"
        onClick={() => onBook(workshop)}
        className={`motion-press mt-6 w-full border border-foreground bg-transparent px-8 py-4 ${locale === "ar" ? "text-sm md:text-base arabic-name-title" : "text-xs"} tracking-[0.12em] text-foreground transition-colors hover:bg-foreground hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-auto lg:mt-0 lg:shrink-0`}
      >
        {locale === "ar"
          ? workshop.id === "mini-course"
            ? "احجزي هذا الكورس"
            : workshop.id === "corset-workshop"
              ? "احجزي هذه التجربة"
              : "احجزي هذه الورشة"
          : workshop.id === "mini-course"
            ? "BOOK THIS COURSE"
            : workshop.id === "corset-workshop"
              ? "BOOK THIS EXPERIENCE"
              : "BOOK THIS WORKSHOP"}
      </button>
    </div>
  );
}

function WorkshopPrice({ amount }: { amount: number }) {
  const { locale } = useSiteLanguage();
  const ar = locale === "ar";
  const discountedAmount = (amount * (100 - workshopDiscountPercent)) / 100;

  return (
    <span dir="ltr" className={`inline-flex items-baseline gap-3 ${ar ? "font-serif" : "font-sans"}`}>
      <span className="sr-only">{ar ? "السعر بعد الخصم" : "Sale price"}</span>
      <span>{discountedAmount}₪</span>
      <span className="sr-only">{ar ? "السعر الأصلي" : "Original price"}</span>
      <del className="text-base text-muted-foreground">{amount}₪</del>
    </span>
  );
}

function PatternFoundationWorkshop({ onBook }: { onBook: BookWorkshop }) {
  const { locale } = useSiteLanguage();
  const ar = locale === "ar";
  const steps = ar
    ? [
        {
          title: "أخذ قياسات الجسم",
          detail: "كيفية أخذ قياسات بدقة وبأسلوب واضح وعملي.",
        },
        {
          title: "تشكيل القصّة على المانيكان",
          detail: "بتشتغلي على المانيكان وبتشوفي كيف بتتشكّل خطوط القصّة على الجسم قبل نقلها إلى الورق.",
        },
        {
          title: "نقل القصّة إلى الورق",
          detail: "بتنقلي الخطوط اللي حدّدتيها على المانيكان للورق، وبتحوّليها لباترون أساسي تقدري تشتغلي عليه لاحقًا.",
        },
        {
          title: "تعديل مقاس الباترون",
          detail: "كيفية تكبير وتصغير الباترون حسب المقاس المطلوب، واستخراج عدة مقاسات من نفس الباترون.",
        },
      ]
    : [
        {
          title: "Take body measurements",
          detail: "Learn how to take accurate measurements in a clear, practical way.",
        },
        {
          title: "Shape the design on a dress form",
          detail: "Work on the dress form to see how the design lines follow the shape of the body before you transfer them to paper.",
        },
        {
          title: "Transfer the design to paper",
          detail: "Trace the lines from the dress form onto paper to create a basic pattern you can work from later.",
        },
        {
          title: "Grade the pattern",
          detail: "Learn how to grade the pattern up or down to the desired size and create multiple sizes from the same base pattern.",
        },
      ];
  return (
    <section className="mx-auto max-w-[1400px] px-6 pb-20 pt-10 md:px-10 md:pb-28 md:pt-14">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-[0.95fr_1.05fr] md:gap-20">
        <Reveal>
          <div className="sticky top-8">
            <div className="group relative min-h-[420px] overflow-hidden px-6 py-8 text-background md:min-h-[580px] md:px-8 md:py-10">
              <img
                src={workshopPatternFoundation}
                alt=""
                aria-hidden="true"
                className="workshop-image editorial-image absolute inset-0 h-full w-full object-cover"
              />
              <div className="editorial-overlay absolute inset-0 bg-foreground/55 group-hover:opacity-70" />
              <div className="relative flex min-h-[356px] flex-col justify-end md:min-h-[500px]">
                <p className="text-xs tracking-[0.22em] text-background/80">
                  {ar ? "الورشة الأساسية" : "WORKSHOP 02"}
                </p>
                <h2
                  className={`font-serif text-4xl leading-[0.8] tracking-tighter md:text-6xl ${ar ? "mt-4" : "mt-2"}`}
                >
                  {ar ? (
                    "أساسيات الباترون"
                  ) : (
                    <>
                      Pattern
                      <br />
                      foundation
                    </>
                  )}
                </h2>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="flex h-full flex-col justify-between">
          <div>
            <Reveal>
              <article>
                <h3
                  className={`${ar ? "text-3xl md:text-4xl arabic-ui-heading" : "font-serif text-4xl md:text-5xl"} leading-none tracking-tighter`}
                >
                  {ar ? "الورشة الأساسية" : "Second workshop"}
                </h3>
                <ul className={`mt-5 space-y-3 text-base text-muted-foreground ${ar ? "leading-6" : "leading-[1.375rem]"}`}>
                  {steps.map(({ title, detail }) => (
                    <li key={title} className="flex gap-4">
                      <span aria-hidden="true" className="mt-3 h-px w-5 shrink-0 bg-foreground/60" />
                      <div>
                        <p className={ar ? "font-medium text-foreground" : "text-sm font-medium text-foreground"}>
                          {title}
                        </p>
                        <p>{detail}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className={`mt-5 max-w-2xl text-base text-muted-foreground ${ar ? "leading-6" : "leading-[1.375rem]"}`}>
                  {ar
                    ? "بتطلعي من الورشة ومعك الباترون الورقي اللي عملتيه، وبتقدري ترجعي له كنقطة بداية لتجربة قصّات جديدة."
                    : "You’ll leave with the paper pattern you made and can use it as a starting point for future designs."}
                </p>
              </article>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <WorkshopBookingActions
              workshop={patternFoundation}
              onBook={onBook}
              price={550}
              priceLabel={ar ? "سعر الورشة" : "Workshop price"}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function MiniCourse({ onBook }: { onBook: BookWorkshop }) {
  const { locale } = useSiteLanguage();
  const ar = locale === "ar";
  const days = ar
    ? [
        {
          title: "اليوم الأول",
          body: "نتعلم رسم الباترون الأساسي على المانيكان مع شرح مركز يساعدك على فهم الأساس بوضوح، ثم تختارين القصة التي سنعمل عليها.",
        },
        {
          title: "من اليوم الثاني إلى الرابع",
          body: "نكمل الباترون الذي أنشأناه وننتقل إلى العمل العملي بالقماش: القص والخياطة بالماكينة وتقنيات الكورسيه والتفاصيل النهائية.",
        },
      ]
    : miniCourseDays;
  return (
    <section className="border-y border-foreground/70 bg-accent/25">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 py-20 md:grid-cols-[0.95fr_1.05fr] md:px-10 md:py-28">
        <Reveal>
          <div className="group relative min-h-[420px] overflow-hidden px-6 py-8 text-background md:min-h-[580px] md:px-8 md:py-10">
            <img
              src={workshopMiniCourse}
              alt=""
              aria-hidden="true"
              className="workshop-image editorial-image absolute inset-0 h-full w-full object-cover"
            />
            <div className="editorial-overlay absolute inset-0 bg-foreground/55 group-hover:opacity-70" />
            <div className="relative flex min-h-[356px] flex-col justify-end md:min-h-[500px]">
              <p className="text-xs tracking-[0.22em] text-background/80">
                {ar ? "كورس خاص" : "COURSE 03"}
              </p>
              <h2 className="mt-2 font-serif text-4xl leading-[0.8] tracking-tighter md:text-6xl">
                {ar ? (
                  "بناء الكورسيه"
                ) : (
                  <>
                    Corset
                    <br />
                    Construction
                  </>
                )}
              </h2>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} as="section" className="h-full">
          <div className="flex h-full flex-col justify-between">
            <div className="space-y-5">
              <h3
                className={`${ar ? "text-3xl md:text-4xl arabic-ui-heading" : "font-serif text-4xl md:text-5xl"} leading-none tracking-tighter`}
              >
                {ar ? "الكورسيه من الصفر" : "Corset from Scratch"}
              </h3>
              <p className={`text-base text-muted-foreground ${ar ? "leading-7" : "leading-[1.625rem]"}`}>
                {ar
                  ? "هذا كورس خاص ومكثّف يمنحك الاستفادة الكاملة. نبني الأساس أولًا، ثم ننتقل إلى العمل العملي بالقماش وتفاصيل الكورسيه النهائية."
                  : "This is a private, concentrated course designed to make sure you get the full benefit. We build the foundation first, then continue into practical fabric work and corset finishing details."}
              </p>
              <div className="space-y-6">
                {days.map((day) => (
                  <article key={day.title}>
                    <h3
                      className={`tracking-tighter ${ar ? "text-lg md:text-xl arabic-ui-heading" : "text-xl md:text-2xl font-serif font-medium"}`}
                    >
                      {day.title}
                    </h3>
                    <p className={`mt-3 text-base text-muted-foreground ${ar ? "leading-7" : "leading-[1.625rem]"}`}>
                      {day.body}
                    </p>
                  </article>
                ))}
              </div>
            </div>
            <WorkshopBookingActions
              workshop={miniCourse}
              onBook={onBook}
              price={2700}
              priceLabel={ar ? "سعر الكورس" : "Course price"}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function MoodboardWorkshop({ onBook }: { onBook: BookWorkshop }) {
  const { locale } = useSiteLanguage();
  const ar = locale === "ar";
  const takeaways = ar
    ? [
        "كراسة عمل خاصة تتضمن جميع الخطوات والملاحظات.",
        "لوحة إلهام من تنفيذكِ الخاص.",
        "أساس بصري وإبداعي يمكنكِ الاعتماد عليه لتطوير مجموعة أزياء مستقبلية.",
      ]
    : [
        "A workbook with all the steps and notes.",
        "A moodboard you created yourself.",
        "A visual and creative foundation for developing a future fashion collection.",
      ];

  return (
    <section id="moodboard-workshop" aria-labelledby="moodboard-workshop-title" className="border-b border-foreground/70">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 pb-20 pt-10 md:grid-cols-[0.95fr_1.05fr] md:gap-16 md:px-10 md:pb-28 md:pt-14">
        <Reveal>
          <div className="group relative aspect-square overflow-hidden">
            <img
              src={workshopMoodboard}
              alt={
                ar
                  ? "لوحة إلهام للأزياء تضم رسومات أولية وعينات أقمشة ولوحة ألوان"
                  : "Fashion moodboard with garment sketches, fabric swatches, and a color palette"
              }
              className="workshop-image editorial-image h-full w-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-foreground/90 via-foreground/65 via-45% to-transparent" />
            <div className="absolute inset-x-0 bottom-0 px-6 pb-8 text-background md:px-8 md:pb-10">
              <p className={`text-xs ${ar ? "" : "uppercase tracking-[0.22em]"}`}>
                {ar ? "ألوان وخامات وأفكار" : "Color, texture & ideas"}
              </p>
              <h2
                id="moodboard-workshop-title"
                className={`mt-2 font-serif text-4xl tracking-tighter md:text-6xl ${ar ? "leading-tight" : "leading-none"}`}
              >
                {ar ? "ورشة لوحة الإلهام" : moodboardWorkshop.name}
              </h2>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="flex h-full flex-col">
          <h3
            className={`${ar ? "text-3xl md:text-4xl arabic-ui-heading" : "font-serif text-4xl md:text-5xl"} leading-none tracking-tighter`}
          >
            {ar ? "من الإلهام إلى مجموعة أزياء" : "From Inspiration to Collection"}
          </h3>

          {ar ? (
            <p className="mt-5 text-base leading-7 text-muted-foreground">
              ورشة عملية وإبداعية نتعلّم فيها كيف نحوّل الأفكار والإلهام إلى رؤية واضحة وهوية بصرية متكاملة لمجموعة أزياء.
              نتعرّف على لوحة الإلهام وأهميتها في تصميم الأزياء، ونتعلّم كيف نجمع المراجع البصرية ونختار الألوان والخامات والملامس وننسّقها لتعكس فكرة المجموعة وشخصيتها.
              ومن خلال تمارين عملية في الرسم وإعداد الاسكتشات، تطوّرين أفكاركِ وتحوّلينها إلى تصاميم واضحة.
            </p>
          ) : (
            <div className="mt-4 space-y-2 text-base leading-[1.625rem] text-muted-foreground">
              <p>
                A hands-on workshop where you’ll turn your ideas and inspiration into a clear vision and a cohesive visual identity for a fashion collection.
              </p>
              <p>
                Explore how moodboards are used in fashion design. Learn to gather visual references, choose colors, materials, and textures, and bring them together to express your collection’s concept and character.
              </p>
              <p>
                Through hands-on drawing and sketching exercises, you’ll develop your ideas into clear designs.
              </p>
            </div>
          )}

          <h3 className={ar ? "mt-6 text-lg arabic-ui-heading" : "mt-4 font-sans text-base font-medium text-black"}>
            {ar ? "ماذا ستحصلين عليه في نهاية الورشة؟" : "What you’ll take home"}
          </h3>
          <ul className={`mt-2 list-disc space-y-1 ps-5 text-base text-muted-foreground ${ar ? "leading-7" : "leading-[1.625rem]"}`}>
            {takeaways.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className={`text-base text-muted-foreground ${ar ? "mt-4 leading-7" : "mt-3 leading-[1.625rem]"}`}>
            {ar
              ? "الهدف أن تتعلّمي كيف تفكّرين كمصمّمة، من الفكرة الأولى وحتى بناء مجموعة أزياء متكاملة."
              : "The goal is to learn to think like a designer, from forming your first idea to building a cohesive collection."}
          </p>

          <div className="mt-auto">
            <WorkshopBookingActions
              workshop={moodboardWorkshop}
              onBook={onBook}
              price={500}
              priceLabel={ar ? "سعر الورشة" : "Workshop price"}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PrivateGathering({ onBook }: { onBook: BookWorkshop }) {
  const { locale } = useSiteLanguage();
  const ar = locale === "ar";
  const includes = ar
    ? [
        "جميع الأدوات والخامات.",
        "الأقمشة والـ Patterns.",
        "الإرشاد خطوة بخطوة طوال الورشة.",
        "احتفال بسيط في نهاية اليوم احتفالاً بصاحبة المناسبة.",
      ]
    : corsetWorkshopDetails.map((detail) => detail.title);
  return (
    <section id="booking">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 py-20 md:grid-cols-[0.95fr_1.05fr] md:px-10 md:py-28">
        <Reveal>
          <div className="group relative min-h-[420px] overflow-hidden text-background md:min-h-[580px]">
            <img
              src={workshopCorset}
              alt={
                ar
                  ? "مانيكانات كورسيه مصطفة في الأتيليه"
                  : "Corset dress forms lined up in an atelier"
              }
              className="workshop-image editorial-image absolute inset-0 h-full w-full object-cover"
            />
            <div className="editorial-overlay absolute inset-0 bg-foreground/35 group-hover:opacity-40" />
            <div className="relative flex min-h-[420px] items-end p-6 md:min-h-[580px] md:p-8">
              <div className="w-full">
                <p className="text-xs tracking-[0.24em] text-background/80">
                  {ar ? "تجربة تهدى" : "GIFT EXPERIENCE"}
                </p>
                <h2 className="mt-2 font-serif text-4xl leading-[0.8] tracking-tighter md:text-6xl">
                  {ar ? "ورشة هدية" : "Gift Workshop"}
                </h2>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} as="section" className="h-full">
          <div className="flex h-full flex-col justify-between">
            <div>
              <h3
                className={`${ar ? "text-3xl md:text-4xl arabic-ui-heading" : "font-serif text-4xl md:text-5xl"} leading-none tracking-tighter`}
              >
                {ar ? "اصنعي لها ذكرى" : "Gift Workshop"}
              </h3>
              <div className={`mt-4 max-w-2xl text-base text-muted-foreground ${ar ? "space-y-2 leading-6" : "space-y-3 leading-[1.375rem]"}`}>
                <p>
                  {ar
                    ? "قدّمي لصاحبتك تجربة مختلفة لا تُنسى."
                    : "Give her an unforgettable experience."}
                </p>
                <p>
                  {ar
                    ? "ورشة خاصة مصممة لتكون هدية مميزة، تجمع بين التعلّم والوقت الجميل معًا."
                    : "A private workshop designed as a special gift — learning and quality time together."}
                </p>
                <p>
                  {ar
                    ? "خلال حوالي 4 ساعات، ستتعلّم كل مشاركة كيفية خياطة كورسيه كامل من البداية حتى النهاية، وبإشراف كامل. وفي نهاية الورشة ستغادر كل واحدة ومعها الكورسيه الذي صنعته بنفسها."
                    : "Over about four hours, each participant learns to sew a complete corset from start to finish, with full guidance. Everyone leaves with the corset they made themselves."}
                </p>
              </div>
              <div className={ar ? "mt-7" : "mt-8"}>
                <p className={`text-sm text-muted-foreground ${ar ? "text-right" : ""}`}>
                  {ar ? "يشمل الاشتراك:" : "What's included:"}
                </p>
                <div className={`${ar ? "mt-3 space-y-2.5" : "mt-3 space-y-3"}`}>
                  {includes.map((item, index) => (
                    <article key={item} className="flex items-baseline gap-4">
                      <p className="shrink-0 text-sm tracking-[0.22em] text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <p
                        className={`text-base text-muted-foreground ${ar ? "text-right leading-6" : "leading-[1.625rem]"}`}
                      >
                        {item}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
            <WorkshopBookingActions
              workshop={corsetWorkshop}
              onBook={onBook}
              price={850}
              priceLabel={ar ? "سعر المشاركة للفرد" : "Price per participant"}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
