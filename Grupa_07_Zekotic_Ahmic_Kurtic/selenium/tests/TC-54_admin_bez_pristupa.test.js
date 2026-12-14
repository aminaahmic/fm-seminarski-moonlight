const assert = require('assert');
const h = require('../helpers');

// TC-54: obican korisnik otvara /admin (negativan test)
const KORISNIK = {
  email: process.env.TC54_EMAIL || 'user@moonlightcinema.ba',
  lozinka: process.env.TC54_LOZINKA || 'User1234!',
};

describe('TC-54 Običan korisnik nema pristup admin panelu', () => {
  let driver;
  before(async () => { driver = await h.pokreni(); await h.prijavi(driver, KORISNIK); });
  after(async () => { if (driver) await driver.quit(); });

  it('Prikazuje se "Nemate pristup"', async () => {
    await h.otvori(driver, '/admin');
    const naslov = await driver.wait(h.until.elementLocated(h.By.xpath("//h1[contains(., 'Nemate pristup')]")), h.CEKANJE, 'Nije prikazano "Nemate pristup"');
    assert.ok(await naslov.isDisplayed());
    const adminPanel = await driver.findElements(h.By.css('.mc-hci-admin'));
    assert.strictEqual(adminPanel.length, 0, 'Običan korisnik vidi admin panel');
  });
});
