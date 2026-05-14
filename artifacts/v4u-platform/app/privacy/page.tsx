import type { Metadata } from 'next';
import { LegalPage } from '../_components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacybeleid',
  description:
    'Hoe V4U omgaat met persoonsgegevens — wat we verzamelen, waarom, hoe lang we het bewaren en welke rechten je hebt onder de AVG/GDPR.',
  alternates: { canonical: 'https://vforunity.be/privacy' },
};

export default function PrivacyPage() {
  return (
    <LegalPage eyebrow="Juridisch · Privacy" title="Privacybeleid" lastUpdated="14 mei 2026">
      <h2>1. Wie zijn wij?</h2>
      <p>
        Deze website is eigendom van <strong>V4U / V for Unity</strong>, een Belgische onderneming met als contactgegevens:
      </p>
      <ul>
        <li>E-mail: <a href="mailto:info@vforunity.be">info@vforunity.be</a></li>
        <li>BTW-nummer: <strong>BE0642.360.526</strong></li>
        <li>Werkgebied: België &amp; Nederland</li>
      </ul>
      <p>
        We zijn verwerkingsverantwoordelijke voor de persoonsgegevens die via deze website worden verzameld, in de zin van de Algemene Verordening Gegevensbescherming (AVG/GDPR).
      </p>

      <h2>2. Welke gegevens verzamelen we?</h2>
      <p>We verzamelen enkel wat strikt nodig is om je correct te kunnen helpen:</p>
      <ul>
        <li>
          <strong>Coaching-intake-formulier</strong> — naam, e-mailadres, optioneel telefoonnummer, focusgebieden, je beschrijving van situatie en doel, en het format dat je wenst.
        </li>
        <li>
          <strong>Communicatie</strong> — wat je ons mailt of in formulieren invult, gebruiken we om je vraag te behandelen.
        </li>
        <li>
          <strong>Technische logs</strong> — onze hosting bewaart standaard server-logs (IP-adres, datum/tijd, opgevraagde pagina) gedurende een beperkte periode voor veiligheid en troubleshooting.
        </li>
      </ul>

      <h2>3. Waarvoor gebruiken we deze gegevens?</h2>
      <ul>
        <li>Om contact met je op te nemen voor een kennismakingsgesprek.</li>
        <li>Om jouw coaching-traject voor te bereiden en op te volgen.</li>
        <li>Om aan onze wettelijke en boekhoudkundige verplichtingen te voldoen.</li>
      </ul>
      <p>
        We gebruiken jouw gegevens <strong>niet</strong> voor automatische profilering, geautomatiseerde besluitvorming of advertentie-targeting.
      </p>

      <h2>4. Op welke rechtsgrond?</h2>
      <p>
        Voor het intake-formulier baseren we ons op je <strong>uitdrukkelijke toestemming</strong> (consent-vinkje). Voor de uitvoering van een coaching-overeenkomst op de <strong>uitvoering van de overeenkomst</strong>. Voor wettelijke verplichtingen (zoals boekhouding) op de geldende wetgeving.
      </p>

      <h2>5. Hoe lang bewaren we het?</h2>
      <ul>
        <li>Intake-aanvragen die niet leiden tot een traject: maximaal 12 maanden.</li>
        <li>Klantgegevens van actieve trajecten: zolang het traject loopt + 7 jaar (boekhoudkundige bewaarplicht).</li>
        <li>E-mailcorrespondentie: maximaal 5 jaar, tenzij een wettelijke termijn langer is.</li>
      </ul>

      <h2>6. Met wie delen we het?</h2>
      <p>
        We delen je gegevens enkel met dienstverleners die wij contractueel inschakelen om de website en e-mail te kunnen leveren (hosting, mailprovider). Met deze partijen hebben we de nodige verwerkersovereenkomsten. We verkopen je gegevens nooit aan derden.
      </p>

      <h2>7. Worden gegevens buiten de EU verwerkt?</h2>
      <p>
        Sommige van onze technische dienstverleners verwerken data binnen de Europese Economische Ruimte. Indien er uitzonderlijk doorgifte buiten de EER plaatsvindt, gebeurt dit enkel onder de gepaste waarborgen (modelclausules of een adequaatheidsbesluit van de Europese Commissie).
      </p>

      <h2>8. Welke rechten heb je?</h2>
      <ul>
        <li><strong>Recht op inzage</strong> — opvragen welke gegevens we van jou bewaren.</li>
        <li><strong>Recht op rectificatie</strong> — onjuiste gegevens laten verbeteren.</li>
        <li><strong>Recht op verwijdering</strong> — laten wissen waar mogelijk.</li>
        <li><strong>Recht op beperking en bezwaar</strong> tegen bepaalde verwerkingen.</li>
        <li><strong>Recht op overdraagbaarheid</strong> — een kopie van je gegevens in een gangbaar formaat.</li>
        <li><strong>Recht om je toestemming in te trekken</strong> op elk moment, zonder dat dit afbreuk doet aan eerdere verwerking.</li>
      </ul>
      <p>
        Stuur een mail naar <a href="mailto:info@vforunity.be">info@vforunity.be</a> om één van deze rechten uit te oefenen. We reageren binnen 30 dagen.
      </p>

      <h2>9. Klacht indienen</h2>
      <p>
        Vind je dat we onzorgvuldig met jouw gegevens omspringen? Spreek ons eerst aan, dan zoeken we samen een oplossing. Kom je er met ons niet uit, dan kan je klacht neerleggen bij de{' '}
        <a href="https://www.gegevensbeschermingsautoriteit.be/burger" target="_blank" rel="noopener noreferrer">
          Belgische Gegevensbeschermingsautoriteit
        </a>{' '}
        of de bevoegde toezichthouder in jouw land.
      </p>

      <h2>10. Wijzigingen</h2>
      <p>
        Dit privacybeleid kan worden bijgewerkt wanneer onze diensten of de wetgeving evolueren. De meest recente versie staat altijd hier, met de datum bovenaan dit document.
      </p>
    </LegalPage>
  );
}
