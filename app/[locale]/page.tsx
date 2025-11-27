import { Hero } from '@/components/sections/hero';
import { CategoryFilters } from '@/components/sections/category-filters';
import { CoursesSection } from '@/components/sections/courses-section';
import { FirstStepSection } from '@/components/sections/first-step-section';
import { SuccessStatsSection } from '@/components/sections/success-stats-section';
import { CTASection } from '@/components/sections/cta-section';

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryFilters />
      <CoursesSection />
      <FirstStepSection />
      <SuccessStatsSection />
      <CTASection />
    </>
  );
}

