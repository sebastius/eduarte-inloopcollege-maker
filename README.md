<p align="center"><img src="docs/icon.svg" width="96" alt=""></p>

# Eduarte Inloopcollege Maker

Een kleine browserextensie (Edge/Chrome) die het aanmaken van **inloopcolleges in de Eduarte-agenda** overneemt. Je vult één keer de gegevens in, kiest een of meer datums en tijdslots, en de extensie maakt alle afspraken één voor één aan: het type, de tijden, de inschrijfperiode, de groep en het opslaan.

<p align="center"><img src="docs/venster.png" width="380" alt="Het venster van de Inloopcollege Maker"></p>

## Wat het doet

- **Meerdere datums en tijdslots in één keer.** Met de **+** voeg je datums en tijdslots toe. Elke datum wordt gecombineerd met elk tijdslot, dus 2 datums × 3 tijdslots = 6 inloopcolleges.
- **Inschrijving gaat automatisch open:** precies één week vóór het college, om 09:00.
- **Een groep naar keuze.** Er staat een standaardgroep ingevuld, maar je kunt elke groepscode intikken. De extensie kiest in Eduarte de suggestie met precies die code.
- **Handig intikken:** `915`, `9.15` en `9` worden 09:15 of 09:00. De eindtijd volgt bij de standaard lesblokken vanzelf. Een volgende datum staat al op de eerstvolgende werkdag.
- **Stopknop:** breekt het aanmaken direct af, ook midden in een reeks.
- **Eén knop, één venster:** de knop **Inloopcollege** klapt open tot het venster. Je kunt het venster aan de titelbalk verslepen, en de plek wordt onthouden. Dubbelklik op de titelbalk zet het terug op de standaardplek.

## Installeren

De extensie staat niet in een webwinkel. Je laadt hem zelf in:

1. Download deze repository (**Code → Download ZIP**) en pak hem uit, of clone hem.
2. Ga in Edge naar `edge://extensions` (in Chrome: `chrome://extensions`).
3. Zet **Ontwikkelaarsmodus** aan.
4. Klik op **Uitgepakte extensie laden** en kies de map met `manifest.json`.

Na een update: vervang de bestanden en klik bij de extensie op **Opnieuw laden**.

## Gebruik

1. Open Eduarte en klik rechtsboven op **Inloopcollege**. De extensie opent zo nodig zelf **Agenda → Nieuwe afspraak**.
2. Vul titel, datum(s), tijdslot(s), maximum aantal inschrijvingen, groep en eventueel locatie, omschrijving en commentaar in.
3. Klik op **Maak inloopcollege(s)**. Onderin het venster zie je de voortgang, bijvoorbeeld "College 2/6 opgeslagen".
4. Wil je stoppen? Klik op **Stop** of sluit het venster. Colleges die al zijn opgeslagen blijven staan. Een half ingevulde afspraak in Eduarte annuleer je zelf.

> **Let op:** de extensie klikt zelf op **Opslaan**, eerst in het venster van het inloopcollege en daarna bij de afspraak. Probeer een nieuwe instelling eerst met één college. Kan de extensie de groep of de juiste Opslaan-knop niet eenduidig vinden, dan stopt hij en slaat hij niets op.

## Hoe het werkt

Eduarte is een Wicket-applicatie zonder publieke API. De extensie is daarom een content script dat de velden van het afspraakformulier invult, zoals jij dat met de hand zou doen:

- De velden van de afspraak en van het inloopcollege-venster worden op hun `name`-attribuut gevonden.
- De groep wordt in het veld **Groepen** getypt. Daarna wacht de extensie op de suggestielijst en klikt de juiste suggestie aan.
- Opslaan gebeurt in twee stappen: eerst het venster van het inloopcollege (de laatste van de twee zichtbare Opslaan-knoppen), daarna de afspraak (dan de enige Opslaan-knop die nog over is).
- Eduarte herlaadt na het opslaan de pagina. De voortgang van een reeks staat daarom in `sessionStorage` van het tabblad, zodat de extensie na het herladen met het volgende college verdergaat.

Er wordt niets naar een externe server gestuurd. De extensie vraagt geen extra rechten en draait alleen op de Eduarte-domeinen uit `manifest.json`.

## Aanpassen voor je eigen school of team

Een paar dingen staan vast in de code en zijn afgestemd op ROC Midden Nederland:

| Wat | Waar |
|---|---|
| Eduarte-domeinen | `matches` in `manifest.json` |
| Standaardlocatie (`Disketteweg 10`) | `LOCATION_DEFAULT` in `content.js` |
| Lesblokken en bijbehorende eindtijden | `endTimes` en de datalists `eim-start-times` / `eim-end-times` |
| Standaardgroep | `value` van `eim-group` en datalist `eim-group-list` |
| Inschrijving: 1 week vooraf, 09:00 | functie `calcFrom` |

## Beperkingen

- De extensie hangt af van hoe Eduarte de pagina opbouwt (veldnamen, teksten als "Groepen" en "Opslaan"). Na een Eduarte-update kan er iets niet meer werken.
- Alle colleges in één reeks krijgen dezelfde groep, titel, omschrijving en instellingen.
- Alleen getest in Edge en Chrome.

## Wijzigingen

Zie [CHANGELOG.md](CHANGELOG.md).

## Licentie

[CC0 1.0 Universal](LICENSE): publiek domein. Gebruik, wijzig en deel het zoals je wilt, zonder bronvermelding.

Dit is een onofficieel hulpmiddel. Het is niet gemaakt door Educus, de maker van Eduarte, en heeft er ook geen band mee. Gebruik op eigen risico.
