const ONES_M = ["", "один", "два", "три", "четыре", "пять", "шесть", "семь", "восемь", "девять"];
const ONES_F = ["", "одна", "две", "три", "четыре", "пять", "шесть", "семь", "восемь", "девять"];
const TEENS = [
  "десять",
  "одиннадцать",
  "двенадцать",
  "тринадцать",
  "четырнадцать",
  "пятнадцать",
  "шестнадцать",
  "семнадцать",
  "восемнадцать",
  "девятнадцать",
];
const TENS = ["", "", "двадцать", "тридцать", "сорок", "пятьдесят", "шестьдесят", "семьдесят", "восемьдесят", "девяносто"];
const HUNDREDS = ["", "сто", "двести", "триста", "четыреста", "пятьсот", "шестьсот", "семьсот", "восемьсот", "девятьсот"];

function plural(value: number, one: string, few: string, many: string): string {
  const mod100 = value % 100;
  const mod10 = value % 10;
  if (mod100 >= 11 && mod100 <= 14) return many;
  if (mod10 === 1) return one;
  if (mod10 >= 2 && mod10 <= 4) return few;
  return many;
}

function triad(value: number, feminine: boolean): string {
  const words: string[] = [];
  const hundreds = Math.floor(value / 100);
  const rest = value % 100;
  if (hundreds) words.push(HUNDREDS[hundreds]);
  if (rest >= 10 && rest < 20) {
    words.push(TEENS[rest - 10]);
  } else {
    const tens = Math.floor(rest / 10);
    const ones = rest % 10;
    if (tens) words.push(TENS[tens]);
    if (ones) words.push((feminine ? ONES_F : ONES_M)[ones]);
  }
  return words.join(" ");
}

/** Сумма в рублях целым числом, без копеек: «Сто … рублей 00 копеек». */
export function moneyInWords(rubles: number): string {
  const amount = Math.round(rubles);
  if (amount === 0) return "Ноль рублей 00 копеек";

  const millions = Math.floor(amount / 1_000_000);
  const thousands = Math.floor((amount % 1_000_000) / 1000);
  const rest = amount % 1000;
  const parts: string[] = [];

  if (millions) {
    parts.push(triad(millions, false), plural(millions, "миллион", "миллиона", "миллионов"));
  }
  if (thousands) {
    parts.push(triad(thousands, true), plural(thousands, "тысяча", "тысячи", "тысяч"));
  }
  if (rest) parts.push(triad(rest, false));

  const phrase = parts.filter(Boolean).join(" ");
  const capitalized = phrase.charAt(0).toUpperCase() + phrase.slice(1);
  return `${capitalized} ${plural(amount, "рубль", "рубля", "рублей")} 00 копеек`;
}
