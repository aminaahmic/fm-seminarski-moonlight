# Seminarski rad - Formalne metode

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

- **Naziv:** Moonlight Cinema - web sistem za rezervaciju karata u kinu
- **Javni URL:** https://moonlight-cinema.freedev.app
- **Izvorni kod:** https://github.com/aminaahmic/moonlight-cinema
- **Napomena:** Aplikaciju su razvili članovi grupe (Sulejman Zekotić i Amina Ahmić) kao portfolio projekat. Ne koristi stvarno plaćanje.

### Testni korisnički računi

| Uloga | Email | Lozinka |
|---|---|---|
| Korisnik | user@moonlightcinema.ba | User1234! |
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

Pravila su preuzeta iz `app/Auth.php` (server) i `assets/js/auth.js` (preglednik). Klase označene sa V su validne, a sa N nevalidne. Za svaku klasu testiran je jedan predstavnik.

| Polje | Klasa | Predstavnik | Očekivani rezultat | TC_ID |
|---|---|---|---|---|
| Ime | V1: najmanje 2 slova | Amina Ahmić | Registracija uspješna | TC-01 |
| Ime | N1: prazno | (prazno) | 'Ime je obavezno.' | TC-02 |
| Ime | N2: manje od 2 slova | A | 'Ime mora imati najmanje 2 slova.' | TC-03 |
| Email | V2: ispravan i neregistrovan | amina@moonlightcinema.ba | Registracija uspješna | TC-01 |
| Email | N3: bez znaka @ | aminaamoonlightcinema.ba | 'Unesite ispravan email.' | TC-06 |
| Email | N4: prazno | (prazno) | 'Email je obavezan.' | TC-07 |
| Email | N5: već registrovan | user@moonlightcinema.ba | 'Email je već registrovan.' | TC-08 |
| Lozinka | V3: 8+ znakova, veliko slovo, broj, specijalni znak, bez razmaka | Amina123! | Registracija uspješna | TC-01 |
| Lozinka | N6: kraća od 8 znakova | Test12! | 'Lozinka mora imati: 8 karaktera.' | TC-09 |
| Lozinka | N7: bez velikog slova | test123! | 'Lozinka mora imati: veliko slovo.' | TC-12 |
| Lozinka | N8: bez broja | Testtest! | 'Lozinka mora imati: broj.' | TC-13 |
| Lozinka | N9: bez specijalnog znaka | Test1234 | 'Lozinka mora imati: specijalni znak.' | TC-14 |
| Lozinka | N10: s razmakom | Test 123! | 'Lozinka mora imati: bez razmaka.' | TC-15 |
| Prijava | V4: postojeći email i tačna lozinka | amina@moonlightcinema.ba / Amina123! | 'Prijava uspješna.' | TC-16 |
| Prijava | N11: pogrešna lozinka | user@moonlightcinema.ba / User1234@ | 'Pogrešan email ili lozinka.' | TC-17 |

Rezultat: svi testovi iz tabele su Pass.

### 2.1.2 Forma kartice (F2) 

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

Pravila su preuzeta iz `app/CinemaRepository.php` (`submitReview`, `createReservation`), `assets/js/reviews.js`, `assets/js/reservation.js` i `app/routes/pages.php` (zaštita admin stranica).

| Polje / uslov | Klasa | Predstavnik | Očekivani rezultat | TC_ID |
|---|---|---|---|---|
| Ocjena | V1: od 1 do 5 | 4 | 'Recenzija uspješno poslana.' | TC-30 |
| Ocjena | N1: nije odabrana | (bez zvjezdica) | 'Odaberite ocjenu.' | TC-31 |
| Ocjena | N2: izvan opsega (poslano serveru) | 6 | 'Neispravni podaci.' | TC-34 |
| Pravo na recenziju | V2: korisnik rezervisao film i nije ga ocijenio | film s rezervacijom | 'Recenzija uspješno poslana.' | TC-30 |
| Pravo na recenziju | N3: korisnik nije rezervisao film | film bez rezervacije | 'Možete ostaviti recenziju samo ako ste rezervisali film.' | TC-36 |
| Pravo na recenziju | N4: film je već ocijenjen | isti film drugi put | 'Već ste ostavili recenziju za ovaj film.' | TC-37 |
| Pravo na recenziju | N9: jedina rezervacija za film je otkazana | rezervacija pa otkazivanje | 'Možete ostaviti recenziju samo ako ste rezervisali film.' | TC-56 |
| Email gosta | V3: ispravan email | gost@test.ba | Rezervacija kreirana, karta na email | TC-42 |
| Email gosta | N5: prazno | (prazno) | 'Unesite email prije nastavka.' | TC-40 |
| Email gosta | N6: bez domene | gost@mail | 'Unesite ispravan email (npr. ime@email.com).' | TC-41 |
| Pristup /admin | V4: administrator | admin račun | Prikazan Admin panel | TC-53 |
| Pristup /admin | N7: običan korisnik | korisnički račun | 'Nemate pristup' | TC-54 |
| Pristup /admin | N8: neprijavljen gost | bez prijave | 'Nemate pristup' | TC-55 |

Rezultat: svi testovi iz tabele su Pass, osim TC-56. Korisnik čija je jedina rezervacija otkazana ipak može ostaviti recenziju (bug, sekcija 6).

## 2.2 Analiza graničnih vrijednosti (BVA)

### 2.2.1 Registracija i prijava (F1)

Testirane su vrijednosti na donjoj granici i neposredno oko nje (min-1, min, min+1). Aplikacija ne definiše gornju granicu za ime i lozinku, pa nju nije bilo moguće testirati.

| Polje | Granica | Vrijednost | Očekivani rezultat | TC_ID | Status |
|---|---|---|---|---|---|
| Ime (min 2 slova) | min-1 | A (1 znak) | 'Ime mora imati najmanje 2 slova.' | TC-03 | Pass |
| Ime | min | Am (2 znaka) | Registracija uspješna | TC-04 | Pass |
| Ime | min+1 | Ami (3 znaka) | Registracija uspješna | TC-05 | Pass |
| Lozinka (min 8 znakova) | min-1 | Test12! (7 znakova) | 'Lozinka mora imati: 8 karaktera.' | TC-09 | Pass |
| Lozinka | min | Test123! (8 znakova) | Registracija uspješna | TC-10 | Pass |
| Lozinka | min+1 | Test1234! (9 znakova) | Registracija uspješna | TC-11 | Pass |

### 2.2.2 Forma kartice (F2)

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

Ocjena mora biti od 1 do 5, a komentar ima najviše 300 znakova. Forma dozvoljava samo 1 do 5 zvjezdica, pa su vrijednosti 0 i 6 poslane direktno serveru preko konzole preglednika (`fetch` na `/api`, akcija `mc_submit_review`). Tako je provjerena i serverska validacija, a ne samo forma.

| Polje | Granica | Vrijednost | Očekivani rezultat | TC_ID | Status |
|---|---|---|---|---|---|
| Ocjena (1-5) | min-1, u formi | nije odabrana | 'Odaberite ocjenu.' | TC-31 | Pass |
| Ocjena | min-1, serveru | 0 | 'Neispravni podaci.' | TC-35 | Pass |
| Ocjena | min | 1 | Recenzija poslana | TC-32 | Pass |
| Ocjena | max | 5 | Recenzija poslana | TC-33 | Pass |
| Ocjena | max+1, serveru | 6 | 'Neispravni podaci.' | TC-34 | Pass |
| Komentar (max 300) | max | 300 znakova | Brojač 300 / 300, recenzija poslana | TC-38 | Pass |
| Komentar | max+1 | pokušaj 301. znaka | Polje ne prima znak, brojač ostaje 300 / 300 | TC-39 | Pass |

## 2.3 Tabela odlučivanja - kreiranje rezervacije

Modelirano je pravilo za kreiranje rezervacije iz funkcije `createReservation` (`app/CinemaRepository.php`) i forme za rezervaciju (`assets/js/reservation.js`).

**Uslovi**

- U1: Korisnik je prijavljen
- U2: Email gosta je ispravan (bitno samo za gosta)
- U3: Odabrano sjedište je slobodno
- U4: Sjedište je invalidsko
- U5: Plaćanje karticom (u suprotnom: plaćanje na blagajni)
- U6: Uploadovan je dokaz o invaliditetu

**Akcije**

- A1: Rezervacija je plaćena, sjedište zauzeto
- A2: Rezervacija je na čekanju, sjedište rezervisano
- A3: Karta se šalje na email gosta
- A4: Poruka greške, rezervacija se ne kreira

**Tabela pravila** (`-` znači da uslov nije bitan za ishod)

| | R1 | R2 | R3 | R4 | R5 | R6 | R7 |
|---|---|---|---|---|---|---|---|
| U1 Prijavljen | Da | Da | Ne | Ne | Da | Da | Da |
| U2 Email gosta ispravan | - | - | Da | Ne | - | - | - |
| U3 Sjedište slobodno | Da | Da | Da | - | Ne | Da | Da |
| U4 Invalidsko sjedište | Ne | Ne | Ne | - | - | Da | Da |
| U5 Plaćanje karticom | Da | Ne | Ne | - | - | Da | Da |
| U6 Dokaz uploadovan | - | - | - | - | - | Ne | Da |
| A1 Plaćena | X | | | | | | X |
| A2 Na čekanju | | X | X | | | | |
| A3 Karta na email gosta | | | X | | | | |
| A4 Greška | | | | 'Unesite ispravan email (npr. ime@email.com).' | 'Sjedište X-Y nije dostupno.' | 'Potrebno je uploadovati dokaz o invaliditetu.' | |
| Testni slučaj | TC-18 | TC-19 | TC-20 | TC-21 | TC-22 | TC-23 | TC-24 |
| Status | Pass | Pass | Pass | Pass | Pass | Pass | Pass |

Puna tabela sa 6 uslova imala bi 2^6 = 64 kombinacije. Kolone u kojima neki uslov ne mijenja ishod su spojene. Na primjer, kad je email gosta neispravan (R4), rezervacija se odbija bez obzira na sjedište i način plaćanja. Tako je dobijeno 7 pravila, a iz svakog je izveden jedan testni slučaj.

## 2.4 Testiranje tranzicije stanja - rezervacija i sjedište

Entitet je rezervacija, zajedno sa sjedištem koje zauzima. Statusi su preuzeti iz koda: rezervacija `pending` (Na čekanju), `paid` (Plaćena) i `cancelled` (Otkazana), a sjedište `available` (Slobodno), `reserved` (Rezervisano) i `occupied` (Zauzeto). Neplaćena rezervacija se automatski otkazuje nakon 15 minuta (`expirePendingReservations`).

```mermaid
stateDiagram-v2
    [*] --> NaCekanju: Plati na blagajni
    [*] --> Placena: Plati karticom
    NaCekanju --> Placena: plaćanje u Moje karte
    NaCekanju --> Otkazana: otkazivanje
    NaCekanju --> Otkazana: istek 15 minuta
    Placena --> Otkazana: otkazivanje
    Otkazana --> [*]
```

**Validni prelazi**

| Trenutno stanje | Događaj | Sljedeće stanje | Sjedište | TC_ID | Status |
|---|---|---|---|---|---|
| (nema rezervacije) | Plati na blagajni | Na čekanju | Slobodno -> Rezervisano | TC-43 | Pass |
| (nema rezervacije) | Plati karticom | Plaćena | Slobodno -> Zauzeto | TC-18 | Pass |
| Na čekanju | Plaćanje u Moje karte | Plaćena | Rezervisano -> Zauzeto | TC-44 | Pass |
| Na čekanju | Otkazivanje | Otkazana | Rezervisano -> Slobodno | TC-45 | Pass |
| Plaćena | Otkazivanje | Otkazana | Zauzeto -> Slobodno | TC-46 | Pass |
| Na čekanju | Istek 15 minuta | Otkazana | Rezervisano -> Slobodno | TC-47 | Pass |

**Nevalidni prelazi**

| Trenutno stanje | Događaj | Očekivano | Stvarno | TC_ID | Status |
|---|---|---|---|---|---|
| Otkazana | Plaćanje | Odbijeno | 'Rezervacija ne postoji, nije vaša ili je već plaćena.' | TC-48 | Pass |
| Plaćena | Ponovno plaćanje | Odbijeno | 'Rezervacija ne postoji, nije vaša ili je već plaćena.' | TC-49 | Pass |
| Tuđa rezervacija | Otkazivanje | Odbijeno | 'Rezervacija nije pronađena.' | TC-50 | Pass |
| Otkazana | Ponovno otkazivanje | Odbijeno | Prihvaćeno: 'Rezervacija je otkazana.' | TC-51 | Fail |
| Sjedište Zauzeto ili Rezervisano | Odabir sjedišta | Onemogućeno | Sjedište se ne može odabrati | TC-52 | Pass |

Testovi TC-43 do TC-51 izvršeni su jednom skriptom u konzoli preglednika. Skripta poziva iste API akcije koje koristi stranica (`mc_create_reservation`, `mc_pay_pending_reservation`, `mc_cancel_reservation`) i nakon svakog koraka provjerava status sjedišta (`mc_get_seats`). Za TC-47 skripta je čekala 16 minuta da neplaćena rezervacija istekne.

# 3. White-box testiranje (JavaScript)

U folderu `white_box` pokrenuti `npm install`, zatim `npm test`.

## 3.1 Opis modula logika.js

Modul sadrži pravila plaćanja i cijene iz aplikacije:

| Funkcija | Pravilo | Izvor |
|---|---|---|
| `samoCifre` | uklanja sve što nije cifra | `reservation.js` (`onlyDigits`) |
| `validirajKarticu(podaci, danas)` | validacija forme kartice | `reservation.js` (`validateCardForm`) |
| `cijenaSjedista(tip, osnovna)` | VIP +2, love +3, invalidsko max(4, osnovna - 1) | `Installer.php`, `CinemaRepository.php` (PHP, prepisano u JavaScript) |
| `ukupno(sjedista)` | zbir cijena odabranih sjedišta | `reservation.js` (`updateTotal`) |

Razlike u odnosu na original: funkcija ne mijenja DOM nego vraća `{ ispravno, greske }`, a današnji datum je parametar da testovi ne zavise od sata računara.

## 3.2 Graf toka kontrole

### validirajKarticu

```mermaid
flowchart TD
  S([Start]) --> D1{"D1: ime < 2?"}
  D1 -- T --> A1["greska: ime"] --> D2
  D1 -- F --> D2{"D2: broj != 16?"}
  D2 -- T --> A2["greska: broj"] --> D3
  D2 -- F --> D3{"D3: istek < 4 cifre?"}
  D3 -- T --> A3["greska: format"] --> D6
  D3 -- F --> D4{"D4: mjesec van 1-12?"}
  D4 -- T --> A4["greska: mjesec"] --> D6
  D4 -- F --> D5{"D5: istekla?"}
  D5 -- T --> A5["greska: istekla"] --> D6
  D5 -- F --> D6{"D6: CVC nije 3 ni 4?"}
  D6 -- T --> A6["greska: CVC"] --> R([return])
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

**Pokrivenost iskaza** = izvršeni iskazi / ukupni iskazi = 33 / 33 = **100%**

**Pokrivenost odluka** (po grafu): D1-D6 imaju po 2 ishoda (12), D7 ima 4, D8 ima 2. Pokriveno 18 / 18 = **100%**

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

Na osnovu iskustva sa sličnim aplikacijama pretpostavljena su mjesta na kojima se greške često javljaju, a zatim je svako od njih testirano.

| # | Pretpostavljeno rizično mjesto | Zašto je rizično | TC_ID | Rezultat |
|---|---|---|---|---|
| 1 | SQL izraz u polju za email pri prijavi (`' OR 1=1 --`) | Unos ide u upit nad bazom, pa bi mogao zaobići prijavu | TC-25 | Pass: email validacija odbija unos |
| 2 | HTML i JavaScript u imenu pri registraciji (`<script>alert(1)</script>`) | Ime se kasnije prikazuje na stranici, pa bi se skripta mogla izvršiti (XSS) | TC-26 | Pass: ime se prikazuje kao običan tekst |
| 3 | Dugme Back u pregledniku nakon odjave | Preglednik može prikazati sačuvanu zaštićenu stranicu | TC-27 | Pass: traži se ponovna prijava |
| 4 | Upload pogrešnog tipa fajla kao dokaza o invaliditetu (.txt) | Server čuva fajl, pa bi mogao primiti opasan sadržaj | TC-28 | Pass: 'Dozvoljeni su samo JPG, PNG, WEBP i PDF fajlovi.' |
| 5 | Ručna izmjena ID-a rezervacije u URL-u za preuzimanje karte | Korisnik bi mogao vidjeti tuđu kartu | TC-29 | Pass: tuđa karta se ne prikazuje |

Svih 5 pretpostavljenih slabih mjesta je dobro zaštićeno. Greške su ipak pronađene na drugim mjestima (TC-51, TC-87, TC-88 i TC-89, sekcija 6).

## 4.2 Istraživačko testiranje (Exploratory Testing)

- **Charter:** Istražiti put od izbora filma preko rezervacije i plaćanja do karte i otkazivanja, na desktop i mobilnom prikazu, s ciljem pronalaska grešaka u toku i porukama.
- **Trajanje:** 45 minuta
- **Tester:** Almedin Kurtić
- **Datum:** 15.12.2026.
- **Okruženje:** Google Chrome (desktop) i mobilni prikaz u DevTools-u (iPhone SE, Samsung Galaxy Z Fold 6)
- **Nalog:** korisnički račun iz tabele testnih računa

### Bilješke sa sesije

| Vrijeme (min) | Šta je urađeno | Šta je primijećeno |
|---|---|---|
| 0–8 | Registracija, prijava, pregled svih filmova | Sve radi ispravno |
| 0–8 | Pregled postera i slika | Sve slike se učitavaju |
| 0–8 | Provjera linkova | Svi linkovi rade, osim trailera za film Sicario (video je uklonjen sa YouTubea), vidi Z5 |
| 0–8 | Pregled opisa filmova | Opisi su ispravni, tekst se nigdje ne prelijeva niti izlazi iz okvira |
| 0–8 | Recenzija filma bez kupljene karte | Greška: Nije moguće ocijeniti film bez kupljene karte |
| 0–8 | Recenzija samo s ocjenom, pa samo s komentarom | Samo ocjena: potvrda da će se recenzija poslati bez komentara. Samo komentar: prikazuje se greška |
| 8–23 | Pokušaj rezervacije za datum u prošlosti | Nije moguće, prošli datumi su sivi (grayed-out) i jasno je da se ne mogu odabrati |
| 8–23 | Odabir sjedišta, "Plati na blagajni" | Radi ispravno, sjedišta postaju zauzeta |
| 8–23 | Označavanje i odznačavanje sjedišta | Radi ispravno |
| 8–23 | Odabir više sjedišta | Cijena se ispravno sabira |
| 8–23 | Plaćanje karticom, datum isteka `12/89` | Kartica je prihvaćena, iako je datum nerealan (kartice važe 2-5 godina), vidi Z1 |
| 8–23 | Brisanje datuma isteka kartice tasterom Backspace | Kad se obriše godina, dalji Backspace ne briše mjesec, vidi TC-88 |
| 8–23 | Odabir invalidskog sjedišta | Prikazuje se obavijest da je potreban dokaz o invaliditetu, ali prolazi bilo koji fajl ispravnog formata, vidi Z3 |
| 8–23 | Plaćanje karticom, povratak na izbor sjedišta, pa ponovo plaćanje | Uneseni podaci ostaju sačuvani |
| 8–23 | Broj kartice `0000 0000 0000 0000` | Plaćanje uspješno, vidi Z2 |
| 8–23 | Ime na kartici `@1`, ostali podaci ispravni | Rezervacija prolazi, već poznata greška u TC-87 |
| 8–23 | Mjesec isteka `15` | Prikazuje se greška da je raspon mjeseca 01-12 |
| 8–23 | Dupli klik na "Plati" | Ne pravi se dupla rezervacija |
| 8–23 | Osvježavanje stranice odmah nakon klika na "Plati" | Plaćanje se prekida i rezervacija se ne kreira |
| 8–23 | Klik na "Nazad" odmah nakon klika na "Plati" | Forma se zatvori, ali se plaćanje izvrši, vidi Z4 |
| 23–29 | Tab "Filmovi": pretraga po nazivu | Pretraga je automatska pri unosu i radi i za tekst iz sredine naziva |
| 23–29 | Filter po žanru | Radi ispravno |
| 23–29 | Filter po datumu, datum 10 dana u prošlosti | Filmovi se i dalje prikazuju, a pri rezervaciji se prošli datum ne može odabrati, vidi Z6 |
| 23–29 | Filteri po trajanju i po sali | Rade ispravno |
| 29–38 | Tab "Moje karte" | Prikazuju se statusi "Rezervisana" (plaća se na blagajni) i "Kupljena" (plaćeno karticom) |
| 29–38 | Prikaz QR koda i skeniranje | QR radi, skeniranjem se dobije broj karte (npr. "MC-43") |
| 29–38 | "Plati odmah" na rezervisanoj karti | Plaćanje karticom radi |
| 29–38 | "Plati odmah" na karti koja sadrži više običnih i jedno invalidsko sjedište | Dokaz o invaliditetu se ne može zaobići |
| 29–38 | Kupljena karta | Moguće je preuzeti račun, tj. kartu |
| 29–38 | Otkazivanje rezervisane karte | Traži se potvrda, nakon potvrde karta je otkazana |
| 29–38 | Otkazivanje kupljene karte | Prikazuje se obavijest da će novac biti vraćen |
| 29–38 | Provjera sjedišta nakon otkazivanja | Sjedišta ponovo postaju slobodna |
| 38–45 | Prijava, izbor filma, rezervacija, otkazivanje i recenzija u mobilnom prikazu (iPhone SE i Z Fold 6) | Sve radi kao na desktopu. Na Z Fold 6 je teže odabrati sjedište zbog sitnog prikaza, vidi Z7 |
| 38–45 | Ručna izmjena URL-a u `rezervacija?mid=9999` | Stranica ostaje na "Učitavanje odabranog filma...", vidi TC-89 |
| 38–45 | Isto sjedište u dva taba: plaćanje u prvom, pa u drugom | U drugom tabu se prikazuje da je sjedište zauzeto, dvostruka rezervacija nije moguća |

### Pronađene greške

| ID | Opis | Koraci | Očekivano | Stvarno | Dokaz |
|---|---|---|---|---|---|
| TC-88 | Mjesec u datumu isteka kartice ne može se obrisati tasterom Backspace | 1. Na formi za plaćanje upisano `1228` u polje datuma. 2. Pritisnuti Backspace dok se ne obriše godina. 3. Nastavi pritiskati Backspace. | Brišu se i cifre mjeseca | Ostaje `12/`, mjesec se ne može obrisati | dokazi/TC-88_fail.png |
| TC-89 | Nepostojeći film u URL-u: stranica beskonačno "učitava" | Otvori `/rezervacija?mid=9999` | Poruka da film ne postoji ili preusmjeravanje na stranicu 404 | Stalno se prikazuje "Učitavanje odabranog filma...", bez poruke greške | dokazi/TC-89_fail.png |

Pored ovih grešaka, ime `@1` (pronađeno u ovoj sesiji) prolazi isto kao ime `123`, vidi TC-87 u sekciji 6.

### Zapažanja i slabosti

| ID | Zapažanje | Dokaz |
|---|---|---|
| Z1 | Datum isteka nema gornju granicu: `12/89` je prihvaćen, iako kartica ne važi toliko dugo | dokazi/Z1_istek_12-89.png |
| Z2 | Broj kartice `0000 0000 0000 0000` je prihvaćen, jer se provjerava samo broj cifara, a ne ispravnost broja | dokazi/Z2_kartica_nule.png |
| Z3 | Kao dokaz o invaliditetu prolazi bilo koji fajl ispravnog formata (JPG, PNG, PDF), sadržaj se ne provjerava | dokazi/Z3_dokaz_invaliditet.png |
| Z4 | Klik na "Nazad" odmah nakon "Plati" zatvara formu, ali se plaćanje ipak izvrši, pa korisnik ne vidi potvrdu u formi | dokazi/Z4_nazad_placanje.png |
| Z5 | Trailer za film Sicario nije dostupan (video uklonjen sa YouTubea) | dokazi/Z5_trailer_sicario.png |
| Z6 | Filter po datumu u prošlosti i dalje prikazuje filmove, iako se oni za taj datum ne mogu rezervisati | dokazi/Z6_filter_datum.png |
| Z7 | Na Z Fold 6 su sjedišta sitna i teško ih je odabrati | dokazi/Z7_zfold_sjedista.png |

- Ovu stavku ne smatramo greškom nego prijedlogom: pri pregledu filmova bi bilo praktično kad bi se film otvarao klikom na cijelu karticu, a ne samo na dugme "Saznaj više".

### Zaključak sesije

U 45 minuta pokriven je cijeli put korisnika: pregled filmova i filtera, izbor termina i sjedišta, plaćanje karticom i na blagajni, Moje karte, otkazivanje i mobilni prikaz. Nađene su dvije greške (TC-88 i TC-89), potvrđen je i propust validacije imena iz TC-87 (`@1`), i zabilježeno sedam slabosti (Z1–Z7), većinom u validaciji forme za karticu koja se radi u pregledniku. Glavni tok (rezervacija, plaćanje, otkazivanje, oslobađanje sjedišta) radi ispravno i na desktopu i na mobilnom prikazu, a dupli klik i isto sjedište u dva taba ne prave dvostruku rezervaciju.

# 5. Automatizacija testiranja (Selenium + JavaScript)

U folderu `selenium` pokrenuti `npm install`, zatim `npm test` (detaljno u `selenium/README_pokretanje.md`).

Projekat koristi Node.js, paket `selenium-webdriver` (upravljanje Chrome preglednikom) i `mocha` (pokretanje testova). Svi testovi se izvršavaju direktno nad javnim URL-om aplikacije. Zajedničke funkcije (otvaranje preglednika, prijava, klik, čekanje elementa, odabir slobodnog sjedišta, popunjavanje kartice) nalaze se u `selenium/helpers.js`. Svaki test se nalazi u zasebnom fajlu čiji naziv počinje TC_ID-em iz `test_slucajevi.csv`.

Automatizovano je 6 testnih slučajeva iz prethodnih faza: 3 pozitivna i 3 negativna.

| TC_ID | Test fajl | Šta provjerava | Tip | Autor |
|---|---|---|---|---|
| TC-16 | selenium/tests/TC-16_prijava_ispravni_podaci.test.js | Poruka 'Prijava uspješna.' i link 'Moje karte' u meniju | pozitivan | Amina |
| TC-17 | selenium/tests/TC-17_prijava_pogresna_lozinka.test.js | Poruka 'Pogrešan email ili lozinka.', korisnik ostaje na /prijava | negativan | Amina |
| TC-53 | selenium/tests/TC-53_admin_pristup_admin_panelu.test.js | Administrator vidi Admin panel na /admin | pozitivan | Sulejman |
| TC-54 | selenium/tests/TC-54_admin_bez_pristupa.test.js | Običan korisnik na /admin dobija 'Nemate pristup' | negativan | Sulejman |
| TC-80 | selenium/tests/TC-80_placanje_ispravnom_karticom.test.js | Plaćanje ispravnom karticom, sjedište postaje zauzeto | pozitivan | Almedin |
| TC-81 | selenium/tests/TC-81_placanje_isteklom_karticom.test.js | Poruka 'Kartica je istekla.', sjedište ostaje slobodno | negativan | Almedin |

Rezultat pokretanja `npm test`:

```
> mocha tests --timeout 90000

  TC-16 Prijava s ispravnim podacima
    √ Prikazana poruka "Prijava uspješna." i u meniju se pojavljuje "Moje karte" (5231ms)

  TC-17 Prijava s pogrešnom lozinkom
    √ Prikazana poruka "Pogrešan email ili lozinka." i korisnik ostaje neprijavljen (4171ms)

  TC-53 Administrator otvara admin panel
    √ Prikazuje se Admin panel (445ms)

  TC-54 Običan korisnik nema pristup admin panelu
    √ Prikazuje se "Nemate pristup" (254ms)

  TC-80 Rezervacija i placanje ispravnom karticom
    √ Prikazana poruku o uspjesnom placanju i sjedište postaje zauzeto (3859ms)

  TC-81 Placanje isteklom karticom
    √ Prikazano "Kartica je istekla." i sjediste ostaje slobodno (5341ms)

  6 passing (1m)
```

Svih 6 automatizovanih testova prolazi (pokrenuto 15.12.2026).

# 6. Pronađeni bugovi

| TC_ID | Opis buga | Dokaz |
|---|---|---|
| TC-51 | Server dozvoljava ponovno otkazivanje već otkazane rezervacije. Zahtjev `mc_cancel_reservation` s ID-em otkazane rezervacije vraća 'Rezervacija je otkazana.', jer `cancelReservationForUser` provjerava samo da li rezervacija pripada korisniku, a ne i njen status. Očekivano: poruka greške (nevalidni prelaz Otkazana -> Otkazana). Moguća posljedica (iz koda): ponovno otkazivanje oslobađa sjedišta te rezervacije, pa ako je sjedište u međuvremenu prodano drugom korisniku, moglo bi ponovo postati slobodno i biti prodano dva puta. | dokazi/TC-51_fail.png |
| TC-87 | Polje "Ime na kartici" prihvata ime koje se sastoji samo od cifara (npr. 123). Poruka na formi traži "ime i prezime (min 2 slova)", ali se provjerava samo dužina (najmanje 2 znaka), pa plaćanje uspješno prođe. Očekivano: greška na polju. Stvarno: poruka "Plaćanje uspješno!" i rezervacija kreirana. Isto vrijedi za ime `@1` (pronađeno u istraživačkoj sesiji). | dokazi/TC-87_fail.png |
| TC-56 | Korisnik može ostaviti recenziju za film čiju je jedinu rezervaciju otkazao. Nakon rezervacije i otkazivanja, slanje recenzije vraća 'Recenzija uspješno poslana.'. Uzrok (iz koda): funkcija `userCanReviewMovie` broji sve rezervacije korisnika za film, bez provjere statusa, pa se računa i otkazana rezervacija. Očekivano: 'Možete ostaviti recenziju samo ako ste rezervisali film.' | dokazi/TC-56_fail.png (recenzija spremljena), dokazi/TC-56_fail_moje_karte.png (korisnik nema nijednu aktivnu rezervaciju) |
| TC-88 | Mjesec u datumu isteka kartice ne može se obrisati tasterom Backspace. Kad se obriše godina, u polju ostaje npr. `12/` i dalji Backspace ne briše mjesec. Očekivano: brišu se i cifre mjeseca. | dokazi/TC-88_fail.png |
| TC-89 | Otvaranje `rezervacija?mid=9999` (nepostojeći film): stranica stalno prikazuje "Učitavanje odabranog filma...". Pri neuspješnom odgovoru servera funkcija samo završi, a indikator učitavanja se ne sakrije. Očekivano: poruka da film ne postoji ili preusmjeravanje na 404. | dokazi/TC-89_fail.png |

# 7. Zaključak

Aplikacija Moonlight Cinema testirana je kroz tri funkcionalnosti: registraciju i prijavu, rezervaciju s plaćanjem karticom, te pregled i otkazivanje karata, recenzije i pristup admin dijelu. Ukupno je izvršeno **86 testnih slučajeva** iz `test_slucajevi.csv`: **81 je prošao (Pass), a 5 nisu (Fail)**.

| Tehnika | Broj testnih slučajeva | Pass | Fail |
|---|---|---|---|
| Ekvivalentno particioniranje i analiza graničnih vrijednosti | 57 | 55 | 2 (TC-56, TC-87) |
| Tabela odlučivanja | 7 | 7 | 0 |
| Tranzicija stanja | 10 | 9 | 1 (TC-51) |
| Pogađanje pogreške | 5 | 5 | 0 |
| Istraživačko testiranje | 2 | 0 | 2 (TC-88, TC-89) |
| White-box (logika.js) | 3 slučaja u CSV-u, 18 jediničnih testova | 18 | 0 |
| Selenium automatizacija | 2 u CSV-u (TC-80, TC-81); ukupno 6 automatizovanih testova (i TC-16, TC-17, TC-53, TC-54) | 6 | 0 |

Formalne tehnike su pokazale da aplikacija dobro provjerava ulazne podatke na granicama i u nevalidnim klasama, i to i u pregledniku i na serveru (npr. ocjene 0 i 6 poslane direktno serveru su odbijene). White-box testovi postigli su 100% pokrivenost iskaza i 100% pokrivenost odluka za `logika.js`. Pogađanjem pogreške nije pronađen sigurnosni propust: SQL izraz, HTML u imenu, pristup tuđoj karti i upload pogrešnog fajla su ispravno odbijeni.

Pronađeno je pet grešaka:

- **TC-51:** server dozvoljava ponovno otkazivanje već otkazane rezervacije, jer se pri otkazivanju ne provjerava status rezervacije. Ovo je ozbiljnija greška, jer ponovno otkazivanje oslobađa sjedišta koja su u međuvremenu mogla biti prodana drugom korisniku. Preporuka: u `cancelReservationForUser` dozvoliti otkazivanje samo rezervacija u statusu `pending` ili `paid`.
- **TC-56:** korisnik može ostaviti recenziju za film čiju je jedinu rezervaciju otkazao, jer se pri provjeri prava na recenziju ne gleda status rezervacije. Preporuka: u `userCanReviewMovie` brojati samo rezervacije u statusu `pending` ili `paid`.
- **TC-87:** polje „Ime na kartici“ prihvata ime od samih cifara, iako poruka traži slova. Preporuka: uz dužinu provjeravati i da ime sadrži slova.
- **TC-88:** mjesec u datumu isteka kartice ne može se obrisati tasterom Backspace. Preporuka: u funkciji `formatExpirySmart` omogućiti brisanje i kad polje završava znakom `/`.
- **TC-89:** za nepostojeći film u URL-u stranica za rezervaciju stalno prikazuje "Učitavanje...". Preporuka: u `loadFilmCard` sakriti indikator i prikazati poruku kad server vrati grešku.

Istraživačko testiranje je pokazalo i slabosti validacije forme za karticu (Z1–Z3): datum isteka bez gornje granice, broj kartice od samih nula i ime bez slova prolaze, jer se validacija radi samo u pregledniku i provjerava samo dužinu unosa. Zbog toga bi bilo korisno dodati provjeru ispravnosti broja kartice (Luhn algoritam) i gornju granicu godine isteka (trenutna godina + 5). Kao prijedlog poboljšanja upotrebljivosti navodimo da se film otvara klikom na cijelu karticu, a ne samo na dugme "Saznaj više".
