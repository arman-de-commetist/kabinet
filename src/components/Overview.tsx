import {
  billableLines,
  buyer,
  delivery,
  manager,
  requestMeta,
  resolveLines,
  type Scenario,
  type ScenarioId,
} from "../data/request";
import { formatRub, sumVat } from "../lib/money";

type Props = {
  scenario: Scenario;
  onGo: (id: ScenarioId) => void;
};

function fileName(scenario: Scenario): string {
  if (scenario.invoice?.kind === "preliminary") return `Счёт-${requestMeta.number}-предварительный.pdf`;
  if (scenario.id.endsWith("partial")) return `Счёт-${requestMeta.number}-9-позиций.pdf`;
  if (scenario.invoice?.kind === "paid") return `Счёт-${requestMeta.number}-копия.pdf`;
  return `Счёт-${requestMeta.number}.pdf`;
}

function buttonLabel(scenario: Scenario): string {
  if (scenario.invoice?.kind === "preliminary") return "Скачать предварительный счёт";
  if (scenario.invoice?.kind === "paid") return "Скачать копию счёта";
  return "Скачать счёт PDF";
}

export function Overview({ scenario, onGo }: Props) {
  const lines = resolveLines(scenario.scope);
  const priced = billableLines(lines);
  const total = priced.reduce((sum, line) => sum + (line.amount ?? 0), 0);
  const vat = sumVat(priced.map((line) => line.amount ?? 0));
  const partialPay = scenario.id === "payment-partial" || scenario.id === "shipping-partial";

  return (
    <section className="overview" aria-labelledby="status-title">
      <div className="status-card">
        <p className="eyebrow">
          Заявка {requestMeta.number}
          <span>получена {requestMeta.received}</span>
        </p>
        <h1 id="status-title" tabIndex={-1}>
          {scenario.title}
        </h1>
        <p className="lead">{scenario.now}</p>
        <dl className="facts">
          <div>
            <dt>Дальше</dt>
            <dd>{scenario.next}</dd>
          </div>
          <div>
            <dt>Объект</dt>
            <dd>
              {delivery.place}
              <span className="fine">{buyer.name}</span>
            </dd>
          </div>
          <div>
            <dt>Менеджер</dt>
            <dd>
              {manager.name}
              <span className="fine">
                <a href={`tel:${manager.phone.replace(/[^\d+]/g, "")}`}>{manager.phone}</a>
                {" · "}
                <a href={`mailto:${manager.email}`}>{manager.email}</a>
              </span>
            </dd>
          </div>
        </dl>
        <Action scenario={scenario} onGo={onGo} partialPay={partialPay} />
      </div>

      <aside className="total-card">
        <p className="kicker">Сумма по позициям с ценой</p>
        <p className="sum">{priced.length ? formatRub(total) : "—"}</p>
        <p className="sum-meta">
          {priced.length
            ? `${priced.length} из ${lines.length} позиций`
            : "Позиции ещё без оценки"}
        </p>
        {priced.length ? (
          <p className="vat">в том числе НДС 22% {formatRub(vat, true)}</p>
        ) : null}
        <p className="hint">{scenario.totalHint}</p>
        {scenario.invoice ? (
          <a
            className="btn btn-block"
            href={`${import.meta.env.BASE_URL}invoices/${scenario.invoice.file}`}
            download={fileName(scenario)}
          >
            {buttonLabel(scenario)}
          </a>
        ) : (
          <button className="btn btn-block" type="button" disabled>
            Счёт появится после подбора
          </button>
        )}
        <p className="fine center">
          {scenario.invoice
            ? "PDF скачивается файлом. Реквизиты учебные, документ не для оплаты."
            : "Пока нет ни одной цены — файл счёта собирать не из чего."}
        </p>
      </aside>
    </section>
  );
}

function Action({
  scenario,
  onGo,
  partialPay,
}: {
  scenario: Scenario;
  onGo: (id: ScenarioId) => void;
  partialPay: boolean;
}) {
  if (scenario.action === "confirm") {
    return (
      <div className="action is-needed">
        <p className="action-kicker">Нужно ваше действие</p>
        <p>
          Подтвердите все десять позиций или оставьте заявку без щита учёта. В прототипе решение
          остаётся на этой странице и показывает, как меняется счёт.
        </p>
        <div className="action-row">
          <button className="btn" type="button" onClick={() => onGo("payment")}>
            Подтвердить 10 позиций
          </button>
          <button className="btn btn-ghost" type="button" onClick={() => onGo("payment-partial")}>
            Убрать щит учёта, подтвердить 9
          </button>
        </div>
      </div>
    );
  }

  if (scenario.action === "pay") {
    return (
      <div className="action is-pay">
        <p className="action-kicker">Дальше — оплата, это отдельный этап</p>
        <p>
          Счёт уже можно скачать и сверить. Платить по учебным реквизитам нельзя. Кнопка ниже только
          открывает вид страницы после поступления денег.
        </p>
        <button
          className="btn btn-ghost"
          type="button"
          onClick={() => onGo(partialPay ? "shipping-partial" : "shipping")}
        >
          Показать состояние «оплачено»
        </button>
      </div>
    );
  }

  return (
    <div className="action is-quiet">
      <p className="action-kicker">Ваше действие</p>
      <p>Сейчас от вас ничего не требуется. Напишем, когда состав нужно будет подтвердить.</p>
    </div>
  );
}
