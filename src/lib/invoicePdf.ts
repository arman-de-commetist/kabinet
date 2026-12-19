import { PDFDocument, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import {
  billableLines,
  buyer,
  delivery,
  requestMeta,
  resolveLines,
  scenarios,
  supplier,
  type InvoiceKind,
  type ResolvedLine,
  type ScenarioId,
} from "../data/request";
import { formatRubPlain, sumVat } from "./money";
import { moneyInWords } from "./words";

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 36;
const CONTENT_W = PAGE_W - MARGIN * 2;

const ink = rgb(0.11, 0.1, 0.08);
const muted = rgb(0.38, 0.35, 0.3);
const rule = rgb(0.72, 0.68, 0.6);
const green = rgb(0.1, 0.33, 0.24);
const paper = rgb(0.97, 0.95, 0.91);
const alert = rgb(0.55, 0.16, 0.12);
const alertBg = rgb(0.98, 0.93, 0.9);

export type FontBytes = { regular: Uint8Array; bold: Uint8Array };

export type InvoiceFile = {
  name: string;
  bytes: Uint8Array;
  total: number;
  lines: number;
};

type Column = { title: string; width: number; align: "left" | "right" | "center" };

const columns: Column[] = [
  { title: "№", width: 24, align: "center" },
  { title: "Товар", width: 267, align: "left" },
  { title: "Кол-во", width: 46, align: "right" },
  { title: "Ед.", width: 28, align: "left" },
  { title: "Цена", width: 72, align: "right" },
  { title: "Сумма", width: 86, align: "right" },
];

type Draw = {
  doc: PDFDocument;
  page: PDFPage;
  pages: PDFPage[];
  regular: PDFFont;
  bold: PDFFont;
  y: number;
};

function wrap(text: string, font: PDFFont, size: number, width: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";
  const pushLong = (word: string) => {
    let buf = "";
    for (const char of word) {
      const next = buf + char;
      if (font.widthOfTextAtSize(next, size) <= width) buf = next;
      else {
        if (buf) lines.push(buf);
        buf = char;
      }
    }
    current = buf;
  };
  for (const word of words) {
    const trial = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(trial, size) <= width) {
      current = trial;
      continue;
    }
    if (current) lines.push(current);
    if (font.widthOfTextAtSize(word, size) > width) pushLong(word);
    else current = word;
  }
  if (current) lines.push(current);
  return lines.length ? lines : [""];
}

function addPage(draw: Draw): void {
  draw.page = draw.doc.addPage([PAGE_W, PAGE_H]);
  draw.pages.push(draw.page);
  draw.y = PAGE_H - MARGIN;
}

function footerLater(draw: Draw): void {
  const total = draw.pages.length;
  draw.pages.forEach((page, index) => {
    page.drawText(
      `Заявка ${requestMeta.number}  ·  лист ${index + 1} из ${total}  ·  учебный документ, не для оплаты`,
      { x: MARGIN, y: 22, size: 8, font: draw.regular, color: muted },
    );
  });
}

function need(draw: Draw, height: number, repeatHeader: () => void): void {
  if (draw.y - height >= 46) return;
  addPage(draw);
  repeatHeader();
}

function textWidth(value: string, font: PDFFont, size: number): number {
  return font.widthOfTextAtSize(value, size);
}

function drawBanner(draw: Draw): void {
  const height = 22;
  draw.page.drawRectangle({
    x: MARGIN,
    y: draw.y - height,
    width: CONTENT_W,
    height,
    color: alertBg,
    borderColor: alert,
    borderWidth: 0.6,
  });
  const label = "УЧЕБНЫЙ ДОКУМЕНТ. НЕ ДЛЯ ОПЛАТЫ.";
  draw.page.drawText(label, {
    x: MARGIN + 10,
    y: draw.y - 15,
    size: 9,
    font: draw.bold,
    color: alert,
  });
  draw.y -= height + 12;
}

function drawBank(draw: Draw): void {
  const height = 112;
  const top = draw.y;
  const bottom = top - height;
  const split = MARGIN + 318;
  draw.page.drawRectangle({
    x: MARGIN,
    y: bottom,
    width: CONTENT_W,
    height,
    borderColor: ink,
    borderWidth: 0.8,
  });
  draw.page.drawLine({
    start: { x: split, y: top },
    end: { x: split, y: bottom },
    thickness: 0.6,
    color: ink,
  });

  const put = (value: string, x: number, baseline: number, font: PDFFont, size: number, color = ink) => {
    draw.page.drawText(value, { x, y: baseline, size, font, color });
  };

  put(`ИНН ${supplier.inn}`, MARGIN + 8, top - 18, draw.regular, 8.5);
  put(`КПП ${supplier.kpp}`, MARGIN + 148, top - 18, draw.regular, 8.5);
  put("Получатель", MARGIN + 8, top - 36, draw.regular, 8, muted);
  put(supplier.name, MARGIN + 8, top - 52, draw.bold, 11);
  put("Банк получателя", MARGIN + 8, top - 72, draw.regular, 8, muted);
  put(supplier.bank, MARGIN + 8, top - 88, draw.regular, 9);

  put("Расчётный счёт", split + 8, top - 18, draw.regular, 8, muted);
  put(supplier.account, split + 8, top - 34, draw.bold, 9.5);
  put("БИК", split + 8, top - 54, draw.regular, 8, muted);
  put(supplier.bik, split + 8, top - 68, draw.bold, 9.5);
  put("Корр. счёт", split + 8, top - 86, draw.regular, 8, muted);
  put(supplier.corr, split + 8, top - 100, draw.regular, 9);

  draw.y = bottom - 16;
}

function drawParagraph(draw: Draw, value: string, size: number, font: PDFFont, color = ink, gap = 4): void {
  const lines = wrap(value, font, size, CONTENT_W);
  const leading = size + 3;
  for (const line of lines) {
    draw.page.drawText(line, { x: MARGIN, y: draw.y - size, size, font, color });
    draw.y -= leading;
  }
  draw.y -= gap;
}

function tableHeader(draw: Draw): number {
  const height = 18;
  let x = MARGIN;
  draw.page.drawRectangle({
    x: MARGIN,
    y: draw.y - height,
    width: CONTENT_W,
    height,
    color: paper,
    borderColor: ink,
    borderWidth: 0.6,
  });
  for (const column of columns) {
    const labelWidth = textWidth(column.title, draw.bold, 8);
    const tx =
      column.align === "right"
        ? x + column.width - 5 - labelWidth
        : column.align === "center"
          ? x + (column.width - labelWidth) / 2
          : x + 5;
    draw.page.drawText(column.title, { x: tx, y: draw.y - 13, size: 8, font: draw.bold, color: ink });
    x += column.width;
  }
  draw.y -= height;
  return height;
}

function rowLines(line: ResolvedLine, font: PDFFont): string[] {
  const offer = line.offer;
  if (!offer || line.amount === null) return [];
  const nameWidth = columns[1].width - 10;
  const request = wrap(`Запрос: ${line.clientName}`, font, 8, nameWidth);
  const proposal = wrap(`Предложение: ${offer.name}`, font, 8, nameWidth);
  const sku = wrap(`арт. ${offer.sku}`, font, 7.5, nameWidth);
  const ship = wrap(offer.ship ? `Отгрузка: ${offer.ship}` : "Отгрузка: срок будет назначен отдельно", font, 7.5, nameWidth);
  return [...request, ...proposal, ...sku, ...ship];
}

function drawRow(draw: Draw, line: ResolvedLine, index: number): void {
  const offer = line.offer;
  if (!offer || line.amount === null) return;
  const lines = rowLines(line, draw.regular);
  const leading = 10;
  const height = Math.max(28, 8 + lines.length * leading);
  let x = MARGIN;
  draw.page.drawRectangle({
    x: MARGIN,
    y: draw.y - height,
    width: CONTENT_W,
    height,
    borderColor: rule,
    borderWidth: 0.4,
  });

  const cells = [
    String(index),
    "",
    String(line.qty),
    line.unit,
    formatRubPlain(offer.price),
    formatRubPlain(line.amount),
  ];

  columns.forEach((column, columnIndex) => {
    if (columnIndex === 1) {
        lines.forEach((value, lineIndex) => {
        const quiet = value.startsWith("арт.") || value.startsWith("Отгрузка");
        draw.page.drawText(value, {
          x: x + 5,
          y: draw.y - 12 - lineIndex * leading,
          size: quiet ? 7.5 : 8,
          font: value.startsWith("Предложение") ? draw.bold : draw.regular,
          color: quiet ? muted : ink,
        });
      });
    } else {
      const size = 8;
      const value = cells[columnIndex];
      const width = textWidth(value, draw.regular, size);
      const tx =
        column.align === "right"
          ? x + column.width - 5 - width
          : column.align === "center"
            ? x + (column.width - width) / 2
            : x + 5;
      draw.page.drawText(value, {
        x: tx,
        y: draw.y - 14,
        size,
        font: columnIndex === 5 ? draw.bold : draw.regular,
        color: ink,
      });
    }
    x += column.width;
  });

  draw.y -= height;
}

function kindTitle(kind: InvoiceKind): string {
  if (kind === "preliminary") return "Предварительный счёт, не является требованием оплаты.";
  if (kind === "paid") return "Копия счёта. В прототипе статус «оплачен», платёж не проводился.";
  return "Счёт выставлен к оплате. Реквизиты в прототипе учебные.";
}

function exclusionNote(scenarioId: ScenarioId): string | null {
  if (scenarioId === "matching") {
    return "Позиция 10 «Щит учёта вводной навесной IP54» в документ не включена: предложение ещё подбирается. Итог может измениться.";
  }
  if (scenarioId === "approval") {
    return "На этапе подбора промежуточный итог был 131 786,00 руб. за 9 позиций. Позиция 10 добавила 6 840,00 руб.";
  }
  if (scenarioId === "payment-partial" || scenarioId === "shipping-partial") {
    return "Позиция 10 «Щит учёта вводной навесной IP54» снята покупателем и в этот счёт не входит. Итог совпадает с промежуточной оценкой 131 786,00 руб.";
  }
  return null;
}

export function invoiceScenarioIds(): ScenarioId[] {
  return (Object.keys(scenarios) as ScenarioId[]).filter((id) => scenarios[id].invoice);
}

export async function renderInvoice(scenarioId: ScenarioId, fonts: FontBytes): Promise<InvoiceFile> {
  const scenario = scenarios[scenarioId];
  if (!scenario.invoice) throw new Error(`Для состояния ${scenarioId} счёт не формируется`);

  const lines = billableLines(resolveLines(scenario.scope));
  const total = lines.reduce((sum, line) => sum + (line.amount ?? 0), 0);
  const vat = sumVat(lines.map((line) => line.amount ?? 0));

  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const regular = await doc.embedFont(fonts.regular, { subset: true });
  const bold = await doc.embedFont(fonts.bold, { subset: true });
  doc.setTitle(`Счёт ${requestMeta.invoiceNumber} по заявке ${requestMeta.number}`);
  doc.setAuthor("Учебный прототип кабинета покупателя");
  doc.setSubject("Учебный документ, не для оплаты");
  doc.setCreationDate(new Date("2026-12-20T06:00:00Z"));
  doc.setModificationDate(new Date("2026-12-20T06:00:00Z"));

  const draw: Draw = { doc, page: null as unknown as PDFPage, pages: [], regular, bold, y: 0 };
  addPage(draw);
  drawBanner(draw);
  drawBank(draw);

  draw.page.drawText(`Счёт на оплату № ${requestMeta.invoiceNumber} от ${requestMeta.invoiceDate}`, {
    x: MARGIN,
    y: draw.y - 16,
    size: 15,
    font: bold,
    color: ink,
  });
  draw.y -= 22;
  draw.page.drawText(kindTitle(scenario.invoice.kind), {
    x: MARGIN,
    y: draw.y - 10,
    size: 9,
    font: regular,
    color: green,
  });
  draw.y -= 20;

  drawParagraph(
    draw,
    `Поставщик: ${supplier.name}, ИНН ${supplier.inn}, КПП ${supplier.kpp}, ОГРН ${supplier.ogrn}, ${supplier.address}`,
    8.5,
    regular,
  );
  drawParagraph(
    draw,
    `Покупатель: ${buyer.name}, ИНН ${buyer.inn}, КПП ${buyer.kpp}, ОГРН ${buyer.ogrn}, ${buyer.address}`,
    8.5,
    regular,
  );
  drawParagraph(
    draw,
    `Плательщик: ${buyer.name}, ИНН ${buyer.inn}, КПП ${buyer.kpp}. В этой заявке плательщик совпадает с покупателем.`,
    8.5,
    regular,
  );
  drawParagraph(
    draw,
    `Грузополучатель: ${delivery.place}, ${delivery.address}. Заявка ${requestMeta.number}.`,
    8.5,
    regular,
    muted,
    8,
  );

  const paintHeader = () => {
    if (draw.pages.length > 1 && draw.y > PAGE_H - MARGIN - 10) {
      draw.page.drawText(`Счёт № ${requestMeta.invoiceNumber}, продолжение`, {
        x: MARGIN,
        y: draw.y - 10,
        size: 9,
        font: bold,
        color: muted,
      });
      draw.y -= 16;
    }
    tableHeader(draw);
  };

  paintHeader();
  lines.forEach((line, index) => {
    const preview = rowLines(line, regular);
    const height = Math.max(28, 8 + preview.length * 10);
    need(draw, height, paintHeader);
    drawRow(draw, line, index + 1);
  });

  const note = exclusionNote(scenarioId);
  const totalsHeight = note ? 168 : 132;
  need(draw, totalsHeight, () => undefined);

  draw.y -= 12;
  const amountX = PAGE_W - MARGIN;
  const row = (label: string, value: string, strong = false) => {
    const font = strong ? bold : regular;
    const size = strong ? 11 : 9;
    const valueWidth = textWidth(value, font, size);
    draw.page.drawText(label, {
      x: amountX - 220,
      y: draw.y - size,
      size,
      font: regular,
      color: muted,
    });
    draw.page.drawText(value, {
      x: amountX - valueWidth,
      y: draw.y - size,
      size,
      font,
      color: ink,
    });
    draw.y -= strong ? 18 : 14;
  };

  row("Итого:", `${formatRubPlain(total)} руб.`);
  row("В том числе НДС 22%:", `${formatRubPlain(vat)} руб.`);
  row("Всего к оплате:", `${formatRubPlain(total)} руб.`, true);
  draw.y -= 4;
  drawParagraph(draw, `Всего к оплате: ${moneyInWords(total)}.`, 9, bold, ink, 6);
  drawParagraph(
    draw,
    "Цены указаны с НДС 22%. НДС посчитан по каждой строке и округлён до копейки.",
    8,
    regular,
    muted,
    3,
  );
  if (note) drawParagraph(draw, note, 8.5, regular, ink, 3);
  drawParagraph(
    draw,
    "Документ подготовлен для учебного прототипа кабинета покупателя. Реквизиты, банк и подписи вымышленные. Счёт нельзя использовать как основание для оплаты.",
    8.5,
    regular,
    alert,
    10,
  );

  const signY = draw.y - 16;
  draw.page.drawText("Руководитель", { x: MARGIN, y: signY, size: 9, font: regular, color: ink });
  draw.page.drawLine({
    start: { x: MARGIN + 78, y: signY },
    end: { x: MARGIN + 210, y: signY },
    thickness: 0.6,
    color: ink,
  });
  draw.page.drawText("учебная подпись", {
    x: MARGIN + 218,
    y: signY,
    size: 8,
    font: regular,
    color: muted,
  });
  draw.page.drawText("Бухгалтер", { x: MARGIN, y: signY - 22, size: 9, font: regular, color: ink });
  draw.page.drawLine({
    start: { x: MARGIN + 78, y: signY - 22 },
    end: { x: MARGIN + 210, y: signY - 22 },
    thickness: 0.6,
    color: ink,
  });
  draw.page.drawText("учебная подпись", {
    x: MARGIN + 218,
    y: signY - 22,
    size: 8,
    font: regular,
    color: muted,
  });

  footerLater(draw);
  const bytes = await doc.save();
  return { name: scenario.invoice.file, bytes, total, lines: lines.length };
}

export async function renderAllInvoices(fonts: FontBytes): Promise<InvoiceFile[]> {
  const files: InvoiceFile[] = [];
  for (const id of invoiceScenarioIds()) files.push(await renderInvoice(id, fonts));
  return files;
}
