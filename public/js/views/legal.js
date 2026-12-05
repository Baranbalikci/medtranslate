// Rechtliche Seiten. ALLE Texte sind automatisch erstellte ENTWÜRFE und müssen
// vor dem kommerziellen Start anwaltlich geprüft und angepasst werden.
// Unbekannte Unternehmensangaben sind als [Platzhalter] markiert.
import { html, raw, icon, formData, setBusy, formError } from '../ui.js';
import { state } from '../store.js';
import { get, post } from '../api.js';

const PAGES = [
  ['impressum', 'Impressum'],
  ['datenschutz', 'Datenschutzerklärung'],
  ['agb', 'AGB'],
  ['widerruf', 'Widerrufsbelehrung'],
  ['cookies', 'Cookie-Richtlinie'],
  ['urheberrecht', 'Urheberrechtliche Hinweise'],
  ['ki-transparenz', 'KI-Transparenz'],
  ['haftungsausschluss', 'Medizinischer Haftungsausschluss'],
  ['cme-akkreditierung', 'CME-/CPD-Akkreditierung'],
  ['meldung', 'Rechtliche Meldungen & Urheberrechtsverletzungen'],
];

const ph = (s) => html`<span class="ph">${s}</span>`;

function content(page, op, version) {
  const O = {
    name: ph(op.name), address: ph(op.address), rep: ph(op.representative), email: ph(op.email), phone: ph(op.phone),
    register: ph(op.register), vat: ph(op.vatId), dpo: ph(op.dpo),
  };
  switch (page) {
    case 'impressum': return html`
      <h1>Impressum</h1>
      <p>Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG) und § 18 Medienstaatsvertrag (MStV)</p>
      <h2>Diensteanbieter</h2>
      <p>${O.name}<br>${O.address}</p>
      <h2>Vertreten durch</h2><p>${O.rep}</p>
      <h2>Kontakt</h2><p>Telefon: ${O.phone}<br>E-Mail: ${O.email}</p>
      <h2>Registereintrag</h2><p>${O.register}</p>
      <h2>Umsatzsteuer-ID</h2><p>${O.vat}</p>
      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2><p>${ph('[Name, Anschrift]')}</p>
      <h2>Berufsrechtliche Angaben</h2>
      <p>Die Plattform vermittelt Fortbildungsinhalte Dritter. Sofern ärztliche Leistungen oder berufsrechtlich relevante Angaben erforderlich werden, sind diese hier zu ergänzen: ${ph('[ggf. Kammer, Berufsbezeichnung, berufsrechtliche Regelungen]')}</p>
      <h2>EU-Streitschlichtung / Verbraucherstreitbeilegung</h2>
      <p>Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen. ${ph('[Bitte prüfen und ggf. anpassen, § 36 VSBG]')}</p>`;

    case 'datenschutz': return html`
      <h1>Datenschutzerklärung</h1>
      <p>Stand: ${version}. Diese Erklärung informiert nach Art. 13 und 14 DSGVO darüber, welche personenbezogenen Daten MedEdVia („wir“) verarbeitet, wofür, auf welcher Rechtsgrundlage, wie lange und an wen sie gegebenenfalls weitergegeben werden. Sie beschreibt ausschließlich Verarbeitungen, die in dieser Plattform technisch umgesetzt sind.</p>

      <h2>1. Verantwortlicher</h2>
      <p>${O.name}<br>${O.address}<br>Vertreten durch: ${O.rep}<br>E-Mail: ${O.email} · Telefon: ${O.phone}</p>
      <h2>2. Datenschutzbeauftragte/r und Kontakt für Datenschutzfragen</h2>
      <p>${O.dpo}</p>
      <p>Für alle Datenschutzanliegen können Sie das <a href="/contact?type=privacy">Kontaktformular (Thema „Privacy / data protection request“)</a> nutzen oder uns per E-Mail an ${O.email} schreiben.</p>

      <h2>3. Grundsätze</h2>
      <ul>
        <li>Wir setzen <b>keine Analyse-, Tracking- oder Werbedienste</b>, keine Social-Media-Plugins und keine Schriftarten oder Skripte von Drittservern ein. Die Plattform lädt technisch erzwungen (Content-Security-Policy) nur eigene Dateien.</li>
        <li>Es werden <b>keine Gesundheitsdaten von Patientinnen und Patienten</b> verarbeitet. Die Plattform dient der Fortbildung von Fachpersonal.</li>
        <li>Es findet <b>keine automatisierte Entscheidungsfindung und kein Profiling</b> im Sinne von Art. 22 DSGVO statt.</li>
      </ul>

      <h2>4. Verarbeitungen im Einzelnen</h2>

      <h3>4.1 Aufruf der Website, Hosting und Protokolle</h3>
      <p>Beim Aufruf überträgt Ihr Browser technisch notwendig Ihre IP-Adresse, Datum und Uhrzeit, die angeforderte Adresse und Angaben zum Browser (User-Agent). Unsere Anwendung selbst schreibt <b>keine Zugriffsprotokolle</b> und speichert IP-Adressen nicht in der Datenbank. Die IP-Adresse wird nur im Arbeitsspeicher kurzzeitig zur Missbrauchsabwehr (Begrenzung der Anzahl von Anmelde-, Registrierungs- und Formularversuchen) verwendet und spätestens nach einer Stunde verworfen. Fehlerprotokolle enthalten technische Fehlermeldungen, aber keine IP-Adressen.</p>
      <p>Die Plattform wird betrieben bei: ${ph('[Hosting-Anbieter, Sitz, Serverstandort; Speicherdauer der Zugriffsprotokolle des Hosters bzw. Reverse-Proxys]')}. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren und stabilen Betrieb) sowie Art. 6 Abs. 1 lit. b DSGVO, soweit Sie die Plattform im Rahmen eines Nutzungsvertrags verwenden.</p>

      <h3>4.2 Registrierung, Anmeldung und Nutzerkonto</h3>
      <p><b>Daten:</b> Vor- und Nachname, E-Mail-Adresse, Passwort, Land, bevorzugte Sprache; freiwillig Beruf (und, falls angeboten, Fachgebiet). Ihre Bestätigungen (Fachkreise, Nutzungsbedingungen) sind Voraussetzung für die Registrierung. Außerdem speichern wir Zeitpunkt der Registrierung und der letzten Anmeldung.</p>
      <p><b>Passwörter</b> werden ausschließlich als gesalzener Hash (scrypt) gespeichert; wir kennen Ihr Passwort nicht. Nach der Anmeldung erhalten Sie ein Sitzungs-Cookie mit einer Zufallskennung; auf dem Server wird nur ein Hash dieser Kennung gespeichert. Sitzungen enden nach 30 Tagen oder bei Abmeldung; bei einer Passwortänderung werden alle Sitzungen beendet.</p>
      <p><b>Zweck:</b> Bereitstellung des Kontos und der gebuchten Inhalte; das Land dient der Prüfung von Lizenzgebieten und der Umsatzsteuer. <b>Rechtsgrundlage:</b> Art. 6 Abs. 1 lit. b DSGVO. Ohne die Pflichtangaben kann kein Konto angelegt werden. <b>Speicherdauer:</b> bis zur Löschung des Kontos, die Sie jederzeit selbst in den <a href="/account/settings">Kontoeinstellungen</a> vornehmen können.</p>

      <h3>4.3 Lernfortschritt, Merkliste und Teilnahmebestätigungen</h3>
      <p>Wir speichern Wiedergabeposition, Fortschritt, die zuletzt genutzte Sprache, gemerkte Kurse und ausgestellte Teilnahme- oder CME-Nachweise. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO. Speicherdauer: bis zur Kontolöschung.</p>
      <p><b>Wichtig zu Nachweisen:</b> Jeder Nachweis hat eine zufällige, nicht erratbare Kennung und eine Prüfadresse (<span class="mono">/certificates/…</span>). Wer diese Adresse kennt, kann Ihren Namen, den Kurs, die Sprache und das Ausstellungsdatum sehen – damit z. B. ein Arbeitgeber den Nachweis prüfen kann. Geben Sie die Adresse nur weiter, wenn Sie das möchten. Mit der Kontolöschung wird der Nachweis gelöscht.</p>

      <h3>4.4 Lernkalender und E-Mail-Erinnerungen</h3>
      <p>Im Lernkalender speichern wir die geplanten Kurse, Zeitpunkt, Dauer und Ihre optionale Notiz. E-Mail-Erinnerungen sind <b>standardmäßig ausgeschaltet</b>; wenn Sie sie einschalten, speichern wir die gewählten Erinnerungszeitpunkte und Ihre Zeitzone. Jede Erinnerung enthält einen Link zum Abschalten. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (von Ihnen angeforderte Funktion).</p>
      <p>Für den Versand nutzen wir, sofern eingerichtet, den E-Mail-Dienst <b>Resend</b> (Resend, Inc., USA). Übermittelt werden Ihre E-Mail-Adresse, Ihr Vorname, Kurstitel, Termin und ggf. Ihre Notiz. Eine Kopie jeder Nachricht speichern wir zur Nachvollziehbarkeit 90 Tage. Ist kein E-Mail-Dienst eingerichtet, wird nichts versendet.</p>
      <p>Den Kalender können Sie als .ics-Datei herunterladen. Über die Schaltfläche „Google“ öffnen Sie Google Kalender; dabei werden Kurstitel, Termin und Notiz <b>erst durch Ihren Klick</b> an Google (Google LLC, USA, bzw. Google Ireland Ltd.) übertragen, das insoweit eigenverantwortlich handelt.</p>

      <h3>4.5 Zahlungen und Rechnungen</h3>
      <p>Kostenpflichtige Abonnements und Kurse werden, sofern eingerichtet, über <b>Stripe</b> abgewickelt (für Kundinnen und Kunden im EWR: Stripe Payments Europe, Limited, Irland; Konzernunternehmen u. a. in den USA). Wir übermitteln Ihre E-Mail-Adresse, Produkt, Betrag und eine interne Bestellkennung; Zahlungsdaten geben Sie direkt bei Stripe ein, sie erreichen unsere Server nicht. Stripe verarbeitet Daten auch eigenverantwortlich, z. B. zur Betrugsprävention und Erfüllung gesetzlicher Pflichten. ${ph('[Stripe-Datenschutzhinweise verlinken; Rolle und Vertragsgrundlage prüfen]')} Ohne eingerichteten Zahlungsdienst läuft die Plattform im Demo-Modus, in dem kein Geld fließt.</p>
      <p>Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO; für Rechnungen Art. 6 Abs. 1 lit. c DSGVO i. V. m. § 147 AO und § 257 HGB. Rechnungen bewahren wir für die gesetzliche Frist auf ${ph('[derzeit 8 bzw. 10 Jahre – steuerlich prüfen]')}; nach einer Kontolöschung ohne Verknüpfung zum Konto.</p>

      <h3>4.6 Kontakt-, Melde-, Kündigungs- und Partnerformulare</h3>
      <p>Wenn Sie uns über das Kontaktformular, das Formular für rechtliche Meldungen (einschließlich Meldungen nach Art. 16 DSA), die Kündigungsseite oder das Partnerformular schreiben, verarbeiten wir die von Ihnen eingegebenen Daten (z. B. Name, E-Mail-Adresse, Organisation, Nachricht) zur Bearbeitung Ihres Anliegens. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Vertragsbezug, Kündigungen), Art. 6 Abs. 1 lit. c DSGVO (gesetzliche Pflichten, z. B. Kündigungsbestätigung, DSA-Meldeverfahren, Betroffenenanfragen) bzw. Art. 6 Abs. 1 lit. f DSGVO (Beantwortung sonstiger Anfragen).</p>
      <p><b>Speicherdauer:</b> abgeschlossene Anfragen und Kündigungen 3 Jahre (regelmäßige Verjährungsfrist, § 195 BGB), Partneranfragen ohne Vertragsabschluss 2 Jahre; danach automatische Löschung. Offene Anfragen werden bis zu ihrer Erledigung gespeichert.</p>

      <h3>4.7 KI-Übersetzung</h3>
      <p>Für Untertitel, Live-Übersetzung und die Übersetzung der Website nutzen wir, sofern eingerichtet, die KI-Modelle von <b>Anthropic</b> (Anthropic PBC, USA). Übermittelt werden <b>nur Kurstranskripte der lizenzierten Videos und allgemeine Seitentexte</b> (Menüs, Beschreibungen). Bereiche mit personenbezogenen Daten – z. B. Ihr Name, Ihre E-Mail-Adresse, Notizen im Lernkalender, Nachweise und die Verwaltungsansichten – sind technisch von der Übersetzung ausgenommen; zusätzlich werden Texte, die eine E-Mail-Adresse enthalten, serverseitig nie übermittelt. Die Anfragen stellt unser Server, Ihre IP-Adresse wird dabei nicht an Anthropic übertragen. Übersetzungen werden ohne Personenbezug zwischengespeichert. Rechtsgrundlage, soweit überhaupt Personenbezug besteht: Art. 6 Abs. 1 lit. b und f DSGVO. ${ph('[Vertragsbedingungen/Datenverarbeitungsbedingungen mit Anthropic und dortige Speicherdauer prüfen und ergänzen]')}</p>
      <p>Alle KI-Ergebnisse sind gekennzeichnet; Näheres in der <a href="/legal/ki-transparenz">KI-Transparenz</a>.</p>

      <h3>4.8 Sprachausgabe über Ihren Browser</h3>
      <p>Wo keine fertige KI-Tonspur vorliegt, kann die Sprachausgabe Ihres Browsers bzw. Betriebssystems genutzt werden. Je nach Browser und gewählter Stimme kann der vorzulesende Untertiteltext an den Sprachdienst des Herstellers (z. B. Google, Microsoft, Apple) übertragen werden. Das geschieht durch Ihren Browser, nicht durch uns; Kontodaten sind nicht enthalten. Wenn Sie das vermeiden möchten, nutzen Sie den Originalton oder nur Untertitel.</p>

      <h3>4.9 Speicherung auf Ihrem Endgerät (Cookies, localStorage)</h3>
      <p>Details siehe <a href="/legal/cookies">Cookie-Richtlinie</a>. Unbedingt erforderlich und daher ohne Einwilligung (§ 25 Abs. 2 Nr. 2 TDDDG) sind das Sitzungs-Cookie, die von Ihnen gewählte Website-Sprache und die Speicherung Ihrer Datenschutz-Auswahl. Weitere Komfort-Einstellungen speichern wir nur mit Ihrer Einwilligung (§ 25 Abs. 1 TDDDG, Art. 6 Abs. 1 lit. a DSGVO). Die Auswahl können Sie jederzeit über „Cookie-Einstellungen“ am Ende jeder Seite ändern; beim Widerruf werden die optionalen Daten sofort von Ihrem Gerät gelöscht.</p>
      <p><b>Einwilligungsnachweis:</b> Zu jeder Auswahl speichern wir eine zufällige Kennung, die gewählten Kategorien, die Version dieser Erklärung, den Zeitpunkt und – wenn Sie angemeldet sind – Ihre Konto-Kennung (Art. 7 Abs. 1 DSGVO). Speicherdauer: 3 Jahre. Nach 12 Monaten fragen wir erneut.</p>

      <h3>4.10 Sicherheits- und Aktivitätsprotokoll</h3>
      <p>Sicherheitsrelevante Vorgänge (z. B. Registrierung, Anmeldung, Passwort- und E-Mail-Änderung, Datenexport, Ausstellung von Nachweisen) und alle Änderungen durch Administratoren protokollieren wir mit Konto-Kennung und Zeitpunkt, ohne IP-Adresse. Zweck: Schutz vor Missbrauch und Nachvollziehbarkeit (Art. 5 Abs. 2, Art. 32 DSGVO). Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. Speicherdauer: 12 Monate; bei Kontolöschung wird die Verknüpfung zu Ihrer Person sofort entfernt.</p>

      <h2>5. Empfänger</h2>
      <p>Innerhalb unseres Unternehmens erhalten nur Personen mit Administratorrolle Zugriff auf Konto-, Zahlungs- und Anfragedaten. Personen mit der Rolle „Reviewer“ (medizinische Qualitätskontrolle) sehen nur Kurse und Übersetzungen, keine Nutzerdaten. Externe Empfänger:</p>
      <div class="table-wrap"><table class="table"><thead><tr><th>Dienst</th><th>Zweck</th><th>Daten</th><th>Sitz / Drittland</th><th>Grundlage</th></tr></thead><tbody>
        <tr><td>${ph('[Hosting-Anbieter]')}</td><td>Betrieb von Server und Datenbank</td><td>alle oben genannten Daten</td><td>${ph('[Sitz, Serverstandort]')}</td><td>Auftragsverarbeitung, Art. 28 DSGVO ${ph('[AVV abschließen]')}</td></tr>
        <tr><td>Anthropic PBC</td><td>KI-Übersetzung (nur wenn eingerichtet)</td><td>Kurstranskripte, allgemeine Seitentexte (ohne personenbezogene Bereiche)</td><td>USA</td><td>${ph('[AVV/DPA und Übermittlungsgrundlage prüfen]')}</td></tr>
        <tr><td>Resend, Inc.</td><td>Versand von Erinnerungs-E-Mails (nur wenn eingerichtet und von Ihnen eingeschaltet)</td><td>E-Mail-Adresse, Vorname, Kurstitel, Termin, Notiz</td><td>USA</td><td>Auftragsverarbeitung ${ph('[AVV/DPA und Übermittlungsgrundlage prüfen]')}</td></tr>
        <tr><td>Stripe</td><td>Zahlungsabwicklung (nur wenn eingerichtet)</td><td>E-Mail-Adresse, Bestellung, Betrag, Zahlungsdaten (direkt bei Stripe)</td><td>Irland; Konzern u. a. USA</td><td>Art. 6 Abs. 1 lit. b DSGVO ${ph('[Rolle und Vertragsgrundlage prüfen]')}</td></tr>
        <tr><td>Google</td><td>„Google Kalender“-Schaltfläche (nur bei Klick)</td><td>Kurstitel, Termin, Notiz</td><td>USA / Irland</td><td>Ihre Veranlassung; Google handelt eigenverantwortlich</td></tr>
      </tbody></table></div>
      <p>Eine Weitergabe an Behörden erfolgt nur, wenn wir gesetzlich dazu verpflichtet sind.</p>

      <h2>6. Übermittlung in Drittländer</h2>
      <p>Anthropic, Resend und Unternehmen des Stripe-Konzerns haben ihren Sitz in den USA. Eine Übermittlung erfolgt nur, wenn ein Angemessenheitsbeschluss vorliegt – für Unternehmen, die nach dem EU-US Data Privacy Framework zertifiziert sind – oder auf Grundlage von EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO). ${ph('[Für jeden Dienst konkret angeben: DPF-Zertifizierung bzw. abgeschlossene Standardvertragsklauseln]')} Eine Kopie der Garantien erhalten Sie auf Anfrage.</p>
      <p>Wenn Sie die Plattform aus einem Land außerhalb der EU nutzen, z. B. aus Lateinamerika, werden Ihre Daten an unsere Server in ${ph('[Serverstandort]')} übertragen und dort nach dieser Erklärung verarbeitet.</p>

      <h2>7. Speicherdauer im Überblick</h2>
      <div class="table-wrap"><table class="table"><thead><tr><th>Daten</th><th>Speicherdauer</th></tr></thead><tbody>
        <tr><td>Konto, Lernfortschritt, Merkliste, Nachweise, Lernkalender</td><td>bis zur Kontolöschung (jederzeit selbst möglich)</td></tr>
        <tr><td>Sitzungen</td><td>max. 30 Tage, bei Abmeldung sofort</td></tr>
        <tr><td>IP-Adresse (Missbrauchsabwehr, nur im Arbeitsspeicher)</td><td>max. 1 Stunde</td></tr>
        <tr><td>Kopien versendeter E-Mails</td><td>90 Tage, bei Kontolöschung sofort</td></tr>
        <tr><td>Sicherheits- und Aktivitätsprotokoll</td><td>12 Monate</td></tr>
        <tr><td>Einwilligungsnachweise</td><td>3 Jahre</td></tr>
        <tr><td>Abgeschlossene Anfragen, Meldungen, Kündigungen</td><td>3 Jahre</td></tr>
        <tr><td>Partneranfragen ohne Vertrag</td><td>2 Jahre</td></tr>
        <tr><td>Rechnungen</td><td>gesetzliche Aufbewahrungsfrist ${ph('[8 bzw. 10 Jahre – prüfen]')}</td></tr>
        <tr><td>Datensicherungen</td><td>${ph('[Aufbewahrung der Backups festlegen, z. B. 30 Tage]')}</td></tr>
      </tbody></table></div>
      <p>Die Fristen werden durch einen täglichen automatischen Löschlauf umgesetzt.</p>

      <h2>8. Ihre Rechte</h2>
      <p>Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21). Eine Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3).</p>
      <p>Direkt in den <a href="/account/settings">Kontoeinstellungen</a>: Profil und E-Mail-Adresse ändern, alle gespeicherten Daten als Datei exportieren, Cookie-Einstellungen ändern und das Konto löschen. Alle anderen Anliegen über das <a href="/contact?type=privacy">Kontaktformular</a> oder per E-Mail an ${O.email}.</p>
      <p><b>Beschwerderecht:</b> Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO), insbesondere in dem Mitgliedstaat Ihres Aufenthalts, Ihres Arbeitsplatzes oder des mutmaßlichen Verstoßes. Für uns zuständig ist: ${ph('[zuständige Aufsichtsbehörde mit Anschrift]')}.</p>

      <h2>9. Sicherheit</h2>
      <p>Verschlüsselte Übertragung (TLS/HTTPS mit HSTS), gehashte Passwörter (scrypt), HttpOnly- und SameSite-Sitzungscookies, Schutz gegen Cross-Site-Request-Forgery, Begrenzung von Anmeldeversuchen, rollenbasierte Zugriffsrechte, signierte und zeitlich begrenzte Medienlinks, eine strikte Content-Security-Policy sowie die Protokollierung administrativer Vorgänge.</p>

      <h2>10. Hinweise für Nutzerinnen und Nutzer außerhalb der EU</h2>
      <p>Unabhängig von Ihrem Wohnort gilt für unsere Verarbeitung die DSGVO. Zusätzlich können nationale Gesetze gelten, insbesondere:</p>
      <ul>
        <li><b>Brasilien (LGPD, Lei 13.709/2018):</b> Rechte nach Art. 18 LGPD (u. a. Bestätigung und Zugang, Berichtigung, Anonymisierung oder Löschung, Datenübertragbarkeit, Information über Empfänger, Widerruf der Einwilligung). Encarregado (Datenschutzbeauftragte/r nach Art. 41 LGPD): ${ph('[Name, Kontakt]')}. Aufsichtsbehörde: Autoridade Nacional de Proteção de Dados (ANPD).</li>
        <li><b>Mexiko (LFPDPPP 2025):</b> ARCO-Rechte (Zugang, Berichtigung, Löschung, Widerspruch). ${ph('[Ggf. gesondertes „aviso de privacidad“ – rechtlich prüfen]')}</li>
        <li><b>Kolumbien (Ley 1581 de 2012):</b> Recht auf Auskunft, Aktualisierung, Berichtigung und Löschung sowie auf Widerruf der Einwilligung; Aufsichtsbehörde: Superintendencia de Industria y Comercio (SIC).</li>
      </ul>
      <p>Anfragen nach diesen Gesetzen richten Sie bitte ebenfalls über das <a href="/contact?type=privacy">Kontaktformular</a> an uns. ${ph('[Übersetzungen dieser Erklärung ins Spanische und Portugiesische ergänzen]')}</p>

      <h2>11. Änderungen</h2>
      <p>Wir passen diese Erklärung an, wenn sich die Verarbeitung ändert. Bei einer neuen Fassung fragen wir Ihre Cookie-Auswahl erneut ab.</p>`;


    case 'agb': return html`
      <h1>Allgemeine Geschäftsbedingungen (AGB)</h1>
      <h2>§ 1 Geltungsbereich</h2>
      <p>Diese AGB gelten für alle Verträge zwischen ${O.name} („Anbieter“) und Nutzerinnen und Nutzern („Kunden“) über die Plattform MedEdVia. Abweichende Bedingungen des Kunden gelten nicht.</p>
      <h2>§ 2 Leistungen</h2>
      <p>Der Anbieter gewährt Zugang zu lizenzierten medizinischen Fortbildungsinhalten Dritter, einschließlich KI-generierter Untertitel und Audiospuren. Die fachlichen Inhalte stammen von den jeweiligen Originalanbietern. KI-Übersetzungen werden gekennzeichnet; die Originalfassung ist maßgeblich.</p>
      <h2>§ 3 Zielgruppe</h2><p>Das Angebot richtet sich an Angehörige der Gesundheitsberufe, Personen in Weiterbildung und Studierende. Es ersetzt keine ärztliche Beratung oder Behandlung.</p>
      <h2>§ 4 Vertragsschluss</h2>
      <p>Der Vertrag kommt durch Klick auf den Bestellbutton („zahlungspflichtig bestellen“ bzw. „Subscribe — pay now“) und die Bestätigung durch den Anbieter zustande. ${ph('[Bestellprozess und Korrekturmöglichkeiten nach § 312i BGB beschreiben]')}</p>
      <h2>§ 5 Preise und Zahlung</h2>
      <p>Es gelten die zum Zeitpunkt der Bestellung angezeigten Preise. Für Verbraucher in der EU enthalten die Preise die gesetzliche Umsatzsteuer des Wohnsitzlandes. Abonnements werden im Voraus für den jeweiligen Abrechnungszeitraum berechnet.</p>
      <h2>§ 6 Laufzeit und Kündigung</h2>
      <p>Monatsabonnements verlängern sich jeweils um einen Monat, Jahresabonnements nach Ablauf der Erstlaufzeit auf unbestimmte Zeit mit einer Kündigungsfrist von einem Monat (§ 309 Nr. 9 BGB) ${ph('[Modell prüfen]')}. Die Kündigung ist jederzeit im Kundenkonto oder über die Schaltfläche <a href="/cancel">„Verträge hier kündigen“</a> (§ 312k BGB) möglich.</p>
      <h2>§ 7 Widerrufsrecht</h2><p>Verbrauchern steht ein Widerrufsrecht nach Maßgabe der <a href="/legal/widerruf">Widerrufsbelehrung</a> zu.</p>
      <h2>§ 8 Nutzungsrechte</h2><p>Der Kunde erhält ein einfaches, nicht übertragbares Recht zur persönlichen Nutzung der Inhalte während der Vertragslaufzeit. Download, Weitergabe, Mitschnitt und öffentliche Vorführung sind untersagt.</p>
      <h2>§ 9 CME-/CPD-Punkte</h2><p>Fortbildungspunkte werden nur für Kurse vergeben, die ausdrücklich als akkreditiert gekennzeichnet sind, und nur im dort angegebenen Umfang. Ein Anspruch auf Anerkennung durch eine bestimmte Stelle besteht nicht.</p>
      <h2>§ 10 Haftung</h2><p>${ph('[Haftungsklausel durch Rechtsanwalt formulieren lassen — Haftung für Vorsatz, grobe Fahrlässigkeit, Leben/Körper/Gesundheit unbeschränkt]')}</p>
      <h2>§ 11 Schlussbestimmungen</h2><p>Es gilt deutsches Recht unter Ausschluss des UN-Kaufrechts; zwingende Verbraucherschutzvorschriften des Aufenthaltsstaates bleiben unberührt.</p>`;

    case 'widerruf': return html`
      <h1>Widerrufsbelehrung</h1>
      <h2>Widerrufsrecht</h2>
      <p>Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.</p>
      <p>Um Ihr Widerrufsrecht auszuüben, müssen Sie uns (${O.name}, ${O.address}, E-Mail: ${O.email}) mittels einer eindeutigen Erklärung (z. B. per E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren. Sie können dafür das untenstehende Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.</p>
      <h2>Folgen des Widerrufs</h2>
      <p>Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben, unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über Ihren Widerruf bei uns eingegangen ist. Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das Sie bei der ursprünglichen Transaktion eingesetzt haben.</p>
      <h2>Vorzeitiges Erlöschen des Widerrufsrechts</h2>
      <p>Bei Verträgen über digitale Inhalte erlischt das Widerrufsrecht, wenn wir mit der Vertragserfüllung begonnen haben, nachdem Sie ausdrücklich zugestimmt haben, dass wir vor Ablauf der Widerrufsfrist mit der Ausführung beginnen, Sie Ihre Kenntnis davon bestätigt haben, dass Sie durch Ihre Zustimmung mit Beginn der Vertragserfüllung Ihr Widerrufsrecht verlieren, und wir Ihnen eine Bestätigung zur Verfügung gestellt haben (§ 356 Abs. 5 BGB).</p>
      <h2>Muster-Widerrufsformular</h2>
      <p>An ${O.name}, ${O.address}, ${O.email}:<br>Hiermit widerrufe(n) ich/wir den von mir/uns abgeschlossenen Vertrag über die Bereitstellung der folgenden digitalen Inhalte/Dienstleistung: ___ — Bestellt am: ___ — Name: ___ — Anschrift: ___ — Datum: ___</p>`;

    case 'cookies': return html`
      <h1>Cookie-Richtlinie</h1>
      <p>Wir speichern so wenig wie möglich auf Ihrem Endgerät und setzen <b>keine Cookies von Drittanbietern</b>, keine Analyse- und keine Werbe-Technologien ein. Folgende Einträge werden verwendet:</p>
      <div class="table-wrap"><table class="table"><thead><tr><th>Name</th><th>Typ</th><th>Zweck</th><th>Kategorie</th><th>Dauer</th></tr></thead><tbody>
        <tr><td class="mono">mt_session</td><td>Cookie (HttpOnly, SameSite=Lax, bei HTTPS Secure)</td><td>Anmeldung / Sitzung (Zufallskennung)</td><td>Unbedingt erforderlich</td><td>30 Tage bzw. bis zur Abmeldung</td></tr>
        <tr><td class="mono">mt_site_lang</td><td>localStorage</td><td>Die von Ihnen ausdrücklich gewählte Sprache der Website</td><td>Unbedingt erforderlich</td><td>bis Sie sie ändern oder den Browserspeicher löschen</td></tr>
        <tr><td class="mono">mt_consent</td><td>localStorage</td><td>Speichert Ihre Datenschutz-Auswahl (Kategorien, zufällige Kennung, Version, Zeitpunkt)</td><td>Unbedingt erforderlich</td><td>12 Monate, danach neue Abfrage</td></tr>
        <tr><td class="mono">mt_pref_*</td><td>localStorage</td><td>Komfort: Player-Sprache, Untertitel-Stil, Stimme, Fortsetzungsposition ohne Konto, Währung, Kataloganzeige, zwischengespeicherte Seitenübersetzungen</td><td>Präferenzen (nur mit Einwilligung)</td><td>bis zum Widerruf; beim Widerruf sofort gelöscht</td></tr>
      </tbody></table></div>
      <p style="margin-top:16px">Ohne Einwilligung in „Präferenzen“ gelten Ihre Einstellungen nur für den aktuellen Besuch. Optionale Einträge sind nicht vorausgewählt; „Reject optional“ (optionale ablehnen) ist ebenso einfach und gleich gestaltet wie „Accept all“. Jede Auswahl wird mit Zeitpunkt und Version dokumentiert (siehe <a href="/legal/datenschutz">Datenschutzerklärung</a>, Abschnitt 4.9). Ihre Auswahl können Sie jederzeit ändern oder widerrufen: <button class="link-btn" data-action="cookie-settings">Cookie-Einstellungen öffnen</button> – der Link steht auch am Ende jeder Seite.</p>
      <p>Rechtsgrundlage: § 25 Abs. 2 Nr. 2 TDDDG für unbedingt erforderliche Einträge; § 25 Abs. 1 TDDDG i. V. m. Art. 6 Abs. 1 lit. a DSGVO für Präferenzen.</p>`;

    case 'urheberrecht': return html`
      <h1>Urheberrechtliche Hinweise</h1>
      <p>Alle auf MedEdVia veröffentlichten Fortbildungsinhalte sind urheberrechtlich geschützt (UrhG). Die Rechte an den Originalinhalten liegen bei den jeweiligen Anbietern bzw. Urhebern.</p>
      <h2>Lizenzierung</h2>
      <p>Wir veröffentlichen ausschließlich Inhalte, für die uns die erforderlichen Rechte eingeräumt wurden — insbesondere zur Nutzung des Originalvideos, zur KI-gestützten Übersetzung (Bearbeitung, § 23 UrhG), zur Erstellung von Untertiteln und KI-Audiospuren, zur kommerziellen Verwertung, zur öffentlichen Zugänglichmachung (§ 19a UrhG) in den lizenzierten Gebieten sowie zur technischen Speicherung und Verarbeitung. Jede Veröffentlichung wird gegen ein internes Lizenzregister geprüft; ohne vollständige Rechtefreigabe ist eine Veröffentlichung technisch gesperrt.</p>
      <h2>Übersetzungen</h2><p>Übersetzungen und KI-Audiospuren sind Bearbeitungen der Originalwerke und werden nur mit Zustimmung der Rechteinhaber erstellt.</p>
      <h2>Nutzung durch Kunden</h2><p>Eine Vervielfältigung, Weitergabe oder öffentliche Wiedergabe der Inhalte ist nicht gestattet.</p>
      <h2>Rechtsverletzungen melden</h2><p>Wenn Sie der Ansicht sind, dass Inhalte Ihre Rechte verletzen, nutzen Sie bitte unser <a href="/legal/meldung?type=copyright">Meldeformular</a>. Gemeldete Inhalte werden unverzüglich geprüft und bei begründetem Verdacht vorläufig gesperrt (Notice-and-Takedown, Art. 16 DSA).</p>`;

    case 'ki-transparenz': return html`
      <h1>KI-Transparenzinformationen</h1>
      <p>Wir setzen künstliche Intelligenz ein, um medizinische Fortbildungen sprachlich zugänglich zu machen. Wir informieren Sie offen darüber, wo und wie.</p>
      <h2>Wofür wir KI einsetzen</h2>
      <ul><li><b>Übersetzung</b> von Transkripten / Untertiteln (Large Language Model, ${ph('[Anbieter/Modell, z. B. Anthropic Claude]')})</li>
        <li><b>Sprachausgabe</b> (Text-to-Speech) in der Zielsprache — in der Demo über die Sprachsynthese Ihres Browsers</li></ul>
      <h2>Kennzeichnung</h2>
      <p>KI-generierte Untertitel und Audiospuren sind im Player und auf der Kursseite als „AI“ gekennzeichnet, zusammen mit ihrem Prüfstatus („medizinisch geprüft“ / „nicht geprüft“). Synthetische Stimmen werden nicht als echte Personen ausgegeben (Art. 50 EU AI Act, soweit anwendbar).</p>
      <h2>Qualitätskontrolle</h2>
      <p>Vor der Freigabe einer Sprache prüft eine fachlich qualifizierte Person die Übersetzung auf Fachterminologie, Sinntreue und zeitliche Synchronität und dokumentiert ihre Entscheidung. Änderungen am Original setzen alle Übersetzungen automatisch in den Prüfstatus zurück.</p>
      <h2>Grenzen</h2>
      <p>Maschinelle Übersetzungen können trotz Prüfung Fehler enthalten. Maßgeblich ist stets die Originalfassung. Bitte melden Sie Fehler über „Report an error“ auf der Kursseite.</p>
      <h2>Demo-Hinweis</h2>
      <p>Die Übersetzungen der Demo-Kurse wurden <b>nicht</b> medizinisch geprüft und dienen ausschließlich der Vorführung der Plattform.</p>`;

    case 'haftungsausschluss': return html`
      <h1>Medizinischer Haftungsausschluss</h1>
      <p>Die Inhalte auf MedEdVia dienen ausschließlich der Fort- und Weiterbildung von Fachpersonal im Gesundheitswesen. Sie stellen keine medizinische Beratung, Diagnose oder Therapieempfehlung für einzelne Patientinnen und Patienten dar.</p>
      <ul><li>Medizinisches Wissen entwickelt sich ständig weiter. Prüfen Sie Angaben, insbesondere Dosierungen und Grenzwerte, anhand aktueller Leitlinien, Fachinformationen und lokaler Protokolle.</li>
        <li>Die fachliche Verantwortung für die Originalinhalte liegt bei den jeweiligen Anbietern und Referierenden.</li>
        <li>Übersetzungen werden KI-gestützt erstellt; maßgeblich ist die Originalfassung.</li>
        <li>Die Anwendung erlernter Inhalte liegt in der Verantwortung der jeweiligen Fachperson.</li></ul>
      <p>Die Demo-Inhalte dieser Installation sind fiktive Beispielkurse und keine klinische Handlungsempfehlung.</p>`;

    case 'cme-akkreditierung': return html`
      <h1>Informationen zur CME-/CPD-Akkreditierung</h1>
      <p>Fortbildungspunkte werden nicht von MedEdVia, sondern von den zuständigen Stellen vergeben. Wir zeigen für jeden Kurs den tatsächlichen Status an und erfinden keine Punkte oder Zertifizierungen.</p>
      <h2>Übersetzung ist nicht gleich Akkreditierung</h2>
      <p>Eine Akkreditierung gilt für eine bestimmte Fortbildungsmaßnahme, häufig für eine bestimmte Sprache, ein bestimmtes Gebiet und einen bestimmten Zeitraum. Eine Übersetzung führt nicht automatisch zu einer Anerkennung in einem anderen Land oder durch eine andere Stelle.</p>
      <h2>Relevante Systeme (Auswahl)</h2>
      <ul><li><b>Deutschland:</b> Zertifizierung durch die Landesärztekammern (CME-Punkte, Fortbildungsordnung)</li>
        <li><b>USA:</b> ACCME-akkreditierte Anbieter; AMA PRA Category 1 Credit™</li>
        <li><b>Vereinigtes Königreich:</b> CPD-Systeme, u. a. der Royal Colleges</li>
        <li><b>Europa:</b> nationale Systeme; europäische Anerkennung z. B. über UEMS-EACCME®</li>
        <li><b>Weitere:</b> nationale Kammern und Fachgesellschaften</li></ul>
      <h2>Statusanzeige auf der Plattform</h2>
      <ul><li><b>Nicht akkreditiert</b> — keine Punkte; nur Teilnahmenachweis</li>
        <li><b>Akkreditierung beantragt</b> — derzeit keine Punkte</li>
        <li><b>Akkreditiert</b> — mit Angabe der Stelle, Referenznummer, Punktzahl, Gültigkeit und ggf. Sprachfassungen; nur nach Prüfung des Nachweises durch uns</li>
        <li><b>Abgelaufen</b> — keine Punkte mehr</li></ul>
      <p>Die Demo-Kurse dieser Installation sind sämtlich nicht akkreditiert.</p>`;
    default: return null;
  }
}

function reportForm(q) {
  const u = state.user;
  const types = [['copyright', 'Urheberrechtsverletzung / copyright infringement'], ['translation_error', 'Übersetzungsfehler / translation error'], ['medical_content', 'Medizinischer Inhalt / medical content concern'], ['privacy', 'Datenschutz / privacy request'], ['legal', 'Sonstige rechtliche Anfrage / other legal request']];
  return html`
    <h1>Rechtliche Meldungen</h1>
    <p>Kontakt für rechtliche Anfragen, Urheberrechtsverletzungen und inhaltliche Beanstandungen (Meldeverfahren nach Art. 16 DSA). Alternativ per E-Mail: ${ph(state.legalOp?.email || '[E-Mail]')}</p>
    <form class="panel" id="report" novalidate>
      <div class="form-grid">
        <label class="field full"><span>Art der Meldung</span><select name="type">${types.map(([v, l]) => html`<option value="${v}" ${q.type === v ? 'selected' : ''}>${l}</option>`)}</select></label>
        <label class="field"><span>Name</span><input name="name" required maxlength="120" value="${u ? `${u.firstName} ${u.lastName}` : ''}"></label>
        <label class="field"><span>E-Mail</span><input name="email" type="email" required value="${u?.email || ''}"></label>
        <label class="field"><span>Organisation / Rechteinhaber <small>(optional)</small></span><input name="organisation" maxlength="200"></label>
        <label class="field"><span>Betroffener Kurs <small>(Kurs-Kennung, optional)</small></span><input name="courseSlug" maxlength="120" value="${q.course || ''}"></label>
        <label class="field full"><span>URL / Fundstelle <small>(optional)</small></span><input name="referenceUrl" maxlength="500"></label>
        <label class="field full"><span>Beschreibung</span><textarea name="description" required maxlength="6000" rows="6" placeholder="Bitte beschreiben Sie den Sachverhalt so genau wie möglich (bei Übersetzungsfehlern: Zeitpunkt im Video, Sprache, korrekte Formulierung)."></textarea></label>
      </div>
      <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      <label class="check" data-gf><input type="checkbox" name="goodFaith"> <span>Ich versichere, dass die Angaben nach bestem Wissen richtig und vollständig sind und ich berechtigt bin, im Namen des Rechteinhabers zu handeln.</span></label>
      <label class="check"><input type="checkbox" name="privacyAccepted" required> <span>Ich habe die <a href="/legal/datenschutz" target="_blank">Datenschutzerklärung</a> gelesen.</span></label>
      <button class="btn btn-primary" type="submit">Meldung absenden</button>
    </form>`;
}

export default {
  title: (ctx) => PAGES.find(([k]) => k === ctx.params.page)?.[1] || 'Rechtliches',
  async render(ctx) {
    const page = ctx.params.page;
    if (!PAGES.some(([k]) => k === page)) { const e = new Error('Seite nicht gefunden.'); e.status = 404; throw e; }
    const { operator, policyVersion } = await get('/api/legal/operator');
    state.legalOp = operator;
    const body = page === 'meldung' ? reportForm(ctx.query) : content(page, operator, policyVersion);
    return html`<div class="container legal-layout">
      <nav class="legal-nav" aria-label="Rechtliches">${PAGES.map(([k, l]) => html`<a href="/legal/${k}" class="${k === page ? 'active' : ''}">${l}</a>`)}</nav>
      <article class="prose" lang="de">
        <div class="draft-banner">${icon('alert', 18)}<span><b>ENTWURF</b> — automatisch erstellter Rechtstext. Vor dem kommerziellen Start muss dieser Text anwaltlich geprüft und angepasst werden. Gelb markierte Angaben sind Platzhalter. <span lang="en">(Draft legal text — requires review by a lawyer before commercial launch.)</span></span></div>
        ${body}
      </article></div>`;
  },
  mount(root) {
    const form = root.querySelector('#report'); if (!form) return;
    const sync = () => { root.querySelector('[data-gf]').hidden = form.type.value !== 'copyright'; };
    form.type.addEventListener('change', sync); sync();
    form.addEventListener('submit', async (e) => {
      e.preventDefault(); formError(form, '');
      const btn = form.querySelector('[type=submit]'); setBusy(btn, true);
      try {
        const r = await post('/api/complaints', formData(form));
        form.innerHTML = String(html`<div class="notice ok">${icon('check', 18)}<span>Vielen Dank. Ihre Meldung ist eingegangen (Referenz <b>${r.reference}</b>). Wir prüfen sie unverzüglich.</span></div>`);
      } catch (err) { formError(form, err.message); setBusy(btn, false); }
    });
  },
};

export { raw };
