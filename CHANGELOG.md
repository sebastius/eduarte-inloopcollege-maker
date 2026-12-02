# Wijzigingen

## v0.9.8
- De knop "Inloopcollege" en het venster zijn één geheel: klikken op de knop opent het venster op dezelfde plek, sluiten (×) maakt er weer de knop van.
- Venster verplaatsbaar door de paarse titelbalk te slepen; de plek wordt onthouden. Dubbelklik op de titelbalk zet het venster terug op de standaardplek.
- Stop-knop is alleen zichtbaar terwijl er colleges worden aangemaakt (of een onderbroken batch klaarstaat).
- Icoon (paarse agenda met plus) voor de extensie, de knop en de titelbalk.

## v0.9.7
- Rode Stop-knop naast "Maak inloopcollege(s)": breekt het aanmaken direct af, ook midden in een batch. Alle wachtende stappen worden geannuleerd en de batch wordt vergeten, zodat hij na het herladen van de pagina niet verdergaat.
- Het venster sluiten met × tijdens het aanmaken stopt het proces ook.
- Na Stop meldt de tool hoeveel colleges al waren opgeslagen. Wat al opgeslagen is blijft staan; een half ingevulde afspraak in Eduarte wordt niet opgeslagen (zelf annuleren).

## v0.9.6
- Nieuw veld 'Groep' met een standaardgroep vooringevuld; vrij in te vullen met elke groepscode.
- De ingevulde groepscode wordt in het Eduarte-veld Groepen getypt; de suggestie "CODE - naam" met precies die code wordt aangeklikt (een langere code die ermee begint wordt niet per ongeluk gekozen).
- Wordt de groep niet gevonden, dan stopt de tool vóór het opslaan met een melding.
- De groep geldt voor alle colleges in één batch.

## v0.9.5
- Een extra datum (+) wordt vooringevuld met de eerstvolgende werkdag na de laatst ingevulde datum (weekend wordt overgeslagen), zodat de datumkiezer meteen in de goede maand opent.
- Datumvelden worden pas naar Eduarte doorgezet na het verlaten van het veld, niet per getypt vakje. Daardoor springt de cursor niet meer terug tijdens het intikken van dag/maand/jaar.

## v0.9.4
- Start- en eindtijd zijn gewone tekstvelden: vrij intikken zonder dat de cursor verspringt of de eindtijd tijdens het typen al verandert. De keuzelijst met standaardtijden blijft beschikbaar.
- Bij verlaten van het veld wordt de tijd netjes gemaakt: 9 -> 09:00, 915 -> 09:15, 9.15 -> 09:15, 1245 -> 12:45.
- Pas na het verlaten van de starttijd wordt de bijbehorende eindtijd automatisch ingevuld (bij standaardblokken).
- Ongeldige tijden of een eindtijd voor de starttijd worden rood gemarkeerd; dan worden er geen colleges aangemaakt.

## v0.9.3
- Meerdere tijdslots: naast Starttijd/Eindtijd staat een paarse + knop. Elke klik voegt een extra tijdslot toe (vooringevuld met het eerstvolgende standaardblok), met rechts een rood kruisje (×) om het te verwijderen.
- Elke datum wordt gecombineerd met elk tijdslot: 2 datums x 3 tijdslots = 6 inloopcolleges.
- Dubbele tijdslots worden overgeslagen; tijdslots zonder start- of eindtijd worden genegeerd.
- Statusregel toont voortgang als "College 2/6 opgeslagen".
- Het venster scrollt als het hoger wordt dan het scherm.

## v0.9.2
- 'Inschrijving vanaf' wordt automatisch berekend: precies 1 week voor de datum van het inloopcollege, om 09:00.
- Bij meerdere datums (batch) krijgt elk inloopcollege zijn eigen inschrijfdatum.
- De velden 'Inschrijving vanaf' en 'Tijd' zijn alleen-lezen (grijs).
- De melding 'De extensie slaat niets definitief op.' onderin het venster is verwijderd.

## v0.9.1
Layout batchdatums verbeterd:
- Standaardafspraak heeft de gewone Datum-datumpicker.
- Rechts daarvan staat een paarse + knop.
- Elke klik op + voegt direct onder de standaarddatum een nieuwe regel toe met een eigen datumpicker.
- Elke extra datumregel heeft rechts een rood kruisje (×) om die regel te verwijderen.
- Batchverwerking gebruikt alle zichtbare datumregels en verwijdert dubbele datums.
- Overige instellingen blijven voor alle afspraken gelijk.
- Syntax gecontroleerd met node --check.
