# Pokretanje Selenium testova

Automatizovani testovi se izvršavaju direktno nad javnom aplikacijom Moonlight Cinema:
https://moonlight-cinema.freedev.app

## Potrebno

- **Node.js** verzija 18 ili novija (provjera: `node -v`)
- **Google Chrome** (najnovija verzija)
- Internet konekcija

ChromeDriver nije potrebno posebno instalirati, jer ga `selenium-webdriver` sam preuzme pri prvom pokretanju.

## Pokretanje

U komandnoj liniji uđite u folder `selenium` i pokrenite:

```
npm install
npm test
```

`npm install` instalira zavisnosti iz `package.json` (`selenium-webdriver` i `mocha`), a `npm test` pokreće sve testove iz foldera `tests`. Za svaki test se otvara novi prozor Chrome-a koji se na kraju sam zatvori. Svih 6 testova traje oko 1 do 2 minute.

### Pokretanje jednog testa

```
npx mocha tests/TC-16_prijava_ispravni_podaci.test.js --timeout 90000
```

### Pokretanje bez otvaranja prozora (headless)

Windows (cmd):

```
set HEADLESS=1
npm test
```

Linux / macOS:

```
HEADLESS=1 npm test
```

## Testovi

| TC_ID | Fajl | Šta provjerava | Tip |
|---|---|---|---|
| TC-16 | `tests/TC-16_prijava_ispravni_podaci.test.js` | Prijava s ispravnim podacima: poruka 'Prijava uspješna.' i link 'Moje karte' | pozitivan |
| TC-17 | `tests/TC-17_prijava_pogresna_lozinka.test.js` | Prijava s pogrešnom lozinkom: poruka 'Pogrešan email ili lozinka.', korisnik ostaje neprijavljen | negativan |
| TC-53 | `tests/TC-53_admin_pristup_admin_panelu.test.js` | Administrator otvara /admin i vidi Admin panel | pozitivan |
| TC-54 | `tests/TC-54_admin_bez_pristupa.test.js` | Običan korisnik otvara /admin i dobija 'Nemate pristup' | negativan |
| TC-80 | `tests/TC-80_placanje_ispravnom_karticom.test.js` | Rezervacija i plaćanje ispravnom karticom, sjedište postaje zauzeto | pozitivan |
| TC-81 | `tests/TC-81_placanje_isteklom_karticom.test.js` | Plaćanje isteklom karticom: poruka 'Kartica je istekla.', sjedište ostaje slobodno | negativan |

## Testni računi

Testovi koriste sljedeće račune (isti su navedeni u `izvjestaj.md`):

| Uloga | Email | Lozinka | Koristi se u |
|---|---|---|---|
| Korisnik | user@moonlightcinema.ba | User1234! | TC-17, TC-54 |
| Korisnik | amina@moonlightcinema.ba | Amina123! | TC-16 |
| Korisnik | almedin.kurtic00@gmail.com | Almedin1234! | TC-80, TC-81 |
| Administrator | admin@moonlightcinema.ba | Admin123! | TC-53 |

Ako je potrebno koristiti druge račune, mogu se zadati preko varijabli okruženja, bez mijenjanja koda: `TC16_EMAIL`, `TC16_LOZINKA`, `TC17_EMAIL`, `TC54_EMAIL`, `TC54_LOZINKA`, `ADMIN_EMAIL`, `ADMIN_LOZINKA`, `TEST_EMAIL`, `TEST_LOZINKA` (za TC-80 i TC-81), te `BASE_URL` za drugu adresu aplikacije. Primjer (Windows):

```
set ADMIN_EMAIL=drugi.admin@moonlightcinema.ba
set ADMIN_LOZINKA=Lozinka123!
npm test
```

## Napomene

- Testovi TC-80 i TC-81 trebaju buduću projekciju sa slobodnim sjedištem. Projekcije su generisane preko admin panela (Auto generator).
- Test TC-80 pri svakom pokretanju kreira jednu plaćenu rezervaciju, pa se broj slobodnih sjedišta postepeno smanjuje.
