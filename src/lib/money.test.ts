import assert from "node:assert/strict";
import test from "node:test";
import {
  FULL_TOTAL,
  PARTIAL_TOTAL,
  billableLines,
  buyer,
  catalog,
  resolveLines,
  supplier,
} from "../data/request.ts";
import { isValidInn10, isValidOgrn, sumVat, vatFromGross } from "./money.ts";

test("девять подобранных позиций дают 131 786 ₽, десятая в итог не входит", () => {
  const lines = resolveLines("matching");
  assert.equal(lines.length, 10);
  const priced = billableLines(lines);
  assert.equal(priced.length, 9);
  assert.equal(
    priced.reduce((sum, line) => sum + (line.amount ?? 0), 0),
    PARTIAL_TOTAL,
  );
  assert.equal(lines[9].state, "waiting");
  assert.equal(lines[9].amount, null);
  assert.equal(lines[9].offer, null);
});

test("полное предложение добавляет щит учёта и становится 138 626 ₽", () => {
  const lines = billableLines(resolveLines("full"));
  assert.equal(lines.length, 10);
  assert.equal(
    lines.reduce((sum, line) => sum + (line.amount ?? 0), 0),
    FULL_TOTAL,
  );
  assert.equal(catalog[9].qty * catalog[9].offer.price, FULL_TOTAL - PARTIAL_TOTAL);
});

test("снятая десятая позиция не возвращается в сумму", () => {
  const lines = resolveLines("without10");
  assert.equal(lines[9].state, "declined");
  assert.equal(lines[9].amount, null);
  assert.equal(
    billableLines(lines).reduce((sum, line) => sum + (line.amount ?? 0), 0),
    PARTIAL_TOTAL,
  );
});

test("каждая оценённая строка — целое число рублей, равное количеству на цену", () => {
  for (const line of catalog) {
    assert.equal(line.qty * line.offer.price, Math.round(line.qty * line.offer.price));
  }
});

test("НДС включён в цену и меньше итога", () => {
  const amounts = billableLines(resolveLines("matching")).map((line) => line.amount ?? 0);
  const vat = sumVat(amounts);
  assert.ok(vat > 20_000 && vat < 30_000);
  assert.equal(vatFromGross(122), 22);
  assert.ok(Math.abs(sumVat(amounts) * 100 - Math.round(sumVat(amounts) * 100)) < 1e-6);
});

test("учебные ИНН и ОГРН проходят контрольное число", () => {
  assert.equal(isValidInn10(supplier.inn), true);
  assert.equal(isValidInn10(buyer.inn), true);
  assert.equal(isValidOgrn(supplier.ogrn), true);
  assert.equal(isValidOgrn(buyer.ogrn), true);
});
