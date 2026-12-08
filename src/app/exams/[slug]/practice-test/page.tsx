import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExamCategoriesCard, ExamFactsCard, ExamPageShell } from "@/components/exams/exam-page-shell";
import { RelatedGuides } from "@/components/exams/related-guides";
import { Markdown } from "@/components/markdown";
import { FaqJsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { CDL_PRACTICE_COPY, CDL_PRACTICE_FAQ } from "@/content/cdl-guides";
import { EPA_608_PRACTICE_COPY, EPA_608_PRACTICE_FAQ } from "@/content/exam-guides";
import { FREE_LIMITS } from "@/lib/entitlements";
import { examMetadata } from "@/lib/content/metadata";
import { getPublishedExamBySlug } from "@/lib/content/exams";

export async function generateMetadata({ params }: PageProps<"/exams/[slug]/practice-test">): Promise<Metadata> {
  const { slug } = await params;
  const exam = await getPublishedExamBySlug(slug);
  if (!exam) return {};
  const isCdl = exam.slug === "cdl";
  const isEpa = exam.slug === "epa-608";
  return examMetadata(exam, {
    path: `/exams/${exam.slug}/practice-test`,
    title: isCdl
      ? "CDL General Knowledge Practice Test — 50 Questions, 40 to Pass"
      : isEpa
        ? "EPA 608 Practice Test — Free Questions, 18 of 25"
        : `Free ${exam.shortTitle} Practice Test — ${exam._count.questions} Questions with Answers`,
    description: isCdl
      ? "A CDL general knowledge practice test is usually 50 questions, and 40 correct passes, so you can miss 10. Free original questions. The scored test is at your state office."
      : isEpa
        ? "EPA 608 practice test: 25 questions a section, 18 correct to pass. epa 608 certification is Core plus each type, 18 of 25 on every section. A score here does not print the card."
        : `Take a free ${exam.title} practice test online. ${exam._count.questions} original questions with detailed explanations, timed mock exams and topic scores.`,
  });
}

export default async function PracticeTestPage({ params }: PageProps<"/exams/[slug]/practice-test">) {
  const { slug } = await params;
  const exam = await getPublishedExamBySlug(slug);
  if (!exam) notFound();

  const modes = [
    {
      title: "Quick practice",
      text: `${Math.min(10, exam.freeQuestionLimit)} mixed questions with instant feedback. Good for a daily warm-up.`,
      href: `/practice/${exam.slug}/run?mode=QUICK&count=10`,
      cta: "Start quick set",
    },
    {
      title: "Practice by topic",
      text: "Drill one section at a time until you consistently score above 80%.",
      href: `/practice/${exam.slug}#topics`,
      cta: "Choose a topic",
    },
    {
      title: "Random practice",
      text: "Pick your own question count and difficulty for a longer session.",
      href: `/practice/${exam.slug}`,
      cta: "Customize",
    },
    {
      title: "Timed mock exam",
      text: `${exam.mockQuestionCount} questions in ${exam.mockTimeMinutes} minutes with a category breakdown at the end.`,
      href: `/mock/${exam.slug}`,
      cta: "Start mock exam",
    },
  ];

  const isEpa = exam.slug === "epa-608";
  const isCdl = exam.slug === "cdl";

  return (
    <ExamPageShell
      exam={exam}
      tab="practice-test"
      crumbs={[
        { name: exam.shortTitle, href: `/exams/${exam.slug}` },
        { name: "Practice test", href: `/exams/${exam.slug}/practice-test` },
      ]}
      title={
        isEpa ? "EPA 608 Practice Test" : isCdl ? "CDL General Knowledge Practice Test" : `Free ${exam.shortTitle} Practice Test`
      }
      intro={
        isEpa
          ? "An EPA 608 practice test is 25 questions per section, and 18 correct is the pass. epa 608 certification is that card: Core plus each type you sit, 18 of 25 on every section. A score on this page does not print it."
          : isCdl
            ? "A CDL general knowledge practice test is usually 50 questions, and 40 correct is the pass, so you can miss 10. Air Brakes and Combination are separate tests on this page. A score here does not print a CDL."
            : `${exam._count.questions} original practice questions across ${exam.categories.length} sections. ${exam.freeQuestionCount} are free, no account needed.`
      }
      aside={
        <>
          <ExamFactsCard exam={exam} />
          <RelatedGuides examSlug={exam.slug} />
          <ExamCategoriesCard exam={exam} />
        </>
      }
    >
      {isEpa && <FaqJsonLd items={EPA_608_PRACTICE_FAQ} />}
      {isEpa && <Markdown content={EPA_608_PRACTICE_COPY} className="mb-10" />}
      {isEpa && (
        <section className="mb-10">
          <h2 className="text-xl font-semibold tracking-tight text-navy">Quick answers</h2>
          <dl className="mt-4 divide-y divide-border rounded-xl border border-border bg-white">
            {EPA_608_PRACTICE_FAQ.map((item) => (
              <div key={item.question} className="p-4">
                <dt className="font-medium text-zinc-900">{item.question}</dt>
                <dd className="mt-1 text-sm leading-6 text-zinc-600">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {isCdl && <FaqJsonLd items={CDL_PRACTICE_FAQ} />}
      {isCdl && <Markdown content={CDL_PRACTICE_COPY} className="mb-10" />}
      {isCdl && (
        <section className="mb-10">
          <h2 className="text-xl font-semibold tracking-tight text-navy">Quick answers</h2>
          <dl className="mt-4 divide-y divide-border rounded-xl border border-border bg-white">
            {CDL_PRACTICE_FAQ.map((item) => (
              <div key={item.question} className="p-4">
                <dt className="font-medium text-zinc-900">{item.question}</dt>
                <dd className="mt-1 text-sm leading-6 text-zinc-600">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {modes.map((mode) => (
          <div key={mode.title} className="flex flex-col rounded-xl border border-border bg-white p-5">
            <h2 className="font-semibold text-navy">{mode.title}</h2>
            <p className="mt-1 flex-1 text-sm text-zinc-600">{mode.text}</p>
            <Button asChild variant={mode.title.includes("mock") ? "secondary" : "default"} className="mt-4 self-start">
              <Link href={mode.href}>{mode.cta}</Link>
            </Button>
          </div>
        ))}
      </div>

      <section className="mt-10 rounded-xl border border-border bg-white p-5 text-sm leading-6 text-zinc-700">
        <h2 className="font-semibold text-navy">What&apos;s free and what&apos;s premium</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Practice sets of up to {exam.freeQuestionLimit} questions from the {exam.freeQuestionCount} free questions, with full explanations.</li>
          <li>
            Free accounts can complete {FREE_LIMITS.mockExamsPerExam} mock exams per certification; visitors without an
            account get a shorter {FREE_LIMITS.guestMockQuestions}-question sample.
          </li>
          <li>Premium (coming soon) unlocks the full bank of {exam._count.questions} questions, unlimited mocks and detailed analytics.</li>
        </ul>
      </section>
    </ExamPageShell>
  );
}
