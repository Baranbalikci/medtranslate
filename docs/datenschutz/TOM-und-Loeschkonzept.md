# Technische und organisatorische Maßnahmen (Art. 25, 32 DSGVO) und Löschkonzept – ENTWURF

Stand: 2026-12. Spalte „Umsetzung“ verweist auf den Code. **Organisatorische Punkte** (mit ☐) muss der Betreiber selbst umsetzen.

## 1. Vertraulichkeit

| Maßnahme | Umsetzung |
|---|---|
| Verschlüsselte Übertragung | HTTPS über Hoster/Reverse-Proxy (☐ TLS-Zertifikat, HTTP→HTTPS-Weiterleitung). Bei `PUBLIC_URL=https://…`: `Secure`-Cookies und HSTS (`server/config.js`, `server/server.js`); Startwarnung im Produktivbetrieb ohne HTTPS |
| Passwörter | scrypt mit Salt (`server/auth.js`), Mindestlänge 10, Buchstaben + Ziffern; gleiche Antwortzeit bei unbekannter E-Mail (Dummy-Hash) |
| Sitzungen | 256-Bit-Zufallstoken, in der DB nur SHA-256-Hash; Cookie `HttpOnly`, `SameSite=Lax`; 30 Tage; Passwortänderung beendet alle Sitzungen |
| CSRF / Clickjacking / XSS | eigener Request-Header + Origin-Prüfung; `frame-ancestors 'none'`, `X-Frame-Options: DENY`; strikte CSP (nur eigene Quellen); HTML-Escaping im Template-System |
| Zugriffskontrolle | Rollen `user` / `reviewer` / `admin` (`server/http.js` `guard`, `server/routes/admin.js`): Nutzer-, Zahlungs-, Anfrage-, Outbox- und Audit-Daten nur für `admin`; Reviewer nur Kurse/Übersetzungen |
| Missbrauchsschutz | Rate-Limits für Login, Registrierung, Formulare, Passwort- und E-Mail-Änderung (IP nur im Arbeitsspeicher; `TRUST_PROXY` steuert, ob `X-Forwarded-For` vertraut wird) |
| Medienzugriff | signierte, zeitlich begrenzte Medien-URLs (`server/services/media.js`) |
| API-Schlüssel / Geheimnisse | nur über Umgebungsvariablen; lokal generierte Geheimnisse in `data/.secrets.json` (Rechte 600); `.env` und `data/` in `.gitignore`; Admin-Initialpasswort im Produktivbetrieb nicht im Log, sondern in `data/.initial-admin-password` (600) |
| Datenminimierung gegenüber KI-Dienst | personenbezogene Bereiche mit `data-private` von der Website-Übersetzung ausgeschlossen (`public/js/pagetx.js`); serverseitiger Filter für Texte mit E-Mail-Adressen (`server/routes/public.js`); Anfragen vom Server, keine Nutzer-IP beim Anbieter |
| Logs | keine Zugriffsprotokolle mit IP in der Anwendung; Fehlerlogs ohne IP; Audit-Log ohne IP |
| ☐ Organisatorisch | Vertraulichkeitsverpflichtung der Beschäftigten; Admin-Konten personalisiert, starke Passwörter, ☐ 2-Faktor-Authentifizierung (noch nicht implementiert); Server-Zugang nur per SSH-Schlüssel |

## 2. Integrität

| Maßnahme | Umsetzung |
|---|---|
| Protokollierung | `audit_log` für sicherheitsrelevante Nutzeraktionen und alle Admin-Änderungen |
| Eingabevalidierung | serverseitige Validierung aller Formulare (`server/http.js`) |
| Zahlungs-Webhooks | Signaturprüfung mit Zeitfenster (`verifyStripeSignature`) |

## 3. Verfügbarkeit und Belastbarkeit

| Maßnahme | Umsetzung |
|---|---|
| Datensicherung | `npm run backup` (`tools/backup-db.mjs`): konsistente SQLite-Kopie (`VACUUM INTO`), Rechte 600, Rotation (`BACKUP_KEEP`, Standard 14) |
| ☐ Organisatorisch | Backup täglich per Cron/Systemd ausführen; verschlüsselte Kopie an zweitem Ort; Wiederherstellung mindestens halbjährlich testen; Backup-Aufbewahrung in der Datenschutzerklärung eintragen |

## 4. Datenschutzfreundliche Voreinstellungen (Art. 25 Abs. 2)

- Optionale Gerätespeicherung („Präferenzen“) aus, bis eingewilligt wird; nicht vorausgewählt; Ablehnen gleichwertig zu Akzeptieren.
- E-Mail-Erinnerungen standardmäßig aus.
- Keine Analyse-/Tracking-Technik; Kategorie „Analytics“ wird serverseitig immer als nicht erteilt protokolliert.
- Beruf/Fachgebiet freiwillig.

## 5. Löschkonzept

Automatisch: `server/services/retention.js`, beim Start und täglich. Fristen per Umgebungsvariable anpassbar (`RETENTION_*`).

| Datenart | Regel | Auslöser |
|---|---|---|
| Konto inkl. Fortschritt, Merkliste, Nachweise, Kalender, Erinnerungseinstellungen, Sitzungen, Abos/Käufe | Löschung (Fremdschlüssel `ON DELETE CASCADE`) | Kontolöschung durch Nutzer (`DELETE /api/account`) |
| E-Mail-Kopien (`outbox`) | 90 Tage; bei Kontolöschung sofort | automatisch / Kontolöschung |
| Audit-Log | 12 Monate; bei Kontolöschung Konto-ID und Details entfernt | automatisch / Kontolöschung |
| Einwilligungsnachweise | 3 Jahre; bei Kontolöschung entkoppelt | automatisch |
| Anfragen/Meldungen | abgeschlossen (`resolved`/`rejected`): 3 Jahre nach letzter Änderung; Kündigungen: 3 Jahre nach Eingang; offene: keine automatische Löschung | automatisch |
| Partneranfragen | Status `new`/`contacted`/`declined`: 2 Jahre; `negotiating`/`signed`: keine automatische Löschung | automatisch |
| Rechnungen | gesetzliche Frist; Kontoverknüpfung bei Kontolöschung entfernt | ☐ manuell nach Fristablauf (noch nicht automatisiert) |
| Sitzungen | stündliche Bereinigung abgelaufener Sitzungen | automatisch |
| Backups | Rotation nach Anzahl | `npm run backup` |
| ☐ Inaktive Konten | noch keine Regel | Entscheidung des Betreibers (z. B. Hinweis-E-Mail nach 24 Monaten, Löschung nach 36 Monaten) |

## 6. Betroffenenrechte – technische Umsetzung

| Recht | Umsetzung |
|---|---|
| Auskunft / Übertragbarkeit (Art. 15, 20) | `GET /api/account/export` – JSON mit Profil, Sitzungen (ohne Tokens), Fortschritt, Merkliste, Nachweisen, Kalender inkl. Notizen, Erinnerungseinstellungen, E-Mail-Kopien, Abos, Käufen, Rechnungen, Einwilligungen, Anfragen, Aktivitätsprotokoll |
| Berichtigung (Art. 16) | Profil (`PATCH /api/account/profile`), E-Mail (`POST /api/account/email`, mit Passwort) |
| Löschung (Art. 17) | `DELETE /api/account` (mit Passwort), gesetzliche Aufbewahrung von Rechnungen berücksichtigt |
| Widerruf (Art. 7 Abs. 3) | „Cookie-Einstellungen“ im Footer jeder Seite und in den Kontoeinstellungen; optionale Daten werden sofort vom Gerät gelöscht; Erinnerungs-E-Mails per Link abschaltbar |
| Sonstige Anfragen (Art. 18, 21, Anfragen ohne Konto) | Kontaktformular mit Thema „Privacy / data protection request“ (`/contact?type=privacy`) → Admin-Bereich „Complaints“ |
