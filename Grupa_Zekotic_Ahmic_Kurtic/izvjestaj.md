# Seminarski rad – Formalne metode

**Tema:** Sveobuhvatno testiranje web aplikacije primjenom formalnih i iskustvenih tehnika testiranja

## Članovi grupe

| Ime i prezime | Broj indeksa |
|---|---|
| Sulejman Zekotić | IB230184 |
| Amina Ahmić | IB230354 |
| Almedin Kurtić | IB220347 |

## Podjela posla

| Član | Funkcionalnost | Zadaci |
|---|---|---|
| Amina Ahmić | Registracija i prijava | EP + BVA (registracija i prijava), tabela odlučivanja (kreiranje rezervacije), error guessing, 2 Selenium testa (prijava), uvod izvještaja, spajanje CSV-a |
| Sulejman Zekotić | Moje karte, otkazivanje, recenzije, admin pristup | testni računi i projekcije, postavljanje Selenium projekta, EP + BVA (recenzije i email gosta), tranzicija stanja, 2 Selenium testa (admin pristup), README_pokretanje.md |
| Almedin Kurtić | Rezervacija i plaćanje karticom | EP + BVA (forma kartice), white-box (logika.js + testovi), istraživačko testiranje, 2 Selenium testa (plaćanje), spajanje izvještaja |

## Aplikacija

- **Naziv:** Moonlight Cinema – web sistem za rezervaciju karata u kinu
- **Javni URL:** https://moonlight-cinema.freedev.app
- **Izvorni kod:** https://github.com/aminaahmic/moonlight-cinema
- **Napomena:** Aplikaciju su razvili članovi grupe (Sulejman Zekotić i Amina Ahmić) kao portfolio projekat. Ne koristi stvarno plaćanje.

### Testni korisnički računi

| Uloga | Email | Lozinka |
|---|---|---|
| Korisnik | user@moonlightcinema.local | User1234! |
| Administrator | admin@moonlightcinema.ba | Admin123! |
| Almedin | almedin.kurtic00@gmail.com | Almedin1234! |
---

# 1. Funkcionalnosti koje testiramo

| Oznaka | Funkcionalnost | Opis | Odgovoran |
|---|---|---|---|
| F1 | Registracija i prijava | Kreiranje računa, prijava, odjava, reset lozinke | Amina |
| F2 | Rezervacija i plaćanje | Izbor projekcije i sjedišta, plaćanje karticom ili kasnije | Almedin |
| F3 | Moje karte, otkazivanje, recenzije, admin pristup | Pregled i otkazivanje rezervacija, recenzije filmova, zaštita admin dijela | Sulejman |

# 2. Black-box tehnike testiranja

## 2.1 Ekvivalentno particioniranje (EP)

### 2.1.1 Registracija i prijava (F1)

_(Amina: tabela klasa ekvivalencije za ime, email i lozinku)_

### 2.1.2 Forma kartice (F2) 
_(Almedin: tabela klasa ekvivalencije za ime na kartici, broj kartice, datum isteka i CVC)_

Pravila su preuzeta iz funkcije `validateCardForm` (`assets/js/reservation.js`). Forma prije validacije uklanja sve što nije cifra iz broja, datuma i CVC-a. Validacija kartice se radi samo u pregledniku.

| Polje | Klasa | Predstavnik | Očekivani rezultat | TC_ID |
|---|---|---|---|---|
| Ime | V1: najmanje 2 znaka | Test Korisnik | Nema greške na polju; plaćanje se izvršava | TC-60 |
| Ime | N1: prazno ili samo razmaci | (dva razmaka) | Greška: "Unesi ime i prezime (min 2 slova)." | TC-61 |
| Broj kartice | V2: tačno 16 cifara | 1111111111111111 | Nema greške na polju; plaćanje se izvršava | TC-62 |
| Broj kartice | N2: slova (uklanjaju se, ostaje 0 cifara) | abcd | Greška: "Broj kartice mora imati 16 cifara." | TC-63 |
| Datum isteka | V3: budući datum, mjesec 01-12 | 06/28 | Nema greške na polju; plaćanje se izvršava | TC-64 |
| Datum isteka | N3: nepotpun unos | (prazno) | Greška: "Unesi datum isteka u formatu MM/YY." | TC-65 |
| Datum isteka | N4: istekla godina | 12/25 | Greška: "Kartica je istekla." | TC-66 |
| CVC | V4: 3 ili 4 cifre | 123 | Nema greške na polju; plaćanje se izvršava | TC-67 |
| CVC | N5: prazno | (prazno) | Greška: "CVC mora imati 3 ili 4 cifre." | TC-68 |
| Ime | N2: najmanje 2 znaka, ali bez slova | 123 | Greška: "Unesi ime i prezime (min 2 slova)." | TC-87 |

### 2.1.3 Recenzije i email gosta (F3)

_(Sulejman: tabela klasa ekvivalencije za ocjenu, komentar i email gosta)_

## 2.2 Analiza graničnih vrijednosti (BVA)

### 2.2.1 Registracija i prijava (F1)

_(Amina)_

### 2.2.2 Forma kartice (F2)
_(Almedin)_

Granice za datum zavise od datuma izvršavanja, vrijednosti ispod važe za 12/2026.

| Granica | Ulaz | Očekivani rezultat | TC_ID |
|---|---|---|---|
| Ime, 1 znak | A | Greška: "Unesi ime i prezime (min 2 slova)." | TC-69 |
| Ime, 2 znaka | Al | Nema greške na polju; plaćanje se izvršava | TC-70 |
| Broj, 15 cifara | 111111111111111 | Greška: "Broj kartice mora imati 16 cifara." | TC-71 |
| Broj, 17 cifara | 11111111111111119 | Polje zadržava prvih 16 cifara; nema greške | TC-72 |
| Mjesec 00 | 00/28 | Greška: "Mjesec mora biti od 01 do 12." | TC-73 |
| Mjesec 01 | 01/28 | Nema greške na polju; plaćanje se izvršava | TC-74 |
| Mjesec 12 | 12/28 | Nema greške na polju; plaćanje se izvršava | TC-75 |
| Mjesec 13 | 13/28 | Greška: "Mjesec mora biti od 01 do 12." | TC-76 |
| Prošli mjesec tekuće godine | 11/26 | Greška: "Kartica je istekla." | TC-77 |
| Tekući mjesec | 12/26 | Nema greške na polju; plaćanje se izvršava | TC-78 |
| CVC, 2 cifre | 12 | Greška: "CVC mora imati 3 ili 4 cifre." | TC-79 |
| CVC, 4 cifre | 1234 | Nema greške na polju; plaćanje se izvršava | TC-85 |
| CVC, 5 cifara | 12345 | Polje zadržava prve 4 cifre; nema greške | TC-86 |

### 2.2.3 Recenzije (F3)

_(Sulejman)_

## 2.3 Tabela odlučivanja – kreiranje rezervacije

_(Amina: uslovi, akcije, tabela pravila i testni slučajevi izvedeni iz nje)_

## 2.4 Testiranje tranzicije stanja – rezervacija i sjedište

_(Sulejman: Mermaid dijagram, tabela prelaza, validni i nevalidni prelazi)_

```mermaid
stateDiagram-v2
    [*] --> NaCekanju
    NaCekanju --> Placena
    NaCekanju --> Otkazana
    Placena --> Otkazana
```

# 3. White-box testiranje (JavaScript)
U folderu white_box pokrenuti komandu npm_install, zatim npm test

## 3.1 Opis modula logika.js
_(Almedin: koje pravilo iz aplikacije modul predstavlja i odakle je izdvojeno)_

Modul sadrži pravila plaćanja i cijene iz aplikacije:

| Funkcija | Pravilo | Izvor |
|---|---|---|
| `samoCifre` | uklanja sve što nije cifra | `reservation.js` (`onlyDigits`) |
| `validirajKarticu(podaci, danas)` | validacija forme kartice | `reservation.js` (`validateCardForm`) |
| `cijenaSjedista(tip, osnovna)` | VIP +2, love +3, invalidsko max(4, osnovna − 1) | `Installer.php`, `CinemaRepository.php` (PHP, prepisano u JavaScript) |
| `ukupno(sjedista)` | zbir cijena odabranih sjedišta | `reservation.js` (`updateTotal`) |

Razlike u odnosu na original: funkcija ne mijenja DOM nego vraća `{ ispravno, greske }`, a današnji datum je parametar da testovi ne zavise od sata računara.

## 3.2 Graf toka kontrole
_(Almedin: Mermaid flowchart)_

### validirajKarticu

```mermaid
flowchart TD
  S([Start]) --> D1{"D1: ime < 2?"}
  D1 -- T --> A1["greška: ime"] --> D2
  D1 -- F --> D2{"D2: broj != 16?"}
  D2 -- T --> A2["greška: broj"] --> D3
  D2 -- F --> D3{"D3: istek < 4 cifre?"}
  D3 -- T --> A3["greška: format"] --> D6
  D3 -- F --> D4{"D4: mjesec van 1-12?"}
  D4 -- T --> A4["greška: mjesec"] --> D6
  D4 -- F --> D5{"D5: istekla?"}
  D5 -- T --> A5["greška: istekla"] --> D6
  D5 -- F --> D6{"D6: CVC nije 3 ni 4?"}
  D6 -- T --> A6["greška: CVC"] --> R([return])
  D6 -- F --> R
```

### cijenaSjedista

```mermaid
flowchart TD
  S([Start]) --> D7{"D7: tip"}
  D7 -- vip --> V["osnovna + 2"] --> R([return])
  D7 -- love --> L["osnovna + 3"] --> R
  D7 -- wheelchair --> W["max(4, osnovna - 1)"] --> R
  D7 -- default --> O["osnovna"] --> R
```

### ukupno

```mermaid
flowchart TD
  S([Start]) --> I["zbir = 0"] --> D8{"D8: ima još sjedišta?"}
  D8 -- T --> A["zbir += cijena ili 0"] --> D8
  D8 -- F --> R([return zbir])
```

Ciklomatska složenost (broj odluka + 1, složen uslov se broji kao jedna odluka): `validirajKarticu` = 7, `cijenaSjedista` = 4, `ukupno` = 2.

## 3.3 Testovi i putanje
_(Almedin: tabela test → putanja kroz graf)_

| Test | Ulaz | Putanja |
|---|---|---|
| WB-01, WB-02 | `12a 3/4`, `undefined` | `samoCifre` (nema odluka) |
| WB-03 | sve ispravno | D1F, D2F, D3F, D4F, D5F, D6F |
| WB-04 | sve prazno | D1T, D2T, D3T, D6T |
| WB-05 | 00/27, 13/27 | D1F, D2F, D3F, D4T, D6F |
| WB-06, WB-07 | 12/25, 11/26 | D1F, D2F, D3F, D4F, D5T, D6F |
| WB-08, WB-09 | 12/26; CVC 1234 | D1F, D2F, D3F, D4F, D5F, D6F |
| WB-10 | CVC 12345 | D1F, D2F, D3F, D4F, D5F, D6T |
| WB-11 | vip, 6 | D7 vip |
| WB-12 | love, 6 | D7 love |
| WB-13, WB-14 | wheelchair, 6 i 4 | D7 wheelchair |
| WB-15 | standard, 6 | D7 default |
| WB-16 | [] | D8F |
| WB-17 | tri sjedišta | D8T (3 puta), D8F |

## 3.4 Izračun pokrivenosti
_(Almedin: pokrivenost iskaza i odluka, ispis `npx jest --coverage`)_

**Pokrivenost iskaza** = izvršeni iskazi / ukupni iskazi = 33 / 33 = **100%**

**Pokrivenost odluka** (po grafu): D1–D6 imaju po 2 ishoda (12), D7 ima 4, D8 ima 2. Pokriveno 18 / 18 = **100%**

**Pokrivenost grana po Jestu** (broji i dijelove logičkih izraza '||'): 29 / 29 = **100%**

Pokretanje: `cd white_box && npm install && npm test`

```
-----------|---------|----------|---------|---------|
File       | % Stmts | % Branch | % Funcs | % Lines |
-----------|---------|----------|---------|---------|
logika.js  |     100 |      100 |     100 |     100 |
-----------|---------|----------|---------|---------|
Tests:       18 passed, 18 total
```

# 4. Iskustveno testiranje

## 4.1 Pogađanje pogreške (Error Guessing)

_(Amina: lista pretpostavljenih rizičnih mjesta i rezultati testiranja)_

## 4.2 Istraživačko testiranje (Exploratory Testing)

_(Almedin)_

- **Charter:**
- **Trajanje:** 45 minuta
- **Tester:**
- **Datum:**

### Bilješke sa sesije

| Vrijeme (min) | Šta je urađeno | Šta je primijećeno |
|---|---|---|
| | | |

### Pronađene greške

# 5. Automatizacija testiranja (Selenium + JavaScript)
U folderu white_box pokrenuti komandu npm_install, zatim npm test

_(Sulejman: kratak opis projekta, lista automatizovanih testova i rezultat pokretanja `npm test`)_

| TC_ID | Test fajl | Tip | Autor |
|---|---|---|---|
| | | pozitivan / negativan | |
| | TC-80 | selenium/tests/TC-80_placanje_ispravnom_karticom.test.js | pozitivan | Almedin |
| TC-81 | selenium/tests/TC-81_placanje_isteklom_karticom.test.js | negativan | Almedin |

# 6. Pronađeni bugovi

| TC_ID | Opis buga | Dokaz |
|---|---|---|
| | | dokazi/TC-XX_fail.png |

| TC-86 | Polje "Ime na kartici" prihvata ime koje se sastoji samo od cifara (npr. 123). Poruka na formi traži "ime i prezime (min 2 slova)", ali se provjerava samo dužina (najmanje 2 znaka), pa plaćanje uspješno prođe. Očekivano: greška na polju. Stvarno: poruka "Plaćanje uspješno!" i rezervacija kreirana. | dokazi/TC-87_fail.png |

# 7. Zaključak