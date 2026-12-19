/** НДС включён в цену. По строке: копейки = округление half-up от gross × 22 / 122. */
export function vatFromGross(grossRub: number): number {
  const grossKop = Math.round(grossRub * 100);
  const vatKop = Math.round((grossKop * 22) / 122);
  return vatKop / 100;
}

export function sumVat(amounts: number[]): number {
  const kop = amounts.reduce((total, amount) => total + Math.round(vatFromGross(amount) * 100), 0);
  return kop / 100;
}

export function formatRub(value: number, withKopecks = false): string {
  const formatted = new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: withKopecks ? 2 : 0,
    maximumFractionDigits: withKopecks ? 2 : 0,
  }).format(value);
  return `${formatted}\u00a0₽`;
}

export function formatRubPlain(value: number): string {
  const [rub, frac] = value.toFixed(2).split(".");
  const grouped = rub.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${grouped},${frac}`;
}

export function isValidInn10(inn: string): boolean {
  if (!/^\d{10}$/.test(inn)) return false;
  const coefficients = [2, 4, 10, 3, 5, 9, 4, 6, 8];
  const sum = coefficients.reduce((total, coefficient, index) => total + Number(inn[index]) * coefficient, 0);
  return (sum % 11) % 10 === Number(inn[9]);
}

export function isValidOgrn(ogrn: string): boolean {
  if (!/^\d{13}$/.test(ogrn)) return false;
  const check = Number(BigInt(ogrn.slice(0, 12)) % 11n % 10n);
  return check === Number(ogrn[12]);
}
