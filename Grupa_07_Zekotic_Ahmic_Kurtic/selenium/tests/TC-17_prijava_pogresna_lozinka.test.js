const assert = require('assert');
const h = require('../helpers');

// TC-17: prijava s pogresnom lozinkom (negativan test)
const PODACI = {
  email: process.env.TC17_EMAIL || 'user@moonlightcinema.ba',
  lozinka: 'User1234@', // pogresna lozinka (ispravna je User1234!)
};

async function upisi(driver, css, tekst) {
  const polje = await h.vidljiv(driver, css);
  await polje.clear();
  await polje.sendKeys(tekst);
}

describe('TC-17 Prijava s pogrešnom lozinkom', () => {
  let driver;
  before(async () => { driver = await h.pokreni(); });
  after(async () => { if (driver) await driver.quit(); });

  it('Prikazana poruka "Pogrešan email ili lozinka." i korisnik ostaje neprijavljen', async () => {
    await h.otvori(driver, '/prijava');
    await upisi(driver, '#mc-loginEmail', PODACI.email);
    await upisi(driver, '#mc-loginPassword', PODACI.lozinka);
    await h.klik(driver, '#mc-loginForm button[type="submit"]');

    const poruka = await h.vidljiv(driver, '#mc-loginError');
    await driver.wait(h.until.elementTextContains(poruka, 'Pogrešan email ili lozinka.'), h.CEKANJE);

    // korisnik ostaje na stranici za prijavu i nema linka "Moje karte"
    await driver.sleep(1500);
    assert.ok((await driver.getCurrentUrl()).includes('/prijava'), 'Korisnik je preusmjeren sa /prijava');
    const mojeKarte = await driver.findElements(h.By.css('a.mc-site-nav__link[href*="moje-karte"]'));
    assert.strictEqual(mojeKarte.length, 0, 'Link "Moje karte" ne bi smio postojati');
  });
});
