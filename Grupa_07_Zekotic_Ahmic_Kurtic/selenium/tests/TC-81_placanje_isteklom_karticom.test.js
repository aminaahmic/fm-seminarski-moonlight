const assert = require('assert');
const h = require('../helpers');

describe('TC-81 Placanje isteklom karticom', () => {
  let driver;
  before(async () => { driver = await h.pokreni(); await h.prijavi(driver); });
  after(async () => { if (driver) await driver.quit(); });
  it('Prikazano "Kartica je istekla." i sjediste ostaje slobodno', async () => {
    const cilj = await h.odaberiSjediste(driver);
    await h.popuniKarticu(driver, { ime: 'Test Korisnik', broj: '1111111111111111', istek: '0120', cvc: '123' });
    await h.klik(driver, '#mc-pay-submit');
    const greska = await h.vidljiv(driver, '#err-card-expiry');
    assert.strictEqual(await greska.getText(), 'Kartica je istekla.');
    assert.strictEqual(await h.sjedisteZauzeto(driver, cilj), false);
  });
});