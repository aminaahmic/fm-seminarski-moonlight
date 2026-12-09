const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

const BASE_URL = (process.env.BASE_URL || 'https://moonlight-cinema.freedev.app').replace(/\/$/, '');
const KORISNIK = {
  email: process.env.TEST_EMAIL || 'almedin.kurtic00@gmail.com',
  lozinka: process.env.TEST_LOZINKA || 'Almedin1234!',
};
const CEKANJE = 20000;

async function pokreni() {
  const opcije = new chrome.Options().addArguments('--window-size=1366,900');
  if (process.env.HEADLESS === '1') opcije.addArguments('--headless=new', '--no-sandbox');
  if (process.env.CHROME_BIN) opcije.setChromeBinaryPath(process.env.CHROME_BIN);
  return new Builder().forBrowser('chrome').setChromeOptions(opcije).build();
}

const otvori = (driver, putanja = '/') => driver.get(BASE_URL + putanja);

async function vidljiv(driver, css) {
  const el = await driver.wait(until.elementLocated(By.css(css)), CEKANJE, `Nema elementa ${css}`);
  await driver.wait(until.elementIsVisible(el), CEKANJE, `Element nije vidljiv: ${css}`);
  return el;
}

async function klik(driver, css) {
  const el = await vidljiv(driver, css);
  await driver.executeScript('arguments[0].scrollIntoView({block: "center"})', el);
  await driver.wait(until.elementIsEnabled(el), CEKANJE);
  await driver.executeScript('arguments[0].click()', el);
}

async function upisi(driver, css, tekst) {
  const el = await vidljiv(driver, css);
  await el.clear();
  await el.sendKeys(tekst);
}

async function prijavi(driver, { email, lozinka } = KORISNIK) {
  await otvori(driver, '/prijava');
  await upisi(driver, '#mc-loginEmail', email);
  await upisi(driver, '#mc-loginPassword', lozinka);
  await klik(driver, '#mc-loginForm button[type="submit"]');
  await driver.wait(async () => !(await driver.getCurrentUrl()).includes('/prijava'), CEKANJE, 'Prijava nije uspjela');
}

// Trazi prvi film koji ima termin sa slobodnim običnim sjedištem i odabere to sjedište.
async function odaberiSjediste(driver) {
  await otvori(driver, '/rezervacija');
  const cilj = await driver.executeAsyncScript(function () {
    const gotovo = arguments[arguments.length - 1];
    const api = async (podaci) => (await fetch(window.mcAjax.ajaxurl, {
      method: 'POST', body: new URLSearchParams(podaci),
    })).json();
    (async () => {
      const filmovi = await api({ action: 'mc_get_movies' });
      for (const f of filmovi.data || []) {
        const datumi = await api({ action: 'mc_get_available_dates_for_movie', movie_id: f.id });
        if (!datumi.success) continue;
        const termini = await api({ action: 'mc_get_screenings', movie_id: f.id, date: datumi.data[0] });
        if (!termini.success) continue;
        for (let i = 0; i < termini.data.length; i++) {
          const sjedista = await api({ action: 'mc_get_seats', screening_id: termini.data[i].id });
          const slobodno = sjedista.data.find((s) => s.status === 'available' && s.seat_type !== 'wheelchair');
          if (slobodno) return { film: f.id, termin: i, kljuc: slobodno.row_label + '-' + slobodno.seat_number };
        }
      }
      return null;
    })().then(gotovo, () => gotovo(null));
  });
  if (!cilj) throw new Error('Nema buducih projekcija sa slobodnim sjedistem (vidi T02).');
  await otvoriTermin(driver, cilj);
  await klik(driver, `.mc-seat[data-key="${cilj.kljuc}"]`);
  await klik(driver, '#mc-confirm');
  await klik(driver, '#mc-to-payment');
  return cilj;
}

async function otvoriTermin(driver, cilj) {
  await otvori(driver, `/rezervacija?mid=${cilj.film}`);
  await driver.wait(async () => (await driver.findElements(By.css('.mc-time-card'))).length > cilj.termin, CEKANJE);
  const kartice = await driver.findElements(By.css('.mc-time-card'));
  await driver.executeScript('arguments[0].click()', kartice[cilj.termin]);
}

async function popuniKarticu(driver, { ime, broj, istek, cvc }) {
  await upisi(driver, '#card-name', ime);
  await upisi(driver, '#card-number', broj);
  await upisi(driver, '#card-expiry', istek);
  await upisi(driver, '#card-cvc', cvc);
}

async function sjedisteZauzeto(driver, cilj) {
  await otvoriTermin(driver, cilj);
  const sjediste = await vidljiv(driver, `.mc-seat[data-key="${cilj.kljuc}"]`);
  return !(await sjediste.isEnabled());
}

module.exports = { By, until, CEKANJE, pokreni, otvori, prijavi, vidljiv, klik, odaberiSjediste, popuniKarticu, sjedisteZauzeto };