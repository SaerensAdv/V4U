import type { Metadata } from 'next';
import { LegalPage } from '../_components/LegalPage';

export const metadata: Metadata = {
  title: 'Algemene voorwaarden',
  description:
    'De algemene voorwaarden die van toepassing zijn op het gebruik van het V4U-platform en de coaching-diensten.',
  alternates: { canonical: 'https://vforunity.be/algemene-voorwaarden' },
};

export default function VoorwaardenPage() {
  return (
    <LegalPage eyebrow="Juridisch · Voorwaarden" title="Algemene voorwaarden" lastUpdated="14 mei 2026">
      <h2>1. Wie zijn wij?</h2>
      <p>
        Deze website en de bijbehorende diensten worden aangeboden door <strong>V4U / V for Unity</strong>, een Belgische onderneming. In latere fases worden naast coaching ook een webshop, lidmaatschappen, events en aanverwante diensten aangeboden.
      </p>
      <ul>
        <li>E-mail: <a href="mailto:info@vforunity.be">info@vforunity.be</a></li>
        <li>BTW-nummer: <strong>BE0642.360.526</strong></li>
        <li>Werkgebied: België &amp; Nederland</li>
      </ul>
      <p>
        Deze voorwaarden gelden voor elk gebruik van de website <strong>vforunity.be</strong> en voor elke overeenkomst die je met ons aangaat, tenzij we schriftelijk iets anders afspreken.
      </p>

      <h2>2. Toepassingsgebied</h2>
      <p>
        Door het invullen van een formulier, het boeken van een gesprek of het kopen van een dienst, bevestig je dat je deze voorwaarden hebt gelezen en aanvaardt. Afwijkingen zijn enkel geldig als ze schriftelijk zijn vastgelegd door beide partijen.
      </p>

      <h2>3. Coaching-diensten</h2>
      <p>
        Coaching-trajecten worden in onderling overleg samengesteld en bevestigd via een schriftelijke offerte of e-mail. De inhoud, frequentie, duur en prijs worden vóór de start vastgelegd.
      </p>
      <p>
        Coaching is een <strong>middelenverbintenis</strong>, geen resultaatsverbintenis. We verbinden ons om de begeleiding zorgvuldig uit te voeren en aan te passen aan jouw situatie, maar kunnen geen specifiek resultaat garanderen.
      </p>
      <p>
        Coaching <strong>vervangt geen medische, psychologische of psychiatrische zorg</strong>. Voor zulke ondersteuning verwijzen we door naar daartoe bevoegde zorgverleners.
      </p>

      <h2>4. Annulatie en verplaatsing</h2>
      <ul>
        <li>Een afspraak kan kosteloos worden verzet tot 24 uur op voorhand.</li>
        <li>Bij annulatie minder dan 24 uur op voorhand of bij niet-opdagen wordt de sessie volledig aangerekend.</li>
        <li>Voor langere trajecten gelden de specifieke annulatievoorwaarden zoals opgenomen in de offerte.</li>
      </ul>

      <h2>5. Prijzen en betaling</h2>
      <p>
        Alle prijzen worden vooraf duidelijk gecommuniceerd en zijn uitgedrukt in euro. Tenzij anders vermeld, zijn ze BTW inclusief voor particuliere klanten en BTW exclusief voor zakelijke klanten.
      </p>
      <p>
        Facturen zijn betaalbaar binnen <strong>14 dagen</strong> na factuurdatum, tenzij anders overeengekomen. Bij laattijdige betaling worden van rechtswege en zonder ingebrekestelling nalatigheidsinteresten aangerekend conform de wet van 2 augustus 2002 op de bestrijding van betalingsachterstand bij handelstransacties, vermeerderd met een forfaitaire schadevergoeding.
      </p>

      <h2>6. Herroepingsrecht</h2>
      <p>
        Voor consumenten die diensten online aankopen geldt in principe een herroepingsrecht van 14 dagen. Indien de uitvoering van de dienst (bijvoorbeeld een eerste coaching-sessie) op uitdrukkelijke voorafgaande vraag binnen die 14 dagen reeds is gestart, vervalt het herroepingsrecht voor het reeds geleverde deel.
      </p>

      <h2>7. Intellectuele eigendom</h2>
      <p>
        Alle teksten, beelden, methodieken, oefeningen, schema's en ander materiaal dat door V4U wordt aangereikt, blijven eigendom van V4U of van de betrokken auteur. Je krijgt een persoonlijk, niet-overdraagbaar gebruiksrecht voor je eigen traject. Doorverkoop, kopiëren of publiceren zonder toestemming is niet toegelaten.
      </p>

      <h2>8. Aansprakelijkheid</h2>
      <p>
        We voeren onze opdracht uit naar best vermogen. Onze aansprakelijkheid is, behoudens in geval van opzet of grove fout, beperkt tot het bedrag dat voor de betrokken dienst is gefactureerd. We zijn niet aansprakelijk voor onrechtstreekse schade, gevolgschade, gederfde winst of immateriële schade.
      </p>
      <p>
        We zijn evenmin aansprakelijk voor onderbrekingen, fouten of vertragingen die voortvloeien uit het gebruik van diensten van derden (hosting, mailprovider, betaalprovider).
      </p>

      <h2>9. Persoonsgegevens</h2>
      <p>
        We verwerken je persoonsgegevens conform ons{' '}
        <a href="/privacy">privacybeleid</a>. Door gebruik te maken van onze diensten erken je dat je dit beleid hebt gelezen.
      </p>

      <h2>10. Toepasselijk recht en bevoegde rechtbank</h2>
      <p>
        Deze voorwaarden zijn onderworpen aan het <strong>Belgisch recht</strong>. Geschillen worden eerst in onderling overleg behandeld. Bij blijvende onenigheid zijn uitsluitend de hoven en rechtbanken van het gerechtelijk arrondissement waar V4U gevestigd is, bevoegd, onverminderd dwingende wettelijke bepalingen ten gunste van de consument.
      </p>

      <h2>11. Wijzigingen</h2>
      <p>
        We behouden ons het recht voor deze voorwaarden te actualiseren. De versie van toepassing op een overeenkomst is steeds die welke gold op het moment van het sluiten ervan, tenzij beide partijen schriftelijk anders overeenkomen.
      </p>
    </LegalPage>
  );
}
