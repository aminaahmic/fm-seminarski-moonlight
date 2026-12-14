const assert = require('assert');
const h = require('../helpers');

// TC-16: prijava s ispravnim podacima (pozitivan test)
const KORISNIK = {
  email: process.env.TC16_EMAIL || 'amina@moonlightcinema.ba',
  lozinka: process.env.TC16_LOZINKA || 'Amina123!',
};

async function upisi(driver, css, tekst) {
  const polje = await h.vidljiv(driver, css);
  await polje.clear();
  await polje.sendKeys(tekst);
}

describe('TC-16 Prijava s ispravnim podacima', () => {
  let driver;
  before(async () => { driver = await h.pokreni(); });
  after(async () => { if (driver) await driver.quit(); });

  it('Prikazana poruka "Prijava uspješna." i u meniju se pojavljuje "Moje karte"', async () => {
    await h.otvori(driver, '/prijava');
    await upisi(driver, '#mc-loginEmail', KORISNIK.email);
    await upisi(driver, '#mc-loginPassword', KORISNIK.lozinka);
    await h.klik(driver, '#mc-loginForm button[type="submit"]');

    const poruka = await h.vidljiv(driver, '#mc-loginError');
    await driver.wait(h.until.elementTextContains(poruka, 'Prijava uspješna.'), h.CEKANJE);

    // nakon uspjesne prijave stranica prelazi na pocetnu
    await driver.wait(async () => !(await driver.getCurrentUrl()).includes('/prijava'), h.CEKANJE, 'Stranica nije napustila /prijava');
    const mojeKarte = await h.vidljiv(driver, 'a.mc-site-nav__link[href*="moje-karte"]');
    assert.strictEqual((await mojeKarte.getText()).trim(), 'Moje karte');
  });
});
