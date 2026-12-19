export const PARTIAL_TOTAL = 131_786;
export const EXTRA_LINE_TOTAL = 6_840;
export const FULL_TOTAL = PARTIAL_TOTAL + EXTRA_LINE_TOTAL;

export const supplier = {
  name: "ООО «Северснаб»",
  short: "Северснаб",
  inn: "7703452187",
  kpp: "770301001",
  ogrn: "1117746123450",
  address: "101000, г. Москва, ул. Учебная, д. 1, офис 12",
  bank: "Учебный банк «Демо-Расчёт»",
  bik: "044500000",
  account: "40702810000000002618",
  corr: "30101810000000000000",
} as const;

export const buyer = {
  name: "ООО «ПроектСтрой»",
  inn: "7701983640",
  kpp: "770101001",
  ogrn: "1237700456784",
  address: "105082, г. Москва, ул. Бакунинская, д. 17, этаж 4",
  email: "snab@proektstroy.example",
  phone: "+7 495 000-11-18",
} as const;

export const delivery = {
  place: "ЖК «Северный», корпус 3",
  address: "г. Москва, Учебный проезд, д. 4, корпус 3, строительная площадка",
  contact: "Прораб площадки, +7 495 000-14-82",
  window: "Разгрузка в будни, 9:00–17:00. Пропуск по паспорту.",
} as const;

export const manager = {
  name: "Анна Лебедева",
  role: "Менеджер заявки",
  phone: "+7 495 120-26-18",
  email: "anna.lebedeva@seversnab.example",
  hours: "Будни, 9:00–18:00 мск",
} as const;

export const requestMeta = {
  number: "ЗК-2618",
  invoiceNumber: "2618",
  received: "18 декабря 2026, 09:40",
  invoiceDate: "20 декабря 2026",
  asOf: "20 декабря 2026",
} as const;

export type CatalogLine = {
  id: number;
  clientName: string;
  qty: number;
  unit: string;
  unitNote?: string;
  offer: {
    name: string;
    sku: string;
    price: number;
    ship: string | null;
  };
};

/**
 * Цены — целые рубли, НДС 22% включён.
 * Сумма строк 1–9 специально собрана как 131 786 ₽.
 * Строка 10 в состоянии «подбор» ещё без предложения.
 */
export const catalog: CatalogLine[] = [
  {
    id: 1,
    clientName:
      "Кабель силовой медный, три жилы по 2,5 мм², негорючий, для внутренней прокладки",
    qty: 200,
    unit: "м",
    offer: {
      name: "Кабель ВВГнг(А)-LS 3×2,5 ок(N,PE)-0,66, ГОСТ 31996-2012",
      sku: "КВ-3225-LS",
      price: 86,
      ship: "Со склада · отгрузка 22–23 декабря",
    },
  },
  {
    id: 2,
    clientName: "Автоматический выключатель однополюсный 16 А, характеристика C",
    qty: 25,
    unit: "шт",
    offer: {
      name: "Выключатель автоматический ВА47-29 1P 16А (C) 4,5 кА",
      sku: "MVA20-1-016-C",
      price: 418,
      ship: "Со склада · отгрузка 22 декабря",
    },
  },
  {
    id: 3,
    clientName:
      "Светильник светодиодный офисный встраиваемый 595×595 для потолка «Армстронг», 36 Вт, нейтральный белый, рассеиватель опал",
    qty: 30,
    unit: "шт",
    offer: {
      name: "Панель светодиодная 595×595, 36 Вт, 4000 К, опал, IP40",
      sku: "842136240",
      price: 1890,
      ship: "Со склада · отгрузка 23–24 декабря",
    },
  },
  {
    id: 4,
    clientName: "Труба гофрированная ПВХ лёгкая, диаметр 20 мм, с протяжкой",
    qty: 100,
    unit: "м",
    offer: {
      name: "Труба гофрированная ПВХ 20 мм лёгкая с зондом, серая, бухта",
      sku: "GFR-20-100",
      price: 37,
      ship: null,
    },
  },
  {
    id: 5,
    clientName: "Розетка скрытой установки двойная с заземлением, белая",
    qty: 40,
    unit: "шт",
    offer: {
      name: "Розетка двойная с заземлением, 16 А, скрытая установка, белая",
      sku: "SDN3000621",
      price: 275,
      ship: "Под заказ · ориентир 12–14 января",
    },
  },
  {
    id: 6,
    clientName: "Лоток кабельный перфорированный металлический, ширина 100 мм",
    qty: 16,
    unit: "шт",
    unitNote: "хлыст 3 м",
    offer: {
      name: "Лоток перфорированный 100×50×3000 мм, сталь оцинкованная, 0,7 мм",
      sku: "LP-100-50-3",
      price: 740,
      ship: "Со склада · отгрузка 22–23 декабря",
    },
  },
  {
    id: 7,
    clientName: "Щит распределительный навесной металлический на 24 модуля",
    qty: 4,
    unit: "шт",
    offer: {
      name: "Корпус металлический ЩРн-24з IP31, 400×300×120 мм, с замком",
      sku: "SCHR-24-IP31",
      price: 3120,
      ship: "Со склада · отгрузка 24 декабря",
    },
  },
  {
    id: 8,
    clientName: "Устройство защитного отключения двухполюсное, 40 А, ток утечки 30 мА",
    qty: 10,
    unit: "шт",
    offer: {
      name: "УЗО 2P 40А 30 мА, тип AC",
      sku: "VD1-63-2-40-30",
      price: 560,
      ship: null,
    },
  },
  {
    id: 9,
    clientName: "Клеммы наборные на DIN-рейку, сечение проводника до 4 мм²",
    qty: 32,
    unit: "шт",
    offer: {
      name: "Клемма винтовая на DIN-рейку, 4 мм², серая",
      sku: "AVK-4-GR",
      price: 88,
      ship: "Со склада · отгрузка 22 декабря",
    },
  },
  {
    id: 10,
    clientName:
      "Щит учёта вводной навесной IP54, однофазный ввод, со смотровым окном для счётчика",
    qty: 1,
    unit: "шт",
    offer: {
      name: "Щит учёта ЩУ-1н IP54, 400×300×150 мм, навесной, смотровое окно",
      sku: "SCHU-1N-IP54",
      price: 6840,
      ship: "Под заказ · 10–12 рабочих дней после оплаты",
    },
  },
];

export type LineState = "queued" | "waiting" | "offered" | "declined";

export type ResolvedLine = {
  id: number;
  clientName: string;
  qty: number;
  unit: string;
  unitNote?: string;
  state: LineState;
  offer: CatalogLine["offer"] | null;
  amount: number | null;
};

export type ScopeMode = "queued" | "matching" | "full" | "without10";

export function resolveLines(scope: ScopeMode): ResolvedLine[] {
  return catalog.map((line) => {
    const offered: ResolvedLine = {
      id: line.id,
      clientName: line.clientName,
      qty: line.qty,
      unit: line.unit,
      unitNote: line.unitNote,
      state: "offered",
      offer: line.offer,
      amount: line.qty * line.offer.price,
    };
    const bare = (state: LineState): ResolvedLine => ({
      id: line.id,
      clientName: line.clientName,
      qty: line.qty,
      unit: line.unit,
      unitNote: line.unitNote,
      state,
      offer: null,
      amount: null,
    });

    if (scope === "queued") return bare("queued");
    if (scope === "matching" && line.id === 10) return bare("waiting");
    if (scope === "without10" && line.id === 10) {
      return { ...offered, state: "declined", amount: null };
    }
    return offered;
  });
}

export function billableLines(lines: ResolvedLine[]): ResolvedLine[] {
  return lines.filter((line) => line.amount !== null);
}

export type PaymentState = "none" | "preview" | "due" | "paid";
export type BuyerAction = "none" | "confirm" | "pay";
export type InvoiceKind = "preliminary" | "issued" | "paid";

export type ScenarioId =
  | "accepted"
  | "matching"
  | "approval"
  | "payment"
  | "payment-partial"
  | "shipping"
  | "shipping-partial";

export type TabId = "accepted" | "matching" | "approval" | "payment" | "shipping";

export type TimelineEvent = { time: string; title: string; text: string };

export type Scenario = {
  id: ScenarioId;
  tab: TabId;
  title: string;
  now: string;
  next: string;
  action: BuyerAction;
  phaseIndex: 0 | 1 | 2 | 3;
  phaseAttention: boolean;
  phaseCaption: string;
  payment: PaymentState;
  paymentTitle: string;
  paymentText: string;
  scope: ScopeMode;
  invoice: null | { kind: InvoiceKind; file: string };
  totalHint: string;
  events: TimelineEvent[];
};

const received: TimelineEvent = {
  time: "18 декабря, 09:40",
  title: "Заявка получена",
  text: "В учётную систему пришли 10 позиций от ООО «ПроектСтрой».",
};

const taken: TimelineEvent = {
  time: "18 декабря, 11:20",
  title: "Менеджер взял заявку",
  text: "Анна Лебедева начала подбор товаров поставщиков.",
};

const nineReady: TimelineEvent = {
  time: "19 декабря, 16:05",
  title: "Оценены 9 позиций",
  text: "Сумма оценённой части — 131 786 ₽. Щит учёта ещё на уточнении.",
};

const waitingPanel: TimelineEvent = {
  time: "20 декабря, 09:10",
  title: "Десятая позиция на уточнении",
  text: "Ждём от поставщика габарит и срок по щиту учёта IP54.",
};

const tenthMatched: TimelineEvent = {
  time: "20 декабря, 10:40",
  title: "Щит учёта подобран",
  text: "Предложение: ЩУ-1н IP54, 6 840 ₽. Итог предложения — 138 626 ₽.",
};

export const scenarios: Record<ScenarioId, Scenario> = {
  accepted: {
    id: "accepted",
    tab: "accepted",
    title: "Заявку приняли",
    now: "Документ зарегистрирован. К подбору товаров менеджер ещё не приступил, поэтому цен и сроков на строках нет.",
    next: "Каждую формулировку из заявки сопоставят с карточкой поставщика. Затем здесь появятся цена, сумма и срок отгрузки.",
    action: "none",
    phaseIndex: 0,
    phaseAttention: false,
    phaseCaption: "Документ в системе, подбор ещё впереди.",
    payment: "none",
    paymentTitle: "Счёт не выставлен",
    paymentText:
      "Оплата — отдельный этап. Он начнётся после подбора и вашего подтверждения состава.",
    scope: "queued",
    invoice: null,
    totalHint: "Считать пока нечего: ни одна позиция не оценена. Итог появится вместе с предложениями.",
    events: [received],
  },
  matching: {
    id: "matching",
    tab: "matching",
    title: "Подбираем товары",
    now: "Готовы 9 из 10 позиций. По щиту учёта менеджер ещё ждёт ответ поставщика.",
    next: "Когда десятая строка получит предложение — или вы решите обойтись без неё — соберём цельное предложение и попросим подтверждение.",
    action: "none",
    phaseIndex: 1,
    phaseAttention: false,
    phaseCaption: "В работе у менеджера. От вас сейчас ничего не нужно.",
    payment: "preview",
    paymentTitle: "Для ознакомления, не к оплате",
    paymentText:
      "Предварительный счёт можно скачать и сверить. Платить по нему рано: одна позиция ещё изменит сумму.",
    scope: "matching",
    invoice: { kind: "preliminary", file: "ZK-2618-predvaritelny.pdf" },
    totalHint:
      "131 786 ₽ — сумма девяти оценённых позиций. Щит учёта в итог не входит. Когда подбор закроется, сумма изменится.",
    events: [received, taken, nineReady, waitingPanel],
  },
  approval: {
    id: "approval",
    tab: "approval",
    title: "Нужно подтвердить предложение",
    now: "Все 10 позиций подобраны. Названия поставщика, цены и сроки собраны — заявка ждёт вашего решения.",
    next: "После подтверждения выставим счёт. Комплектация начнётся, когда оплата поступит: это соседний этап, он не заменяет подтверждение.",
    action: "confirm",
    phaseIndex: 2,
    phaseAttention: true,
    phaseCaption: "Дальше движение зависит от вашего решения.",
    payment: "preview",
    paymentTitle: "К оплате ещё не выставлен",
    paymentText:
      "Счёт для согласования уже можно посмотреть. Требованием к оплате он станет после подтверждения состава.",
    scope: "full",
    invoice: { kind: "preliminary", file: "ZK-2618-na-soglasovanii.pdf" },
    totalHint:
      "На подборе было 131 786 ₽ за 9 позиций. Щит учёта добавил 6 840 ₽, сейчас предложение — 138 626 ₽.",
    events: [received, taken, nineReady, waitingPanel, tenthMatched],
  },
  payment: {
    id: "payment",
    tab: "payment",
    title: "Счёт выставлен, ждём оплату",
    now: "Состав из 10 позиций подтверждён. Заявка стоит в исполнении и ждёт деньги — без них склад отгрузку не начнёт.",
    next: "После поступления оплаты комплектуем складские строки и запускаем заказные у поставщиков.",
    action: "pay",
    phaseIndex: 3,
    phaseAttention: false,
    phaseCaption: "Подтверждена. Отгрузка стоит, пока нет оплаты.",
    payment: "due",
    paymentTitle: "Ожидаем оплату",
    paymentText:
      "Счёт № 2618 — документ к оплате. В прототипе реквизиты учебные, платёж по ним проводить нельзя.",
    scope: "full",
    invoice: { kind: "issued", file: "ZK-2618-k-oplate.pdf" },
    totalHint: "Сумма счёта зафиксирована: 138 626 ₽ по всем подтверждённым позициям.",
    events: [
      received,
      taken,
      nineReady,
      tenthMatched,
      {
        time: "20 декабря, 11:15",
        title: "Вы подтвердили все 10 позиций",
        text: "Состав и цены приняты целиком, включая щит учёта.",
      },
      {
        time: "20 декабря, 11:16",
        title: "Выставлен счёт № 2618",
        text: "К оплате 138 626 ₽. Отгрузка ждёт поступления денег.",
      },
    ],
  },
  "payment-partial": {
    id: "payment-partial",
    tab: "payment",
    title: "Счёт выставлен, ждём оплату",
    now: "Вы оставили 9 позиций и сняли щит учёта. Счёт выставлен на согласованную сумму.",
    next: "После оплаты комплектуем подтверждённые строки. Щит учёта в эту поставку не вернётся.",
    action: "pay",
    phaseIndex: 3,
    phaseAttention: false,
    phaseCaption: "Подтверждена без щита учёта. Отгрузка ждёт оплату.",
    payment: "due",
    paymentTitle: "Ожидаем оплату",
    paymentText:
      "Счёт № 2618 выставлен на 9 позиций. Учебные реквизиты, платить по ним нельзя.",
    scope: "without10",
    invoice: { kind: "issued", file: "ZK-2618-bez-pozicii-10.pdf" },
    totalHint:
      "Итог снова 131 786 ₽: щит учёта снят и в счёт не входит. Оценённые девять позиций сохранились.",
    events: [
      received,
      taken,
      nineReady,
      tenthMatched,
      {
        time: "20 декабря, 11:15",
        title: "Подтверждены 9 позиций",
        text: "Щит учёта вы сняли с заявки. В сумму он не попал.",
      },
      {
        time: "20 декабря, 11:16",
        title: "Выставлен счёт № 2618",
        text: "К оплате 131 786 ₽.",
      },
    ],
  },
  shipping: {
    id: "shipping",
    tab: "shipping",
    title: "Оплачено, готовим отгрузку",
    now: "Оплата учтена, заявка в комплектации. Складские позиции собираем к отгрузке 22–24 декабря, заказные запускаем поставщикам.",
    next: "Когда машина будет назначена, на этой странице появится дата отгрузки по заказу целиком. Сейчас сроки видны по строкам.",
    action: "none",
    phaseIndex: 3,
    phaseAttention: false,
    phaseCaption: "Оплата получена, идёт комплектация.",
    payment: "paid",
    paymentTitle: "Оплата получена",
    paymentText: "Денежный этап закрыт. Дальше работает только исполнение заявки.",
    scope: "full",
    invoice: { kind: "paid", file: "ZK-2618-oplachen.pdf" },
    totalHint: "Оплачено 138 626 ₽. Сумма счёта больше не меняется.",
    events: [
      received,
      taken,
      nineReady,
      tenthMatched,
      {
        time: "20 декабря, 11:15",
        title: "Состав подтверждён",
        text: "Все 10 позиций вошли в счёт.",
      },
      {
        time: "20 декабря, 15:40",
        title: "Оплата учтена",
        text: "В прототипе этот шаг включается для просмотра. Реальный платёж не проводится.",
      },
      {
        time: "20 декабря, 15:45",
        title: "Передано на комплектацию",
        text: "Склад собирает позиции, которые есть в наличии.",
      },
    ],
  },
  "shipping-partial": {
    id: "shipping-partial",
    tab: "shipping",
    title: "Оплачено, готовим отгрузку",
    now: "Оплата по девяти позициям учтена. Щит учёта в поставку не входит, остальные строки комплектуем.",
    next: "Сообщим дату машины, когда склад закроет сборку.",
    action: "none",
    phaseIndex: 3,
    phaseAttention: false,
    phaseCaption: "Оплата получена, комплектуем 9 позиций.",
    payment: "paid",
    paymentTitle: "Оплата получена",
    paymentText: "Денежный этап закрыт. Щит учёта остаётся снятым с заявки.",
    scope: "without10",
    invoice: { kind: "paid", file: "ZK-2618-oplachen-bez-10.pdf" },
    totalHint: "Оплачено 131 786 ₽ за девять подтверждённых позиций.",
    events: [
      received,
      taken,
      nineReady,
      {
        time: "20 декабря, 11:15",
        title: "Подтверждены 9 позиций",
        text: "Щит учёта снят до выставления счёта.",
      },
      {
        time: "20 декабря, 15:40",
        title: "Оплата учтена",
        text: "В прототипе шаг показан без реального платежа.",
      },
      {
        time: "20 декабря, 15:45",
        title: "Передано на комплектацию",
        text: "В сборке девять позиций на 131 786 ₽.",
      },
    ],
  },
};

export const tabs: { id: TabId; label: string; hash: ScenarioId }[] = [
  { id: "accepted", label: "Принята", hash: "accepted" },
  { id: "matching", label: "Подбор", hash: "matching" },
  { id: "approval", label: "Подтверждение", hash: "approval" },
  { id: "payment", label: "Счёт к оплате", hash: "payment" },
  { id: "shipping", label: "В отгрузке", hash: "shipping" },
];

export const phases = [
  { title: "Принята", hint: "Заявка в системе" },
  { title: "Подбор", hint: "Товары поставщиков" },
  { title: "Подтверждение", hint: "Решение покупателя" },
  { title: "Исполнение", hint: "Сборка и отгрузка" },
] as const;

export function parseScenario(hash: string): ScenarioId {
  const id = hash.replace(/^#/, "");
  if (id in scenarios) return id as ScenarioId;
  return "matching";
}

export function downloadName(file: string): string {
  return `Schet-${requestMeta.number}-${file}`;
}
