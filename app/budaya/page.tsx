import { cultureTimeline, cultureFacts, cultureQuiz } from '@/data/culture';
import { Timeline } from '@/components/budaya/Timeline';
import { FactAccordion } from '@/components/budaya/FactAccordion';
import { MiniQuiz } from '@/components/budaya/MiniQuiz';
import { Reveal } from '@/components/ui/Reveal';

export const metadata = { title: 'Budaya & Edukasi Lokal' };

export default function BudayaPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <div className="mb-10">
          <h1 className="font-display text-3xl font-bold sm:text-4xl">Budaya & Edukasi Lokal</h1>
          <p className="mt-2 text-secondary">Kenali Lamongan lewat linimasa singkat, fakta unik, dan kuis interaktif.</p>
        </div>
      </Reveal>

      <Reveal>
        <h2 className="mb-5 font-display text-xl font-semibold">Linimasa Singkat</h2>
      </Reveal>
      <Timeline entries={cultureTimeline} />

      <Reveal className="mt-14">
        <h2 className="mb-5 font-display text-xl font-semibold">Fakta Unik</h2>
      </Reveal>
      <Reveal delay={0.05}>
        <FactAccordion facts={cultureFacts} />
      </Reveal>

      <Reveal className="mt-14">
        <h2 className="mb-5 font-display text-xl font-semibold">Uji Pengetahuanmu</h2>
      </Reveal>
      <Reveal delay={0.05}>
        <MiniQuiz questions={cultureQuiz} />
      </Reveal>
    </div>
  );
}
