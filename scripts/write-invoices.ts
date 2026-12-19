import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { renderAllInvoices } from "../src/lib/invoicePdf.ts";

const regular = new Uint8Array(readFileSync("public/fonts/Roboto-Regular.ttf"));
const bold = new Uint8Array(readFileSync("public/fonts/Roboto-Bold.ttf"));
const files = await renderAllInvoices({ regular, bold });

mkdirSync("public/invoices", { recursive: true });
for (const file of files) {
  const path = `public/invoices/${file.name}`;
  writeFileSync(path, file.bytes);
  console.log(`${file.name}  ${file.lines} поз.  ${file.total} руб.  ${file.bytes.length} байт`);
}
