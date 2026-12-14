# Baric

Baric povezuje ljude koji mogu da ponude smeštaj i drugu pomoć sa ljudima kojima je pomoć potrebna. Aplikacija je napravljena za Google Apps Script i Google Sheets: pri prvom otvaranju automatski pravi privatnu tabelu, a nove ponude upisuje u nju.

## Pokretanje

1. Otvorite [script.google.com](https://script.google.com) i napravite novi projekat.
2. U projektu zamenite sadržaj podrazumevanog `Code.gs` sadržajem istoimenog fajla iz ovog repozitorijuma. Dodajte HTML fajl pod nazivom `Index` i kopirajte sadržaj `Index.html`. U podešavanjima projekta uključite prikaz `appsscript.json` manifesta i zamenite ga sadržajem iz repozitorijuma.
3. Izaberite **Deploy → New deployment → Web app**. Podesite **Execute as: Me** i pristup **Anyone**. Objavite aplikaciju i otvorite dobijeni URL.
4. Pri prvom otvaranju Google će zatražiti dozvolu za kreiranje i ažuriranje Google Sheets tabele. Odobrite pristup. Tabela će biti napravljena u vašem Google Drive-u i njen ID će se sačuvati u svojstvima Apps Script projekta.

Za novu verziju izaberite **Deploy → Manage deployments → Edit → New version → Deploy**.

## Privatnost i bezbednost

- Tabela se kreira u vlasnikovom Google Drive-u i ne deli se javno. Nemojte menjati njena podešavanja deljenja.
- Ponude i kontakt podaci su vidljivi svakom ko može da otvori web-aplikaciju. Objavljujte je samo uz saglasnost i ne unosite osetljive podatke.
- Web-aplikacija zahteva anoniman pristup da bi primaoci pomoći mogli da pregledaju registar. Vlasnik Google naloga ostaje izvršilac operacija nad tabelom.
- Ne stavljajte poverljive podatke u opise ponuda.

## Sadržaj

- `Code.gs` — serverska logika, provera unosa i povezivanje sa Google Sheets.
- `Index.html` — responzivni korisnički interfejs na srpskom jeziku.
- `appsscript.json` — manifest za web-aplikaciju.
