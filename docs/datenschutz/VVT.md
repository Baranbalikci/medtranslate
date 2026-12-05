# Verzeichnis von Verarbeitungstätigkeiten (Art. 30 DSGVO) – ENTWURF

Stand: 2026-12 · Grundlage: tatsächlicher Code dieses Repositorys (`server/`, `public/`).
Platzhalter in `[eckigen Klammern]` müssen vom Verantwortlichen ergänzt werden. Vor Inbetriebnahme rechtlich prüfen lassen.

**Verantwortlicher:** [Firmenname, Anschrift, Vertretung] · **Datenschutzbeauftragte/r:** [Name, Kontakt oder Begründung, warum keine Benennungspflicht besteht – § 38 BDSG / Art. 37 DSGVO]

| Nr. | Verarbeitung | Betroffene | Datenkategorien (Tabelle/Speicherort) | Zweck | Rechtsgrundlage | Empfänger | Drittland | Löschfrist |
|---|---|---|---|---|---|---|---|---|
| 1 | Bereitstellung der Website | Besucher | IP-Adresse (nur Arbeitsspeicher, Rate-Limiting), Request-Daten; Zugriffsprotokolle des Hosters/Proxys | Betrieb, Missbrauchsabwehr | Art. 6 (1) f | Hoster [Name] | [ja/nein] | IP im Speicher ≤ 1 h; Hoster-Logs: [Frist] |
| 2 | Nutzerkonto | registrierte Nutzer | Name, E-Mail, Passwort-Hash (scrypt), Land, bevorzugte Sprache, Beruf, Fachgebiet, Rolle, Zeitstempel (`users`); Sitzungs-Hashes (`sessions`) | Vertragserfüllung | Art. 6 (1) b | Hoster | s. o. | bis Kontolöschung; Sitzungen ≤ 30 Tage |
| 3 | Lernfunktionen | Nutzer | Fortschritt (`progress`), Merkliste (`saved_courses`), Nachweise (`certificates`, öffentlich prüfbar per Zufalls-ID) | Vertragserfüllung | Art. 6 (1) b | Hoster; Dritte nur, wenn Nutzer Prüflink teilt | – | bis Kontolöschung |
| 4 | Lernkalender & Erinnerungen | Nutzer | Termine, Notizen (`plan_items`), Erinnerungseinstellungen, Zeitzone (`plan_prefs`, Opt-in), Versandstatus (`plan_reminders`), E-Mail-Kopien (`outbox`) | angeforderte Funktion | Art. 6 (1) b | Resend, Inc. (wenn konfiguriert); Google nur bei Klick des Nutzers | USA | Kalender bis Kontolöschung; `outbox` 90 Tage |
| 5 | Zahlungen & Rechnungen | Käufer | Abos, Käufe, Rechnungen inkl. Rechnungsname/-E-Mail (`subscriptions`, `purchases`, `invoices`) | Vertrag, Steuerrecht | Art. 6 (1) b, c (§ 147 AO, § 257 HGB) | Stripe (wenn konfiguriert) | Irland/USA | Rechnungen: gesetzliche Frist [8/10 Jahre prüfen]; sonst bis Kontolöschung |
| 6 | Kontakt, Meldungen (inkl. DSA Art. 16, Datenschutzanfragen), Kündigungen | Anfragende | Name, E-Mail, Organisation, Text, Kurs-/URL-Bezug (`complaints`) | Bearbeitung | Art. 6 (1) b, c, f | Hoster | – | abgeschlossen: 3 Jahre; Kündigungen: 3 Jahre; offen: bis Erledigung |
| 7 | Partneranfragen | Ansprechpartner von Organisationen | Name, E-Mail, Organisation, Angaben zum Katalog (`partner_inquiries`) | Geschäftsanbahnung | Art. 6 (1) b, f | Hoster | – | ohne Vertrag: 2 Jahre; Verhandlung/Vertrag: Dauer der Beziehung |
| 8 | Einwilligungsmanagement | Besucher | Zufalls-ID, Kategorien, Policy-Version, Zeit, ggf. Konto-ID (`consent_log`); `mt_consent` im Browser | Nachweis Art. 7 (1) | Art. 6 (1) c | – | – | 3 Jahre; Neuabfrage nach 12 Monaten |
| 9 | Sicherheits-/Aktivitätsprotokoll | Nutzer, Admins | Aktion, Objekt, Konto-ID, Zeit, ohne IP (`audit_log`) | Sicherheit, Rechenschaft | Art. 6 (1) f | – | – | 12 Monate; bei Kontolöschung entkoppelt |
| 10 | KI-Übersetzung | (grds. keine personenbezogenen Daten) | Kurstranskripte, allgemeine Seitentexte; personenbezogene Bereiche technisch ausgeschlossen (`data-private`, E-Mail-Filter) | Übersetzung | Art. 6 (1) b, f (soweit Personenbezug) | Anthropic PBC (wenn konfiguriert) | USA | Cache ohne Personenbezug (`ui_translation_cache`, `live_translation_cache`) |
| 11 | Datensicherung | alle | vollständige DB-Kopie (`npm run backup`) | Verfügbarkeit, Wiederherstellung | Art. 6 (1) f, Art. 32 | Backup-Speicherort [festlegen] | [ja/nein] | Rotation: letzte 14 Sicherungen (konfigurierbar) |

**Nicht vorhanden (geprüft):** Newsletter, Analyse-/Tracking-Dienste, Werbung, Social-Media-Plugins, externe Schriftarten/CDNs, Chat-Widgets, Video-Einbettungen Dritter.
