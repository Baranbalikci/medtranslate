# Verfahren bei Datenschutzverletzungen (Art. 33, 34 DSGVO) – ENTWURF

Gilt für jede Verletzung der Sicherheit, die zu Vernichtung, Verlust, Veränderung, unbefugter Offenlegung von oder unbefugtem Zugang zu personenbezogenen Daten führt (z. B. kompromittierter Server, geleakte Datenbank oder Backups, falsch versandte E-Mails, verlorene Admin-Zugangsdaten).

## Zuständigkeiten
- Meldeverantwortlich: [Name, Vertretung, Telefon]
- Datenschutzbeauftragte/r: [Name, Kontakt]
- Technischer Ansprechpartner: [Name, Kontakt]

## Ablauf
1. **Erkennen und melden (sofort):** Jede Person meldet einen Verdacht unverzüglich an die Meldeverantwortlichen. Uhrzeit der Kenntnisnahme notieren – ab dann läuft die 72-Stunden-Frist.
2. **Eindämmen:** betroffene Zugänge sperren; Sitzungen beenden (`DELETE FROM sessions;`); kompromittierte Schlüssel austauschen (`MEDIA_SIGNING_SECRET`, `ANTHROPIC_API_KEY`, `STRIPE_*`, `RESEND_API_KEY`); Admin-Passwörter zurücksetzen; ggf. Dienst vom Netz nehmen.
3. **Beweise sichern:** Hoster-/Proxy-Logs, `audit_log` (Admin-Bereich „Audit“), Backup-Zustände exportieren; nichts überschreiben.
4. **Bewerten:** Welche Daten (Tabellen aus `docs/datenschutz/VVT.md`), wie viele Personen, welche Länder? Risiko für die Betroffenen (Identitätsmissbrauch, Phishing, Rufschaden)?
5. **Melden an die Aufsichtsbehörde (Art. 33):** binnen 72 Stunden nach Kenntnis, außer das Risiko ist voraussichtlich gering. Zuständig: [Aufsichtsbehörde, Online-Meldeformular]. Fehlende Informationen dürfen nachgereicht werden.
6. **Benachrichtigen der Betroffenen (Art. 34):** bei voraussichtlich hohem Risiko unverzüglich, in klarer Sprache: Art der Verletzung, Kontakt, wahrscheinliche Folgen, ergriffene Maßnahmen, Empfehlungen (z. B. Passwort ändern).
7. **Weitere Rechtsordnungen prüfen:** Bei betroffenen Personen in Brasilien Meldung an die ANPD nach LGPD-Vorgaben (Res. CD/ANPD Nr. 15/2024, Frist in Werktagen – [prüfen]); in Mexiko, Kolumbien u. a. nationale Pflichten [prüfen].
8. **Dokumentieren (Art. 33 Abs. 5):** jede Verletzung, auch nicht meldepflichtige, mit Sachverhalt, Auswirkungen, Maßnahmen und Begründung der Meldeentscheidung.
9. **Nachbereiten:** Ursache beheben, TOMs anpassen, Schulung.

## Vorlage Dokumentation
| Feld | Inhalt |
|---|---|
| Datum/Uhrzeit Kenntnis | |
| Beschreibung | |
| Betroffene Daten / Anzahl Personen | |
| Risikobewertung | |
| Maßnahmen | |
| Meldung Aufsichtsbehörde (ja/nein, wann, Aktenzeichen) | |
| Benachrichtigung Betroffene (ja/nein, wann, wie) | |
