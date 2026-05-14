import type { Metadata } from 'next';
import { LegalPage } from '../_components/LegalPage';

export const metadata: Metadata = {
  title: 'Cookiebeleid',
  description:
    'Welke cookies en vergelijkbare technologieën V4U gebruikt op vforunity.be, waarvoor ze dienen en hoe je ze beheert.',
  alternates: { canonical: 'https://vforunity.be/cookies' },
};

export default function CookiesPage() {
  return (
    <LegalPage eyebrow="Juridisch · Cookies" title="Cookiebeleid" lastUpdated="14 mei 2026">
      <h2>1. Wat zijn cookies?</h2>
      <p>
        Cookies zijn kleine tekstbestanden die door een website op je toestel worden geplaatst, en die bij volgende bezoeken worden uitgelezen. Sommige zijn strikt noodzakelijk om de website te laten werken, andere worden gebruikt voor analyse of personalisatie.
      </p>

      <h2>2. Welke cookies gebruiken we?</h2>
      <p>
        V4U streeft ernaar de website zo licht en privacyvriendelijk mogelijk te houden. We werken met een{' '}
        <strong>opt-in cookiebanner</strong>: alle niet-noodzakelijke cookies (analyse, marketing, personalisatie) staan standaard <strong>uit</strong> tot je ze actief aanvaardt via de banner.
      </p>
      <p>De volgende categorieën kunnen voorkomen:</p>
      <ul>
        <li>
          <strong>Strikt noodzakelijke technische cookies</strong> — voor het correct laden van de pagina, het bewaren van je consent-keuze, het functioneren van formulieren en de website zelf. Voor deze cookies is volgens de wet geen toestemming vereist.
        </li>
        <li>
          <strong>Analyse-, marketing- of personalisatie-cookies</strong> — enkel actief na uitdrukkelijke toestemming via de banner. Op dit moment is op vforunity.be nog geen analyse- of marketingplatform gekoppeld; zodra dat wel het geval is, zal het pas data verzamelen ná jouw consent.
        </li>
      </ul>
      <p>Concreet overzicht van wat momenteel op deze site kan worden opgeslagen:</p>
      <ul>
        <li>
          <strong>Consent-cookie (ConsentEase)</strong> — bewaart jouw cookie-keuze zodat we die niet bij elk bezoek opnieuw moeten vragen. Strikt noodzakelijk en wordt geplaatst door onze cookie-management-dienst <a href="https://consentease.io" target="_blank" rel="noopener noreferrer">ConsentEase</a>.
        </li>
        <li>
          <strong>Browser-sessie-opslag</strong> — om de status van het kennismakings-formulier (geopend / gesloten / verzonden) bij te houden tijdens je bezoek. Wordt gewist zodra je het tabblad sluit.
        </li>
        <li>
          <strong>Server-logs</strong> — geen cookie, maar onze hosting bewaart standaard server-logs (IP-adres, datum/tijd, opgevraagde pagina) voor veiligheid en troubleshooting, gedurende een beperkte periode.
        </li>
      </ul>

      <h2>3. Je toestemming aanpassen</h2>
      <p>
        Je kan je cookie-voorkeuren op elk moment wijzigen via de cookiebanner onderaan de pagina (heropen via het kleine cookie-icoon, of door site-data voor vforunity.be in je browser te wissen — dan verschijnt de banner opnieuw). We hanteren <a href="https://consentease.io" target="_blank" rel="noopener noreferrer">ConsentEase</a> als consent-management-platform en respecteren je keuze via Google Consent Mode v2.
      </p>

      <h2>4. Cookies van derden</h2>
      <p>
        Wanneer we in de toekomst diensten van derden integreren (bijvoorbeeld een ingebouwde video, kaart, betaalmodule of analyse-platform), kunnen die hun eigen cookies plaatsen. Die worden alleen geactiveerd nádat je daarvoor toestemming hebt gegeven via de banner.
      </p>

      <h2>5. Hoe beheer je cookies?</h2>
      <p>
        Je kan op elk moment cookies blokkeren of verwijderen via de instellingen van je browser. Hieronder de directe links naar de instructies van de meest gebruikte browsers:
      </p>
      <ul>
        <li>
          <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">Google Chrome</a>
        </li>
        <li>
          <a href="https://support.mozilla.org/nl/kb/cookies-verwijderen-gegevens-wissen-websites-opgeslagen" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a>
        </li>
        <li>
          <a href="https://support.apple.com/nl-be/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer">Apple Safari</a>
        </li>
        <li>
          <a href="https://support.microsoft.com/nl-nl/microsoft-edge/cookies-verwijderen-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer">Microsoft Edge</a>
        </li>
      </ul>
      <p>
        Houd er rekening mee dat het uitschakelen van strikt noodzakelijke cookies de werking van bepaalde delen van de website kan verstoren.
      </p>

      <h2>5. Vragen of klachten</h2>
      <p>
        Voor vragen over dit cookiebeleid kan je terecht bij{' '}
        <a href="mailto:info@vforunity.be">info@vforunity.be</a>. Voor de verwerking van je persoonsgegevens verwijzen we naar ons{' '}
        <a href="/privacy">privacybeleid</a>.
      </p>

      <h2>6. Wijzigingen</h2>
      <p>
        Dit cookiebeleid kan worden bijgewerkt wanneer onze website nieuwe technologieën gaat gebruiken of de wetgeving evolueert. De meest recente versie staat altijd hier, met de datum bovenaan dit document.
      </p>
    </LegalPage>
  );
}
