const assert = require('assert');
const h = require('../helpers');

// TC-53: administrator otvara /admin (pozitivan test)
const ADMIN = {
  email: process.env.ADMIN_EMAIL || 'admin@moonlightcinema.ba',
  lozinka: process.env.ADMIN_LOZINKA || 'Admin123!',
};

describe('TC-53 Administrator otvara admin panel', () => {
  let driver;
  before(async () => { driver = await h.pokreni(); await h.prijavi(driver, ADMIN); });
  after(async () => { if (driver) await driver.quit(); });

  it('Prikazuje se Admin panel', async () => {
    await h.otvori(driver, '/admin');
    const naslov = await h.vidljiv(driver, '.mc-hci-admin h2');
    assert.ok((await naslov.getText()).includes('Admin panel'), 'Naslov "Admin panel" nije prikazan');
    const zabrana = await driver.findElements(h.By.xpath("//h1[contains(., 'Nemate pristup')]"));
    assert.strictEqual(zabrana.length, 0, 'Administratoru je prikazano "Nemate pristup"');
  });
});
