const assert = require('assert');
const h = require('../helpers');

describe('TC-80 Rezervacija i placanje ispravnom karticom', () => {
  let driver;
  before(async () => { driver = await h.pokreni(); await h.prijavi(driver); });
  after(async () => { if (driver) await driver.quit(); });
  it('Prikazana poruku o uspjesnom placanju i sjedište postaje zauzeto', async () => {
    const cilj = await h.odaberiSjediste(driver);
    const godina = String((new Date().getFullYear() + 2) % 100).padStart(2, '0');
    await h.popuniKarticu(driver, { ime: 'Test Korisnik', broj: '1111111111111111', istek: `12${godina}`, cvc: '123' });
    await h.klik(driver, '#mc-pay-submit');
    const toast = await h.vidljiv(driver, '#mc-toast-text');
    await driver.wait(h.until.elementTextContains(toast, 'Plaćanje uspješno'), h.CEKANJE);
    assert.ok(await h.sjedisteZauzeto(driver, cilj), `Sjediste ${cilj.kljuc} je i dalje slobodno`);
  });
});