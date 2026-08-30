import { foods } from '@/data/foods';
import { MakananFlipCard } from '@/components/makanan/MakananFlipCard';
import { Reveal } from '@/components/ui/Reveal';

export const metadata = { title: 'Makanan Khas' };

export default function MakananPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold sm:text-4xl">Makanan Khas Lamongan</h1>
          <p className="mt-2 text-secondary">Ketuk kartu untuk melihat bahan, cerita asal, dan fakta menarik.</p>
        </div>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {foods.map((food, i) => (
          <Reveal key={food.id} delay={i * 0.06}>
            <MakananFlipCard food={food} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
