import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Brain, Barbell, Carrot, Target, MoonStars, Tree, Coins, Compass, MapPin } from '@phosphor-icons/react/dist/ssr';
import { Nav } from '../_sections/Nav';
import { Footer } from '../_sections/Footer';
import { IntakeProvider } from '../_components/IntakeProvider';
import { CoachingIntakeButton } from '../_components/CoachingIntakeButton';

export const metadata: Metadata = {
  title: 'Lifestyle & Longevity Coaching',
  description:
    'Eén gedeelde reis: Reset eerst — daarna ontdek je je echte mogelijkheden en bouwen we verder op het thema dat er voor jou toe doet. Persoonlijke betaalde intake in Vlaanderen.',
  alternates: { canonical: 'https://vforunity.be/coaching' },
};

const pillars = [
  { icon: Brain, num: '01', label: 'Mentaal', desc: 'Stress, focus, mindset, identiteit. De binnenkant die alles aandrijft.' },
  { icon: Barbell, num: '02', label: 'Fysiek', desc: 'Beweging, kracht, herstel, energie. Geen quick-fix, wel een fundament.' },
  { icon: Carrot, num: '03', label: 'Voeding', desc: "Persoonlijke schema's afgestemd op jouw leven. Geen diëten, geen extremen." },
  { icon: Target, num: '04', label: 'Sport & doelen', desc: 'Voor wie traint met richting — kracht, prestatie, lichaamssamenstelling.' },
  { icon: MoonStars, num: '05', label: 'Slaap & herstel', desc: 'De stille basis van alles. Wat hier scheef zit, knipt elders door.' },
  { icon: Tree, num: '06', label: 'Longevity', desc: 'Bouwen voor de lange duur — gezondheid die meegaat tot je tachtigste.' },
];

const steps = [
  {
    num: 'I',
    title: 'Persoonlijke intake',
    body: 'Een betaald, persoonlijk gesprek in Vlaanderen. We luisteren, kijken naar wat speelt en waar je naartoe wil. Geen verkooppraat, geen drukverkoop. Tarief en locatie bevestigen we in onze reactie.',
  },
  {
    num: 'II',
    title: 'Reset & mogelijkheden',
    body: 'Eerst terug naar wie je werkelijk bent — de Reset. Daarna brengen we je echte mogelijkheden en vaardigheden in kaart, zonder valse beloftes en zonder percentages waar niets achter zit.',
  },
  {
    num: 'III',
    title: 'Begeleiding op jouw thema',
    body: 'Verdere opvolging gebeurt online via Google Meet, op vast uurtarief en gefactureerd per kwartier — alleen voor de tijd die we werkelijk samen werken.',
  },
];

const principes = [
  {
    icon: Coins,
    title: 'Cashback op je coaching',
    body: 'Wat je investeert in jezelf bouwt mee aan je cashback-saldo binnen het V4U-lidmaatschap. Een aanpak die in deze branche nog niet bestaat.',
  },
  {
    icon: Compass,
    title: 'Eerlijke doorverwijzing',
    body: 'Als wij niet de juiste persoon zijn voor jouw vraag, verwijzen we door naar wie het wél is — ook als daar voor ons niets aan verdient.',
  },
  {
    icon: MapPin,
    title: 'Start in Vlaanderen',
    body: 'De persoonlijke intake start in Vlaanderen. Verdere opvolging is locatie-onafhankelijk via Google Meet. Uitbreiding naar andere regio\'s volgt later.',
  },
];

export default function CoachingPage() {
  return (
    <IntakeProvider>
      <div className="v4urau" style={{ minHeight: '100vh' }}>
        <div className="v4urau-aurora-bg" />
        <a href="#main" className="v4urau-skip">Direct naar inhoud</a>
        <Nav />
        <main id="main" tabIndex={-1}>
          <article className="v4urau-ed-page">
            <header className="v4urau-ed-masthead">
              <span className="v4urau-ed-masthead-item">Pijler 01 · Live</span>
              <span className="v4urau-ed-masthead-item muted">V4U / V for Unity</span>
              <span className="v4urau-ed-masthead-item muted">Editie 01 — Coaching</span>
            </header>

            <h1 className="v4urau-ed-headline">
              Lifestyle &{' '}
              <span className="v4urau-italic" style={{ color: '#2E5BE6' }}>Longevity</span>{' '}
              Coaching
            </h1>

            <p className="v4urau-ed-thesis">
              Eén gedeelde reis. Reset eerst — terug naar wie je werkelijk bent. Daarna ontdek je je echte mogelijkheden, en bouwen we verder op het thema dat er voor jou toe doet.
            </p>

            <div className="v4urau-ed-cta-pair">
              <CoachingIntakeButton />
              <Link href="/" className="v4urau-ed-cta-text">
                Terug naar het platform <ArrowRight size={16} />
              </Link>
            </div>

            <hr className="v4urau-ed-rule" />

            <section className="v4urau-ed-grid-12">
              <div className="v4urau-ed-col-4">
                <div className="v4urau-ed-aside-label">§ 01 — Het uitgangspunt</div>
              </div>
              <div className="v4urau-ed-col-8">
                <div className="v4urau-ed-prose v4urau-ed-dropcap">
                  <p>
                    Wie aan zichzelf wil werken, krijgt vandaag meestal losse oplossingen aangereikt. Een dieet hier, een mindfulness-app daar, een nieuwe sportschool, een psycholoog. Stuk voor stuk waardevol — maar zelden in samenhang. En precies dáár zit het probleem: de mentale, fysieke, nutritionele en sociale lagen van een leven werken op elkaar in. Verander één laag zonder de andere mee te bewegen, en het bouwwerk valt terug.
                  </p>
                  <p>
                    Lifestyle &amp; Longevity Coaching vertrekt vanuit dat besef. We werken op alle pijlers tegelijk, in een tempo dat past bij jouw leven — geen 12-weken-transformaties, geen valse beloftes. Wel concreet werk, week na week, op een fundament dat blijft staan als de motivatie even weg is.
                  </p>
                </div>
              </div>
            </section>

            <hr className="v4urau-ed-rule" />

            <section>
              <div className="v4urau-ed-grid-12" style={{ marginBottom: 32 }}>
                <div className="v4urau-ed-col-4">
                  <div className="v4urau-ed-aside-label">§ 02 — De zes pijlers van coaching</div>
                </div>
                <div className="v4urau-ed-col-8">
                  <h2 className="v4urau-display v4urau-h2-md" style={{ margin: 0 }}>
                    Zes vlakken, <span className="v4urau-italic" style={{ color: '#2E5BE6' }}>één</span> mens
                  </h2>
                </div>
              </div>

              <div className="v4urau-ed-pillarlist">
                {pillars.map((p) => (
                  <div key={p.label} className="v4urau-ed-pillarrow">
                    <span className="v4urau-ed-pillarrow-num">{p.num}</span>
                    <div>
                      <h3 className="v4urau-ed-pillarrow-title">{p.label}</h3>
                      <p className="v4urau-ed-pillarrow-desc">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <p className="v4urau-ed-pullquote">
              Geen één-uur-sessies in de hoop dat het beklijft. Wel een traject — opgebouwd, bijgestuurd, gedragen.
            </p>

            <hr className="v4urau-ed-rule" />

            <section>
              <div className="v4urau-ed-grid-12" style={{ marginBottom: 32 }}>
                <div className="v4urau-ed-col-4">
                  <div className="v4urau-ed-aside-label">§ 03 — Hoe het werkt</div>
                </div>
                <div className="v4urau-ed-col-8">
                  <h2 className="v4urau-display v4urau-h2-md" style={{ margin: 0 }}>
                    Drie stappen, <span className="v4urau-italic" style={{ color: '#2E5BE6' }}>geen</span> trucs
                  </h2>
                </div>
              </div>

              <div className="v4urau-ed-grid-12">
                {steps.map((s) => (
                  <div key={s.num} className="v4urau-ed-col-4">
                    <div className="v4urau-ed-step">
                      <div className="v4urau-ed-step-num">{s.num}</div>
                      <h3 className="v4urau-ed-step-title">{s.title}</h3>
                      <p className="v4urau-ed-step-body">{s.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <hr className="v4urau-ed-rule" />

            <section>
              <div className="v4urau-ed-grid-12" style={{ marginBottom: 32 }}>
                <div className="v4urau-ed-col-4">
                  <div className="v4urau-ed-aside-label">§ 04 — Onze principes</div>
                </div>
                <div className="v4urau-ed-col-8">
                  <h2 className="v4urau-display v4urau-h2-md" style={{ margin: 0 }}>
                    Waarheid, <span className="v4urau-italic" style={{ color: '#2E5BE6' }}>oorzaak</span>, eerlijkheid
                  </h2>
                </div>
              </div>

              <div className="v4urau-ed-grid-12">
                {principes.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div key={p.title} className="v4urau-ed-col-4">
                      <div className="v4urau-ed-step">
                        <Icon size={22} color="#2E5BE6" weight="duotone" />
                        <h3 className="v4urau-ed-step-title" style={{ marginTop: 14 }}>{p.title}</h3>
                        <p className="v4urau-ed-step-body">{p.body}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <hr className="v4urau-ed-rule" />

            <section className="v4urau-ed-grid-12">
              <div className="v4urau-ed-col-4">
                <div className="v4urau-ed-aside-label">§ 05 — Voor wie</div>
              </div>
              <div className="v4urau-ed-col-8">
                <div className="v4urau-ed-prose">
                  <h2>Particulieren én ondernemers</h2>
                  <p>
                    Coaching is er voor wie vastloopt in een te druk schema, voor wie heropbouwt na een breuk of burn-out, voor de ondernemer die zaak en gezin draait maar zichzelf vergeet, en voor het familie-mens dat gezond leven betaalbaar wil houden.
                  </p>
                  <p>
                    Wat ze gemeen hebben: ze zijn niet meer geholpen met een losse app of een quick-fix. Ze zoeken samenhang, een vaste begeleider die meedenkt op de lange duur, en een aanpak die rekening houdt met alles wat er rondom hen speelt.
                  </p>
                  <p>
                    <strong>Wat coaching niet is:</strong> een vervanging voor reguliere zorg. We werken náást therapie, geneeskunde of sportmedische opvolging — niet erin. Wie acute hulp nodig heeft, verwijzen we eerlijk door — ook als daar voor ons niets aan verdient.
                  </p>
                </div>
              </div>
            </section>

            <hr className="v4urau-ed-rule" />

            <section>
              <div className="v4urau-ed-grid-12">
                <div className="v4urau-ed-col-12" style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto' }}>
                  <h2 className="v4urau-display v4urau-h2-lg" style={{ margin: 0 }}>
                    Klaar voor een persoonlijke{' '}
                    <span className="v4urau-italic" style={{ color: '#2E5BE6' }}>intake</span>?
                  </h2>
                  <p className="v4urau-ed-thesis" style={{ margin: '24px auto 0', maxWidth: 560 }}>
                    Persoonlijk, in Vlaanderen, en zonder verkooppraat. We luisteren eerst — pas daarna kijken we of een traject past. Tarief en locatie bevestigen we in onze reactie.
                  </p>
                  <div className="v4urau-ed-cta-pair" style={{ justifyContent: 'center' }}>
                    <CoachingIntakeButton />
                    <Link href="/" className="v4urau-ed-cta-text">
                      Terug naar het platform <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            <div className="v4urau-ed-footnote-row">
              <span>V4U / V for Unity</span>
              <span>Lifestyle &amp; Longevity coaching · Vlaanderen</span>
              <span>info@vforunity.be</span>
            </div>
          </article>
        </main>
        <Footer />
      </div>
    </IntakeProvider>
  );
}
