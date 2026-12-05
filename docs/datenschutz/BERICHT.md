# MedEdVia – Abschlussbericht: Namensänderung und Datenschutz (ENTWURF)

Stand: 05.12.2026 · Grundlage: der Code dieses Repositorys (Branch `feature/medtranslate-platform`).
Dieser Bericht ist **keine Rechtsberatung**. Punkte mit „offen“ oder „[prüfen]“ müssen fachlich geprüft werden.

Weitere Unterlagen in diesem Ordner:
- [`VVT.md`](VVT.md) – Verzeichnis von Verarbeitungstätigkeiten (Art. 30 DSGVO)
- [`TOM-und-Loeschkonzept.md`](TOM-und-Loeschkonzept.md) – TOMs (Art. 25, 32), Löschkonzept, Umsetzung der Betroffenenrechte
- [`Datenpannen.md`](Datenpannen.md) – Verfahren bei Datenschutzverletzungen (Art. 33, 34)

---

## 1. Wo wurde der Name MedEdVia geändert?

| Bereich | Stelle |
|---|---|
| Logo (Header, Footer, Login/Registrierung, Admin) | `public/js/app.js` `logo()` → „MedEd**Via**“; Website-Übersetzungsleiste `public/js/pagetx.js` |
| Slogan „Medical Education Without Borders.“ | Footer jeder Seite (`public/js/app.js`, Stil `.footer-slogan` in `public/css/app.css`), Browser-Titel, Meta-Beschreibung, Web-App-Manifest |
| Browser-/Meta-Titel, Meta-Beschreibung | `public/index.html` (`<title>`, `description`, `application-name`, `og:site_name`), Seitentitel „… · MedEdVia“ in allen Views, Startseite `views/home.js` |
| Seiteninhalte | Über uns, Technologie, FAQ, Katalog, Checkout, Konto, Zertifikat, Planer, Admin, Rechtstexte (`public/js/views/*.js`) |
| E-Mail-Vorlagen | Erinnerungen und Systemmails (`server/services/reminders.js`, `server/routes/plan.js`), Standardabsender `MAIL_FROM` (`server/config.js`, `.env.example`) |
| Interne Markennamen | `package.json`/`package-lock.json` (`mededvia`), KI-Übersetzungsprompt (`server/services/translation.js`), Kalenderdatei `mededvia-plan.ics` mit UID `@mededvia`, Datenexport `mededvia-data-export.json`, Demo-Admin `admin@mededvia.local`, CSRF-Header-Wert `mededvia`, Datenbankdatei `data/mededvia.db` (eine vorhandene `medtranslate.db` wird weiterverwendet) |
| Statische Demo und Medien | `tools/build-static.mjs`, `public/js/static-api.js`, Lehrvideo-Folien (`tools/slides/render-slides.mjs`) – alle 11 Videos und Poster neu gerendert, Originalton erhalten |
| Dokumentation | `README.md`, `docs/GO-LIVE.md`, `.env.example` |

**Bewusst nicht umbenannt** (rein technisch, für Nutzer unsichtbar): die Speicherschlüssel `mt_session`, `mt_consent`, `mt_site_lang` und `mt_pref_*`. Eine Umbenennung hätte alle bestehenden Anmeldungen und Einwilligungen ungültig gemacht. Ebenfalls unverändert sind Repository- und Branch-Name.

## 2. Welche personenbezogenen Daten verarbeitet die Website?

Die Tabellen- und Fristangaben stehen im Detail in [`VVT.md`](VVT.md).

- **Besucher ohne Konto:** IP-Adresse. Sie wird nur im Arbeitsspeicher für das Rate-Limiting gehalten, nicht in Dateien oder der Datenbank. Dazu kommen die Zugriffsprotokolle des Hosters bzw. Reverse-Proxys, falls vorhanden; diese liegen außerhalb dieses Codes (**offen**). Im Browser liegen die Sprachwahl, die Cookie-Auswahl und optional, nur nach Einwilligung, Präferenzen. Bei einer Einwilligungsentscheidung wird ein Nachweis mit Zufalls-ID gespeichert.
- **Registrierte Nutzer:**
  - Vorname, Nachname, E-Mail, Passwort-Hash (scrypt), Land, bevorzugte Sprache, freiwillig Beruf und Fachgebiet, Rolle, Zeitstempel
  - Sitzungen (nur als Hash)
  - Lernfortschritt, Merkliste, Teilnahmenachweise (öffentlich prüfbar über eine Zufalls-ID)
  - Lernkalender mit Notizen
  - Erinnerungseinstellungen und Zeitzone (nur mit Opt-in)
  - Kopien versandter E-Mails
  - Einwilligungen
  - Aktivitätsprotokoll (ohne IP)
- **Käufer:** Abos, Käufe, Rechnungen mit Rechnungsname und -E-Mail. Zahlungsdaten (Karte o. Ä.) gibt der Käufer nur bei Stripe ein; sie gelangen nicht auf den eigenen Server.
- **Anfragende** (Kontakt, Meldungen, Datenschutzanfragen, Kündigungen, Partneranfragen): Name, E-Mail, Organisation, Nachrichtentext.
- **Datensicherungen:** vollständige Kopie der Datenbank.

Gesundheitsdaten von Patienten werden nicht verarbeitet. Die Fallbeispiele sind fiktive Kompositfälle.

## 3. Welche externen Dienste erhalten Zugriff?

Alle Angaben sind aus dem Code ermittelt. Die Dienste 1–3 sind **nur aktiv, wenn der jeweilige Schlüssel gesetzt ist**. In der aktuellen Demo ist keiner davon angeschlossen.

| Dienst | Wann | Welche Daten | Drittland |
|---|---|---|---|
| **Anthropic** (KI-Übersetzung) | `ANTHROPIC_API_KEY` gesetzt | Kurstranskripte und allgemeine Seitentexte. Persönliche Bereiche (Namen, E-Mails, Notizen, Admin-Inhalte) sind technisch ausgeschlossen. Die Anfrage kommt vom Server, deshalb geht keine Nutzer-IP an Anthropic. | USA |
| **Stripe** (Zahlung) | `STRIPE_SECRET_KEY` gesetzt | E-Mail, Produkt, Betrag, interne IDs; Zahlungsdaten gibt der Käufer direkt bei Stripe ein | Irland/USA |
| **Resend** (E-Mail-Versand) | `RESEND_API_KEY` gesetzt | E-Mail-Adresse, Vorname, Kurstitel, Termin, Notiz (nur Lernerinnerungen und Test-Mail; Opt-in) | USA |
| **Google Kalender** | nur wenn der Nutzer auf „Google Calendar“ klickt | Kurstitel, Zeit, Notiz (über die Link-URL); IP und Browserdaten an Google | USA |
| **Sprachausgabe des Browsers** | wenn „Vorlesen“ genutzt wird | vorgelesener Kurstext; je nach Browser bzw. Betriebssystem ggf. an dessen Anbieter | abhängig vom Browser (**offen**) |
| **Hoster** | immer | alle Server-Daten | **offen** – Anbieter unbekannt |

**Nicht vorhanden (geprüft):** Analyse- oder Tracking-Dienste, Werbung, Newsletter, Social-Media-Plugins, externe Schriftarten, CDNs, Chat-Widgets und eingebettete Fremdvideos. Die Content-Security-Policy erlaubt nur eigene Quellen.

## 4. Welche Maßnahmen wurden umgesetzt?

**Cookie-Banner und Einwilligung**
- Es gibt nur zwei Kategorien: „unbedingt erforderlich“ (Anmelde-Cookie, Sprachwahl, die Auswahl selbst) und „Präferenzen“ (optional).
- Die irreführende, ungenutzte Kategorie „Analytics“ wurde entfernt. Serverseitig wird sie immer als nicht erteilt protokolliert.
- „Optionale ablehnen“ ist genauso gestaltet wie „Alle akzeptieren“. Nichts ist vorausgewählt.
- Optionale Speicherung findet erst nach Einwilligung statt. Bei Widerruf werden die optionalen Daten sofort vom Gerät gelöscht.
- Der Nachweis wird in `consent_log` gespeichert (Zufalls-ID, Kategorien, Policy-Version, Zeit). Nach 12 Monaten oder bei einer neuen Policy-Version wird erneut gefragt.
- Ein dauerhafter Link „Cookie-Einstellungen“ steht im Footer jeder Seite und in den Kontoeinstellungen.

**KI-Übersetzung**
- Persönliche Bereiche sind mit `data-private` gekennzeichnet und werden nie an den Übersetzungsdienst geschickt. Das betrifft Avatar, Begrüßung, Checkout-Daten, Kalendernotizen, Zertifikatsinhaber, Admin-Inhalte und die Willkommensmeldung.
- Zusätzlich gibt es einen serverseitigen Filter für Texte mit E-Mail-Adressen.

**Betroffenenrechte**
- E-Mail-Änderung mit Passwortbestätigung (neu).
- Vollständiger Datenexport als JSON (erweitert um Sitzungen, Notizen, Erinnerungen, E-Mail-Kopien, Einwilligungen, Anfragen und Aktivitätsprotokoll).
- Die Kontolöschung entfernt jetzt auch E-Mail-Kopien und entkoppelt das Aktivitätsprotokoll. Rechnungen bleiben wegen der gesetzlichen Aufbewahrung erhalten, ohne Kontobezug.
- Datenschutzanfragen lassen sich über das Kontaktformular stellen (`/contact?type=privacy`). Ein direkter Link steht in den Kontoeinstellungen.

**Löschkonzept**
- Automatische Löschung beim Start und täglich (`server/services/retention.js`): E-Mail-Kopien nach 90 Tagen, Audit-Log nach 12 Monaten, Einwilligungsnachweise nach 3 Jahren, abgeschlossene Anfragen und Kündigungen nach 3 Jahren, Partneranfragen ohne Vertrag nach 2 Jahren.
- Alle Fristen sind per `RETENTION_*` anpassbar.

**Sicherheit (TOMs)**
- `X-Forwarded-For` wird nur mit `TRUST_PROXY=true` vertraut. Vorher war das Rate-Limit damit umgehbar.
- Das Admin-Initialpasswort steht im Produktivbetrieb nicht mehr im Log, sondern in einer geschützten Datei (Rechte 600).
- Startwarnung, wenn der Produktivbetrieb ohne HTTPS läuft.
- Backup-Werkzeug `npm run backup`: konsistente Kopie, Rechte 600, Rotation.
- Google-Kalender-Link mit `noreferrer` und einem Hinweis auf die Übermittlung an Google.
- Bereits vorhanden und geprüft: scrypt-Passwörter, gehashte Sitzungen, HttpOnly-/Secure-Cookies, CSRF-Schutz, strikte CSP, Rollen user/reviewer/admin, Audit-Log ohne IP, signierte Medien-URLs.

**Rechtstexte und Dokumentation**
- Neue Datenschutzerklärung (Art. 13/14) mit 11 Abschnitten.
- Neue Cookie-Richtlinie.
- VVT, TOMs/Löschkonzept und Datenpannen-Verfahren.

**Tests:** 3 neue automatische Tests (Export, E-Mail-Änderung, Einwilligung, Löschung; Löschfristen; keine Übersetzung von E-Mail-Texten).

## 5. Stimmt die Datenschutzerklärung mit der Umsetzung überein?

Ja, soweit es den Code betrifft. Jeder Abschnitt beschreibt nur Verarbeitungen, die tatsächlich umgesetzt sind: Speicherschlüssel, Tabellen, Fristen, Dienste und Bedingungen. Dienste, die nur mit Schlüssel aktiv sind, sind als solche gekennzeichnet.

Was der Code nicht klären kann, steht als gelb markierter Platzhalter in der Erklärung, zum Beispiel Hoster, Hoster-Logs, Backup-Aufbewahrung, AVV und Übermittlungsgrundlagen sowie die Aufsichtsbehörde.

Zwei Einschränkungen:
- Die Erklärung muss erneut angepasst werden, sobald ein Dienst hinzukommt oder sich eine Frist ändert.
- Die Fristen in der Erklärung entsprechen den Standardwerten. Wer `RETENTION_*` ändert, muss den Text nachziehen.

## 6. Offene rechtliche und technische Punkte

**Technisch**
1. **Hoster unbekannt.** Anbieter, Serverstandort, Zugriffsprotokolle und deren Speicherdauer sind nicht feststellbar.
2. **Keine 2-Faktor-Authentifizierung** für Admin-Konten.
3. **E-Mail-Änderung ohne Bestätigungslink** an die neue Adresse. Abgesichert ist sie nur durch das Passwort. Ein Bestätigungslink setzt einen angeschlossenen Mail-Dienst voraus.
4. **Rechnungen werden nicht automatisch gelöscht.** Nach Ablauf der Aufbewahrungsfrist muss das manuell geschehen.
5. **Keine Regel für inaktive Konten.**
6. **Backups:** Das Werkzeug ist vorhanden. Zeitplan (Cron), Verschlüsselung, Ablage an einem zweiten Ort und Wiederherstellungstests fehlen.
7. **Öffentlicher Zertifikats-Prüflink** zeigt den Namen des Inhabers. Das ist gewollt (Prüfbarkeit), muss aber in der Abwägung bestätigt werden.
8. **Sprachausgabe des Browsers:** Ob Text an Browser- oder OS-Anbieter geht, hängt vom Gerät ab. Die Erklärung weist darauf hin.
9. **Übersetzungsfilter:** Er schützt gekennzeichnete Bereiche und E-Mail-Adressen. Freitext, den Nutzer selbst in übersetzte Bereiche schreiben, erkennt er nicht vollständig. Neue Ansichten mit persönlichen Daten müssen deshalb ebenfalls `data-private` erhalten.

**Rechtlich**
1. **AVV/DPA** mit Hoster, Anthropic, Resend und Stripe (bei Stripe die Rolle klären: Auftragsverarbeiter oder eigener Verantwortlicher).
2. **Drittlandübermittlung USA:** je Dienst prüfen, ob eine EU-US-DPF-Zertifizierung besteht oder Standardvertragsklauseln abgeschlossen sind, plus Transfer-Folgenabschätzung.
3. **Datenschutzbeauftragte/r:** Benennungspflicht nach Art. 37 DSGVO / § 38 BDSG prüfen.
4. **Aufbewahrungsfristen:** 8 Jahre für Buchungsbelege nach § 147 AO in der seit 2025 geltenden Fassung und 10 Jahre für Bücher und Abschlüsse. Mit Steuerberater klären.
5. **Datenschutzerklärung auf Spanisch und Portugiesisch:** Für Zielgruppen in Lateinamerika nötig. Die Übersetzung sollte fachlich geprüft werden und nicht nur maschinell erfolgen.
6. **Ausländisches Recht** (siehe Abschnitt 7 unten).
7. **TDDDG § 25:** Die Einordnung von Sprachwahl und Anmelde-Cookie als „unbedingt erforderlich“ bestätigen lassen.

### Internationales Recht – was gilt sicher, was nur unter Bedingungen?

| Rechtsordnung | Status für MedEdVia |
|---|---|
| **DSGVO, BDSG, TDDDG** (EU/Deutschland) | **Gilt jetzt**, sofern der Betreiber in der EU niedergelassen ist (Art. 3 Abs. 1 DSGVO). Bei Sitz außerhalb der EU gilt die DSGVO über Art. 3 Abs. 2, sobald Personen in der EU gezielt angesprochen werden. |
| **Brasilien – LGPD** (Lei 13.709/2018) | **Gilt, sobald** Personen in Brasilien gezielt angesprochen werden (z. B. Portugiesisch als Fokussprache, Marketing für Brasilien) oder Daten in Brasilien erhoben werden (Art. 3 LGPD). Beim geplanten Start ist das wahrscheinlich der Fall. Folgen: Encarregado (Art. 41) benennen, Betroffenenrechte nach Art. 18, Vorfallmeldung an die ANPD (Res. CD/ANPD 15/2024), Transfers nach Res. CD/ANPD 19/2024 (Standardklauseln). |
| **Mexiko – LFPDPPP** (neues Gesetz seit 21.03.2025) | **Gilt nur unter Bedingungen:** bei Niederlassung, Mitteln oder Verarbeitung in Mexiko oder bei gezieltem Angebot dorthin. Ob ein reines Online-Angebot aus dem Ausland erfasst ist, muss geprüft werden. Dann ist ein „aviso de privacidad“ auf Spanisch nötig. Die Aufsicht liegt bei der Secretaría Anticorrupción y Buen Gobierno, das INAI wurde aufgelöst. |
| **Kolumbien – Ley 1581/2012** | **Gilt nur unter Bedingungen:** bei Verarbeitung in Kolumbien. Ob ein ausländischer Online-Anbieter erfasst ist, ist umstritten (Praxis der SIC). Bei Niederlassung oder bestimmter Größe ggf. Registrierung im RNBD. Transfers nach Art. 26 nur in Länder mit angemessenem Schutzniveau oder per „declaración de conformidad“. |
| **Chile – Ley 21.719** | **Gilt noch nicht.** Inkrafttreten nach Verschiebung durch Ley 21.855 voraussichtlich am 15.10.2027 [im Diario Oficial prüfen]. Bis dahin gilt das alte Gesetz Ley 19.628. |
| **Argentinien, Peru, Uruguay u. a.** | Haben eigene Datenschutzgesetze. Ob sie gelten, hängt von Niederlassung oder gezielter Ansprache ab. **Offen**, nur bei konkreter Expansion prüfen. |

## 7. Was muss der Betreiber selbst ergänzen?

**Umgebungsvariablen** (`.env`; erscheinen automatisch in Impressum und Datenschutzerklärung):
`OPERATOR_NAME`, `OPERATOR_ADDRESS`, `OPERATOR_REPRESENTATIVE`, `OPERATOR_EMAIL`, `OPERATOR_PHONE`, `OPERATOR_REGISTER`, `OPERATOR_VAT_ID`, `OPERATOR_DPO`. Außerdem `PUBLIC_URL` (https), `NODE_ENV=production`, `ADMIN_PASSWORD` und bei Betrieb hinter einem Proxy `TRUST_PROXY=true`.

**Platzhalter im Text** (gelb markiert in `public/js/views/legal.js`):
- Hosting-Anbieter, Sitz, Serverstandort, Speicherdauer der Hoster-Logs
- Aufbewahrungsdauer der Backups und Backup-Speicherort
- zuständige Aufsichtsbehörde mit Anschrift
- AVV bzw. Übermittlungsgrundlage je Dienst (Anthropic, Resend, Stripe) sowie Speicherdauer bei Anthropic
- steuerliche Aufbewahrungsfrist (8 bzw. 10 Jahre)
- spanische und portugiesische Fassung der Erklärung
- ggf. ein „aviso de privacidad“ für Mexiko
- Encarregado für Brasilien

**Organisatorisch:**
- AVVs abschließen
- Backup-Cron einrichten
- Admin-Konten personalisieren
- Meldeverantwortliche in `Datenpannen.md` eintragen
- Regel für inaktive Konten festlegen

## 8. Was muss vor dem öffentlichen Betrieb ein Datenschutzexperte oder Rechtsanwalt prüfen?

1. Datenschutzerklärung, Cookie-Richtlinie und Impressum insgesamt, einschließlich der gewählten Rechtsgrundlagen (insbesondere Art. 6 Abs. 1 lit. f für Rate-Limiting, Audit-Log und öffentliche Zertifikatsprüfung).
2. Einordnung der Speicherungen nach § 25 TDDDG (unbedingt erforderlich oder einwilligungspflichtig) und die Gestaltung des Banners.
3. AVVs und Drittlandübermittlungen (DPF, Standardvertragsklauseln, Transfer-Folgenabschätzung) für Hoster, Anthropic, Resend und Stripe.
4. Pflicht zur Benennung einer/eines Datenschutzbeauftragten, zuständige Aufsichtsbehörde, ggf. EU-Vertreter (Art. 27), falls der Sitz außerhalb der EU liegt.
5. Lösch- und Aufbewahrungsfristen (mit Steuerberater: § 147 AO, § 257 HGB).
6. Ob eine Datenschutz-Folgenabschätzung (Art. 35) nötig ist. Nach heutigem Stand eher nicht, weil keine Gesundheitsdaten von Patienten und kein Profiling verarbeitet werden. Das sollte aber bestätigt werden.
7. Ausländisches Recht vor dem Markteintritt: LGPD (Brasilien) mit Encarregado und ANPD-Pflichten; Mexiko (LFPDPPP, aviso de privacidad); Kolumbien (Anwendbarkeit, RNBD, Transfers); Chile ab 2027.
8. Spanische und portugiesische Fassungen der Rechtstexte.
9. Technische Prüfung vor dem Start: Penetrationstest bzw. Sicherheitsprüfung, TLS-Konfiguration beim Hoster, 2FA für Admins.

---

**Quellen (internationale Angaben, Stand Recherche 12/2026):**
- Mexiko, LFPDPPP: Cámara de Diputados – Gesetzestext (diputados.gob.mx); Hogan Lovells, „Mexico's new data protection law“ (2025)
- Chile, Ley 21.855: Garrigues, Mitteilung zur Verschiebung des Inkrafttretens von Ley 21.719
- Brasilien, Res. CD/ANPD 19/2024: Mayer Brown, Hinweis zum Ablauf der Umsetzungsfrist (2025)
- Kolumbien: SIC, Circular Externa 005/2017 (Angemessenheit für internationale Transfers)
