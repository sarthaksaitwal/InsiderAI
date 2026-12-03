import PageMeta from '../components/common/PageMeta';
import ApproachSection from '../components/sections/home/ApproachSection';
import CultureSection from '../components/sections/home/CultureSection';
import Hero from '../components/sections/home/Hero';
import InsightsSection from '../components/sections/home/InsightsSection';
import Intro from '../components/sections/home/Intro';
import PillarsSection from '../components/sections/home/PillarsSection';
import WorkSection from '../components/sections/home/WorkSection';
import FinalCTA from '../components/sections/shared/FinalCTA';

export default function HomePage() {
  return (
    <>
      <PageMeta />
      <Hero />
      <Intro />
      <PillarsSection />
      <WorkSection />
      <ApproachSection />
      <InsightsSection />
      <CultureSection />
      <FinalCTA />
    </>
  );
}
