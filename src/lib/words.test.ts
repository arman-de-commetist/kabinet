import assert from "node:assert/strict";
import test from "node:test";
import { moneyInWords } from "./words.ts";

test("сумма счёта пишется прописью", () => {
  assert.equal(
    moneyInWords(131786),
    "Сто тридцать одна тысяча семьсот восемьдесят шесть рублей 00 копеек",
  );
  assert.equal(
    moneyInWords(138626),
    "Сто тридцать восемь тысяч шестьсот двадцать шесть рублей 00 копеек",
  );
});

test("склонение рублей", () => {
  assert.equal(moneyInWords(1), "Один рубль 00 копеек");
  assert.equal(moneyInWords(2), "Два рубля 00 копеек");
  assert.equal(moneyInWords(5), "Пять рублей 00 копеек");
  assert.equal(moneyInWords(11), "Одиннадцать рублей 00 копеек");
  assert.equal(moneyInWords(21), "Двадцать один рубль 00 копеек");
  assert.equal(moneyInWords(1000), "Одна тысяча рублей 00 копеек");
  assert.equal(moneyInWords(22000), "Двадцать две тысячи рублей 00 копеек");
});
