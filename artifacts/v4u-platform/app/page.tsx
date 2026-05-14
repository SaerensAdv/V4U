import { Nav } from './_sections/Nav';
import { Hero } from './_sections/Hero';
import { Marquee } from './_sections/Marquee';
import { Filosofie } from './_sections/Filosofie';
import { Ecosystem } from './_sections/Ecosystem';
import { Founder } from './_sections/Founder';
import { PillarCoaching } from './_sections/PillarCoaching';
import { PillarShop } from './_sections/PillarShop';
import { PillarMembers } from './_sections/PillarMembers';
import { PillarPartners } from './_sections/PillarPartners';
import { PillarEvents } from './_sections/PillarEvents';
import { PillarTools } from './_sections/PillarTools';
import { Roadmap } from './_sections/Roadmap';
import { Tiers } from './_sections/Tiers';
import { Faq } from './_sections/Faq';
import { FinalCta } from './_sections/FinalCta';
import { Footer } from './_sections/Footer';
import { IntakeProvider } from './_components/IntakeProvider';

export default function Page() {
  return (
    <IntakeProvider>
    <div className="v4urau" style={{ minHeight: '100vh' }}>
      <div className="v4urau-aurora-bg" />
      <a href="#main" className="v4urau-skip">Direct naar inhoud</a>
      <Nav />
      <main id="main" tabIndex={-1}>
      <Hero />
      <Marquee />
      <Filosofie />
      <Ecosystem />
      <Founder />
      <PillarCoaching />
      <PillarShop />
      <PillarMembers />
      <PillarPartners />
      <PillarEvents />
      <PillarTools />
      <Roadmap />
      <Tiers />
      <Faq />
      <FinalCta />
      </main>
      <Footer />
    </div>
    </IntakeProvider>
  );
}
