// Poslovna logika aplikacije Moonlight Cinema
// Autor: Almedin (zadatak T10/T11)
// Izvori: assets/js/reservation.js (validateCardForm, updateTotal), app/CinemaRepository.php i app/Installer.php (cijena po tipu sjedišta)

function samoCifre(s) {
  return (s || '').replace(/\D+/g, '');
}

// Vraca { ispravno, greske }. Datum "danas" je parametar da testovi ne zavise od vremena(sata).
function validirajKarticu(podaci, danas) {
  const ime = (podaci.ime || '').trim();
  const broj = samoCifre(podaci.broj);
  const istek = samoCifre(podaci.istek);
  const cvc = samoCifre(podaci.cvc);
  const greske = {};

  if (ime.length < 2) {
    greske.ime = 'Unesi ime i prezime (min 2 slova).';
  }
  if (broj.length !== 16) {
    greske.broj = 'Broj kartice mora imati 16 cifara.';
  }
  if (istek.length < 4) {
    greske.istek = 'Unesi datum isteka u formatu MM/YY.';
  } else {
    const mm = parseInt(istek.slice(0, 2), 10);
    const gg = parseInt(istek.slice(2, 4), 10);

    if (!(mm >= 1 && mm <= 12)) {
      greske.istek = 'Mjesec mora biti od 01 do 12.';
    } else {
      const tekucaGG = danas.getFullYear() % 100;
      const tekuciMM = danas.getMonth() + 1;
      if (gg < tekucaGG || (gg === tekucaGG && mm < tekuciMM)) {
        greske.istek = 'Kartica je istekla.';
      }
    }
  }

  if (!(cvc.length === 3 || cvc.length === 4)) {
    greske.cvc = 'CVC mora imati 3 ili 4 cifre.';
  }
  return { ispravno: Object.keys(greske).length === 0, greske };
}

function cijenaSjedista(tip, osnovna) {
  switch (tip) {
    case 'vip':
      return osnovna + 2;
    case 'love':
      return osnovna + 3;
    case 'wheelchair':
      return Math.max(4, osnovna - 1);
    default:
      return osnovna;
  }
}

function ukupno(sjedista) {
  let zbir = 0;
  for (const s of sjedista) {
    zbir += Number(s.price) || 0;
  }
  return zbir;
}
module.exports = { samoCifre, validirajKarticu, cijenaSjedista, ukupno };