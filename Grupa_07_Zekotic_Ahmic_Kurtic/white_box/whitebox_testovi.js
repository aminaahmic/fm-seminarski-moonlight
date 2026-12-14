// Jedinični testovi za logika.js (Jest)
// Autor: Almedin (zadatak T11)
// Cilj: 100% statement coverage i 100% branch coverage

const { samoCifre, validirajKarticu, cijenaSjedista, ukupno } = require('./logika');
const DANAS = new Date(2026, 11, 8); // 8.12.2026
const ISPRAVNA = { ime: 'Test Korisnik', broj: '1111 1111 1111 1111', istek: '12/28', cvc: '123' };
const provjeri = (izmjene) => validirajKarticu({ ...ISPRAVNA, ...izmjene }, DANAS);

describe('samoCifre', () => {
  test('WB-01 uklanja sve sto nije cifra', () => expect(samoCifre('12a 3/4')).toBe('1234'));
  test('WB-02 undefined daje prazan string', () => expect(samoCifre(undefined)).toBe(''));
});

describe('validirajKarticu', () => {
  test('WB-03 sva polja ispravna', () => {
    expect(provjeri({})).toEqual({ ispravno: true, greske: {} });
  });

  test('WB-04 sva polja prazna', () => {
    expect(validirajKarticu({}, DANAS)).toEqual({
      ispravno: false,
      greske: {
        ime: 'Unesi ime i prezime (min 2 slova).',
        broj: 'Broj kartice mora imati 16 cifara.',
        istek: 'Unesi datum isteka u formatu MM/YY.',
        cvc: 'CVC mora imati 3 ili 4 cifre.',
      },
    });
  });

  test.each(['00/27', '13/27'])('WB-05 mjesec van opsega: %s', (istek) => {
    expect(provjeri({ istek }).greske.istek).toBe('Mjesec mora biti od 01 do 12.');
  });

  test('WB-06 prosla godina', () => {
    expect(provjeri({ istek: '12/25' }).greske.istek).toBe('Kartica je istekla.');
  });

  test('WB-07 tekuca godina, prosli mjesec', () => {
    expect(provjeri({ istek: '11/26' }).greske.istek).toBe('Kartica je istekla.');
  });

  test('WB-08 tekuca godina, tekuci mjesec', () => {
    expect(provjeri({ istek: '12/26' }).ispravno).toBe(true);
  });

  test('WB-09 CVC od 4 cifre', () => expect(provjeri({ cvc: '1234' }).ispravno).toBe(true));

  test('WB-10 CVC od 5 cifara', () => {
    expect(provjeri({ cvc: '12345' }).greske.cvc).toBe('CVC mora imati 3 ili 4 cifre.');
  });
});

describe('cijenaSjedista', () => {
  test.each([
    ['WB-11', 'vip', 6, 8],
    ['WB-12', 'love', 6, 9],
    ['WB-13', 'wheelchair', 6, 5],
    ['WB-14', 'wheelchair', 4, 4],
    ['WB-15', 'standard', 6, 6],
  ])('%s %s, osnovna %d -> %d', (_id, tip, osnovna, ocekivano) => {
    expect(cijenaSjedista(tip, osnovna)).toBe(ocekivano);
  });
});

describe('ukupno', () => {
  test('WB-16 prazna lista', () => expect(ukupno([])).toBe(0));
  test('WB-17 zbraja cijene, neispravnu racuna kao 0', () => {
    expect(ukupno([{ price: 6 }, { price: '9.00' }, { price: 'x' }])).toBe(15);
  });
});