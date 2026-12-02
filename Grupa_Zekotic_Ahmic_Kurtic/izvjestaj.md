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

### 2.1.3 Recenzije i email gosta (F3)

_(Sulejman: tabela klasa ekvivalencije za ocjenu, komentar i email gosta)_

## 2.2 Analiza graničnih vrijednosti (BVA)

### 2.2.1 Registracija i prijava (F1)

_(Amina)_

### 2.2.2 Forma kartice (F2)

_(Almedin)_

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

## 3.1 Opis modula logika.js

_(Almedin: koje pravilo iz aplikacije modul predstavlja i odakle je izdvojeno)_

## 3.2 Graf toka kontrole

_(Almedin: Mermaid flowchart)_

## 3.3 Testovi i putanje

_(Almedin: tabela test → putanja kroz graf)_

## 3.4 Izračun pokrivenosti

_(Almedin: pokrivenost iskaza i odluka, ispis `npx jest --coverage`)_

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

### Pronađene greške

# 5. Automatizacija testiranja (Selenium + JavaScript)

_(Sulejman: kratak opis projekta, lista automatizovanih testova i rezultat pokretanja `npm test`)_

| TC_ID | Test fajl | Tip | Autor |
|---|---|---|---|
| | | pozitivan / negativan | |

# 6. Pronađeni bugovi

| TC_ID | Opis buga | Dokaz |
|---|---|---|
| | | dokazi/TC-XX_fail.png |

# 7. Zaključak
