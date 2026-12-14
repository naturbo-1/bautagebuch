# Änderungen

Ab 3.0 gelten normale Versionsnummern: 3.0.1 = Fehler behoben, 3.1 = neue Funktion.

## 3.4.1 (14.12.2026) – Fehlerkorrektur
- Zwei OneDrive-Speicherungen gleichzeitig (💾 gedrückt, während das automatische Speichern noch lief) laufen jetzt nacheinander. Vorher konnten sie sich in die Quere kommen.
- Gesamtprüfung aller Abläufe mit nachgebauten Ordnern und OneDrive: PC-Ordner, Handy-OneDrive, Zusammenführen, gesperrte Excel (Zwischenstand), Stand-Kasten, angefangene Einträge, Allgemein, Mails, Paket hochladen, Bericht, Wochenbericht, ohne Netz. Alles ok.

## 3.4 (14.12.2026) – Schnell erfassen, Ordner und KI bleiben gemerkt
- Neu auf der Startseite: 📷 Foto, 🎤 Sprechen, ✍️ Notiz. Ein Tipp, sofort auf dem Gerät gespeichert, auch ohne Internet.
- Neu „📥 Eingang“: Alles, was noch keinem Raum gehört, steht dort als To-do. Gleich nach der Aufnahme oder später einem Raum geben, einzeln oder mehrere auf einmal. Nennt man im Text eine Raumnummer, schlägt die App den Raum vor.
- Im Raum: An den Eintrag vom selben Tag hängen, sonst neuer Eintrag (fehlende Angaben optional, grau). Fotos werden in Raumname_Datum_Uhrzeit umbenannt, Originalqualität.
- Kopfzeile nur noch: 🏠 Startseite, 💾 Speichern, Name. 📤 Planstand steht unter Speichern & Teilen.
- „☰ Menü“ auf der Startseite: dort „📂 Excel / Paket hochladen“ (vom Kollegen oder Handy, wird zusammengeführt), Speichern, PDF, Plan, Einrichtung, KI.
- Neues Excel-Blatt „Eingang“ (wird beim Zusammenführen mitgenommen, nichts doppelt).
- Ohne Netz: Sprache als Tonaufnahme. Die App startet auch offline und speichert automatisch, sobald wieder Netz da ist.
- Ordner bleibt gemerkt: Bei einem Speicherfehler (OneDrive synchronisiert, Datei offen) hat die App den Ordner bisher vergessen. Das passiert nicht mehr. Unter KI & Einstellungen steht der Ordner mit „Jetzt erlauben“ und „Anderen Ordner wählen“.
- KI-Schlüssel bleibt gemerkt, auch bei anderem Namen oder anderer Excel, mit Sicherungskopie im Gerätespeicher.
- Startseite ruhiger: seltene Kacheln im Menü, Lautsprecher-Knopf im Raum statt oben, keine Speicher-Warnung mehr (roter Punkt an 💾 reicht).
- Aufgeräumt: doppelte Handy-Erkennung und doppelter KI-Speichercode zusammengelegt.

## 3.3.2 (14.12.2026) – Fehlerkorrektur angefangene Einträge
- Angefangene, noch nicht mit „Speichern ✓“ abgeschlossene Einträge (offen oder geparkt) kommen bei jedem Speichern automatisch mit in die Excel („⚠ ANGEFANGEN, noch nicht abgeschlossen“). So kommen sie auch auf den anderen Geräten an.
- Beim Weitermachen wird dieselbe Zeile aktualisiert, es entsteht kein doppelter Eintrag.

## 3.3.1 (14.12.2026) – Fehlerkorrektur „Datei gesperrt“
- Ist die Excel im OneDrive gesperrt (am PC in Excel offen oder OneDrive synchronisiert gerade), versucht die App es nach 4 und 8 Sekunden erneut.
- Geht es dann immer noch nicht, legt sie den Stand als eigene Datei in _Zwischenstand/ ab. Nichts geht verloren.
- Beim nächsten Öffnen (Stand prüfen) übernimmt die App Zwischenstände automatisch, online und aus dem Ordner am PC, und benennt sie in „erledigt_…“ um. Es wird nichts gelöscht.

## 3.3 (14.12.2026) – Immer mit dem neuesten Stand starten
- Neu „Stand prüfen“ auf der Startseite und bei „Wer bist du?“: vergleicht „Zuletzt gespeichert“ auf dem Gerät, im Ordner auf dem PC und im OneDrive online. Grün = neuester Stand. Sonst Knopf „Neuesten Stand übernehmen“ (mit offenen Einträgen wird zusammengeführt).
- Warnung, wenn der OneDrive-Ordner auf dem PC hängt (Ordner älter als online). Ein älterer Ordnerstand wird nie mehr automatisch geladen; „Aus Ordner laden“ fragt nach.
- Beim Übernehmen holt die App fehlende Fotos aus dem Ordner, sonst aus dem OneDrive online.
- Speichern am PC: vorher wird ein neuerer Online-Stand zusammengeführt, danach wird die Excel zusätzlich direkt online abgelegt (wenn bei Microsoft angemeldet). So ist online immer aktuell, auch wenn OneDrive am PC hängt.

## 3.2.5 (14.12.2026) – Fehlerkorrektur
- „Allgemein“ (ohne Raum) zeigt jetzt auch die bisherigen Einträge („Bisher allgemein, ohne Raum“). Sie waren gespeichert, wurden dort aber nicht angezeigt.

## 3.2.4 (14.12.2026) – Fehlerkorrektur Zusammenführen
- Beim Zusammenführen (OneDrive, Ordner, Paket) werden jetzt auch geänderte Felder vorhandener Einträge übernommen: Stand, Gemacht, Beteiligte, Probleme, Fotos, Zusammenfassung, Foto-Notizen werden vereinigt, nie ersetzt. Vorher kamen nur neue Einträge mit, Bemerkungen aus den Raum-Excels konnten vom Handy-Stand verdrängt werden.
- Handy: Beim Öffnen und bei jeder Rückkehr in die App prüft sie, ob im OneDrive ein neuerer Stand liegt (z. B. vom PC), und lädt ihn bzw. führt ihn mit offenen Einträgen zusammen.

## 3.2.3 (14.12.2026) – Fehlerkorrektur Handy
- 💾 am Handy speichert jetzt direkt ins OneDrive (wie „Speichern & Teilen → OneDrive“), auch wenn auf dem Gerät mal ein Ordner gemerkt war. Am PC bleibt der Ordner zuerst; geht der nicht, kommt OneDrive dran.
- Auto-Speichern nach einem Eintrag nutzt am Handy ebenfalls OneDrive.

## 3.2.2 (14.12.2026) – Fehlerkorrektur OneDrive
- Der Abgleich vor dem Speichern lädt die OneDrive-Excel jetzt über den Download-Link (statt /content). Er hat höchstens 20 bzw. 60 Sekunden Zeit. Klappt der Abgleich nicht, wird trotzdem gespeichert, und die alte Excel wird vorher im OneDrive kopiert.

## 3.2.1 (14.12.2026) – Fehlerkorrektur OneDrive
- Speichern ins OneDrive (z. B. am Handy) überschreibt die Excel nicht mehr blind. Liegt dort ein anderer Stand (z. B. vom PC), wird er zuerst nach _Sicherungen/ kopiert und dann zusammengeführt. Erst danach wird gespeichert.
- „Neueste Excel aus OneDrive laden“ führt zusammen, wenn das Gerät ungespeicherte Einträge hat.

## 3.2 (14.12.2026) – Wochenbericht ausführlicher
- Neue Bausteine zum Antippen: Protokolle der Woche, offene Aufgaben/Zusagen (überfällige rot), Bauzeitenplan der Woche mit Verzug, Ausblick nächste Woche, Schriftverkehr der Woche, Notizen unter den Fotos.
- „➕ Einzelne Punkte hinzufügen“: Liste mit Suche über Protokollpunkte, Mails, Raumeinträge (auch frühere Wochen) und Bauzeitenplan. Häkchen setzen, die Punkte kommen unter „Weitere Punkte“ in den Bericht. Die Auswahl bleibt je Woche gespeichert.

## 3.1.6 (14.12.2026) – Fehlerkorrektur
- Raum-Excel hochladen: Die Bemerkungen aus der Excel stehen jetzt im Text des Raums (Probleme). Lukas' Originaltext gilt, eigene Ergänzungen bleiben unter „Ergänzt:“ stehen.
- Die Texte, die auf die Fotos geschrieben sind, kommen als Notiz zum jeweiligen Foto (im Raum und im Wochenbericht).
- Alle Textzellen der Raum-Excel werden gelesen, nicht nur Spalte A.
- Nochmal hochladen erzeugt nichts doppelt.

## 3.1.5 (11.12.2026)
- **Raum-Excel hochladen** (Bestandsaufnahme wie bei Lukas: Raumname, Datum, nummerierte Punkte, Fotos mit roten Markierungen):
  „Bautagebuch“ → „📥 Raum-Excel mit markierten Fotos hochladen“, mehrere Dateien auf einmal.
  Die App zeichnet jedes Foto **mit** den Markierungen (Rahmen, Text, Flächen) in Originalauflösung nach, legt es im richtigen Raum ab (`<Raum>_<Datum>_markiert_N.jpg`) und hängt es an den Eintrag der Bestandsaufnahme.
  Gibt es keinen Eintrag, legt sie einen an, mit den Punkten als Probleme. Zweimal hochladen macht nichts doppelt.

## 3.1.4 (11.12.2026)
- Wochenbericht: Unter „Offene Punkte je Raum“ stehen jetzt auch die **markierten Fotos** aus der Bestandsaufnahme (Lukas' Raum-Excels mit den roten Markierungen), direkt unter den Punkten.
- Markierte Fotos (`…_markiert_N.jpg`) aus einem ZIP oder dem Projektordner werden automatisch dem ersten Eintrag des Raums zugeordnet.
- Eine Tabellen-Kopfzeile steht nie mehr allein unten auf der Seite.

## 3.1.3 (11.12.2026)
- Wochenbericht: neuer Teil **„Offene Punkte / Probleme je Raum“**. Für jeden Raum der Woche stehen dort alle Probleme und Mängel aus dem Bautagebuch, auch die aus der Bestandsaufnahme von Lukas (13.11.), dazu die Notizen zu den Fotos. Er lässt sich ein- und ausschalten.
- Reine Foto-Einträge zeigen „Fotodokumentation (n Fotos)“ statt eines automatischen Satzes. Der Satz nannte nach dem Verschieben den alten Raum, z. B. „Raum 1_815“ bei 817.
- Wird ein Eintrag in einen anderen Raum verschoben, passt die Zusammenfassung jetzt den Raum an.

## 3.1.2 (11.12.2026)
- Wochenbericht jetzt auch unter „PDF / Bericht“: großer Knopf oben und als Vorlage.
- Wochenbericht zeigt zu jedem Eintrag den Text: Stand und Gemacht, sonst die Zusammenfassung (auch Einträge, die von Hand in der Excel stehen), dazu die Foto-Notizen. Unvollständige Einträge sind mit „(noch nicht vollständig)“ markiert.

## 3.1.1 (11.12.2026)
- Fehler behoben: Nach dem Neuladen speicherte 💾 manchmal still als ZIP in Downloads, weil der Browser die Ordnerfreigabe neu wollte.
  Jetzt fragt die App: „Ordner 00_Bautagebuch wieder freigeben?“ Ein Klick, dann geht es wieder direkt in den Ordner. ZIP nur noch, wenn man es ausdrücklich wählt.

## 3.1 (11.12.2026)
- **Neu: 📄 Wochenbericht zum Einreichen** (Kachel auf der Startseite und unter PDF / Bericht).
  PDF im Format A4 quer in naturbo-Optik. Inhalt: KW und Zeitraum, Projektdaten, Wochenübersicht, Tagesberichte je Raum, Probleme.
  Schalter für Arbeitszeiten, Anlieferungen, Fotos (Originale) und Hinweise aus Mails. Dazu ein Feld für Bemerkungen.
  Unterschriftsfelder: naturbo, Generalunternehmer (Vorschlag Dobler, Bernhard Pflanz), auf Wunsch auch der Bauherr.
- Jeder Wochenbericht wird gespeichert: in der App (Liste mit „Öffnen“ und „Eingereicht vermerken“), im Ordner `Wochenberichte/` und in der Excel im Blatt „Wochenberichte“ mit Link.
  Wird dieselbe KW neu erstellt, ersetzt das die Datei.
- Knöpfe „Drucken“ und „Herunterladen (zum Mailen)“.

## 3.0.4 (11.12.2026)
- **Die App löscht nie mehr selbst im Projektordner.** In 3.0.1 hat sie alte, zu lange Mail-Ordner entfernt, darauf hat OneDrive „399 Elemente löschen?“ gefragt. Mit „Beibehalten“ ging nichts verloren.
- Logos, Mail-Footer und Signaturbilder (z. B. Dobler_MailFooter…, image001.png) werden nicht mehr als Anhänge abgelegt und nicht mehr angezeigt.
- Speichern & Teilen → „ⓘ Aufräumen: doppelte Mail-Ordner“ zeigt die alten Doppel. Löschen kann man sie selbst im Explorer, oder man lässt sie liegen.

## 3.0.3 (11.12.2026)
- Fehler behoben: Beim 💾 wurde jedes Mal alles neu sortiert, wenn auch nur eine Datei nicht ging. Jetzt wird jede Datei einmal abgelegt, danach speichert 💾 nur Neues (meist nur die Excel).

## 3.0.2 (11.12.2026)
- Speichern läuft nie zweimal gleichzeitig (💾 doppelt gedrückt oder Auto-Speichern).
- Klarere Anzeige beim Sortieren: „Datei 120 von 508“. Gezählt werden Dateien (Anhänge und Original-Mails, je eine Kopie nach Firma und nach Art), nicht Mails.

## 3.0.1 (11.12.2026)
- **Fehler behoben:** 80 Mail-Dateien gingen beim 💾 nicht, weil die Pfade für Windows/OneDrive zu lang waren (über 260 Zeichen).
  Jetzt sind Ordnernamen höchstens 50 Zeichen, Dateinamen höchstens 50 bis 60, Unterordner aus ZIP-Anhängen werden flach gemacht.
  Beim ersten 💾 räumt die App ihre alten, zu langen Mail-Ordner einmal auf und sortiert neu. Die Excel-Links passen dazu.

## 3.0 (11.12.2026)
Stand zum Baustart KW 51. Alles zusammen geprüft.

- **Mails sortiert ablegen:** Beim 💾 kommt alles in den Projektordner bzw. ins OneDrive:
  `Mails/` (alle, nach Datum, mit Original-Mail), `Mails_nach_Firma/<Firma>/` und
  `Anhaenge_sortiert/<Art>/` (Lieferscheine, Rechnungen, Angebote/Aufträge, Pläne, Protokolle, Termine, Fotos, Dokumente).
- **Excel, Blatt Mails:** Spalte Q öffnet den Mail-Ordner, Spalte R alle Mails der Firma.
- **Mails, Reiter „Nach Firma + Anhänge“:** Anhänge je Firma nach Art, direkt zum Öffnen, ZIP je Firma.
- **Mails → Räume:** Punkte aus einer Mail mit Vorschau in die Räume übernehmen, nichts doppelt.
- **Mail-Verlauf:** Netzbild „wer schreibt wem“ und Postfach nach KW. „KI liest alle Mails“.
- **Anlieferung:** Lieferschein fotografieren, Lieferant, Menge, LS-Nr., Lagerort, Schäden. Eigenes Blatt in der Excel.
- **Unvollständig speichern:** Speichern geht immer. Erst mit allen Angaben gilt ein Eintrag als „abgeschlossen“.
  Unter „Bisher in diesem Raum“ steht der ganze Eintrag; was fehlt, nur klein und grau.
- **Sicherheit:** Sicherung nach jedem Eintrag (🛟, letzte 10), alte Excel in `_Sicherungen/` (letzte 15),
  Handänderungen in der Excel werden übernommen statt überschrieben.
- **Bericht:** A3/A4 quer, Kompakt/Komplett, Auswahl von Inhalt, Fotos, Mails und Räumen, Seitenschätzung.
- **Lautsprecher** 🔇/🔈: Die App spricht nur, wenn man es will.
- Freigabe entziehen, Raumansicht am PC, sichere Dateinamen für OneDrive.

## 2.0 (08.12.2026)
Raumansicht im goldenen Schnitt, Modi Geführt/Frei/Einzeln, Foto-Notizen, Abgleich mit dem Ordner.

## 1.x (03.–08.12.2026)
Aufbau: Excel als Basis, Fotos, Protokolle, Bauzeitenplan, Mails, Ordner/OneDrive-Speichern.
