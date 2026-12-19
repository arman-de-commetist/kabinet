import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { PARTIAL_TOTAL, FULL_TOTAL } from "../data/request.ts";
import { renderInvoice } from "./invoicePdf.ts";

const fonts = {
  regular: new Uint8Array(readFileSync("public/fonts/Roboto-Regular.ttf")),
  bold: new Uint8Array(readFileSync("public/fonts/Roboto-Bold.ttf")),
};

test("предварительный счёт — PDF на 131 786 ₽ и 9 позиций", async () => {
  const file = await renderInvoice("matching", fonts);
  assert.equal(file.total, PARTIAL_TOTAL);
  assert.equal(file.lines, 9);
  assert.equal(file.name, "ZK-2618-predvaritelny.pdf");
  assert.equal(Buffer.from(file.bytes.subarray(0, 5)).toString("utf8"), "%PDF-");
  assert.ok(file.bytes.length > 5_000);
});

test("счёт к оплате включает десятую позицию", async () => {
  const file = await renderInvoice("payment", fonts);
  assert.equal(file.total, FULL_TOTAL);
  assert.equal(file.lines, 10);
  assert.equal(Buffer.from(file.bytes.subarray(0, 5)).toString("utf8"), "%PDF-");
});
