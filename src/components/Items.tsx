import { billableLines, requestMeta, resolveLines, type ResolvedLine, type Scenario } from "../data/request";
import { formatRub } from "../lib/money";

const stateLabel: Record<ResolvedLine["state"], string> = {
  offered: "Подобрано",
  waiting: "Ожидает подбора",
  queued: "Ещё не разбирали",
  declined: "Снята с заявки",
};

export function Items({ scenario }: { scenario: Scenario }) {
  const lines = resolveLines(scenario.scope);
  const priced = billableLines(lines).length;
  const waiting = lines.filter((line) => line.state === "waiting").length;

  return (
    <section className="panel" aria-labelledby="items-title">
      <header className="panel-head">
        <div>
          <p className="kicker">Состав</p>
          <h2 id="items-title">Позиции заявки {requestMeta.number}</h2>
        </div>
        <p className="panel-note">
          В каждой строке сверху формулировка из вашей заявки, ниже — товар поставщика, который мы на
          неё предлагаем. Количество к поставке совпадает с запрошенным.
          {waiting
            ? " Строка без предложения не оценена: в сумму она не входит и нулём не считается."
            : ""}
        </p>
      </header>
      <p className="count-line">
        <strong>{priced}</strong> с ценой
        {waiting ? (
          <>
            {" "}
            · <strong>{waiting}</strong> ждёт подбора
          </>
        ) : null}
        {lines.some((line) => line.state === "declined") ? (
          <>
            {" "}
            · <strong>1</strong> снята
          </>
        ) : null}
        {lines.some((line) => line.state === "queued") ? " · подбор ещё не начат" : null}
      </p>
      <div className="table-wrap">
        <table className="items">
          <caption className="sr-only">
            Десять позиций заявки: исходное название, предложение поставщика, количество, цена, сумма и
            срок отгрузки
          </caption>
          <colgroup>
            <col className="c-num" />
            <col className="c-name" />
            <col className="c-qty" />
            <col className="c-price" />
            <col className="c-sum" />
            <col className="c-ship" />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">№</th>
              <th scope="col">Запрос и предложение</th>
              <th scope="col">Кол-во</th>
              <th scope="col">Цена</th>
              <th scope="col">Сумма</th>
              <th scope="col">Отгрузка</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((line) => (
              <Row key={line.id} line={line} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Row({ line }: { line: ResolvedLine }) {
  return (
    <tr className={`is-${line.state}`}>
      <td className="num" data-label="№">
        <span className="num-index">{line.id}</span>
        <span className={`badge badge-${line.state}`}>{stateLabel[line.state]}</span>
      </td>
      <td className="name" data-label="Позиция">
        <div className="pair">
          <p className="ask">
            <span className="tag">Вы запросили</span>
            {line.clientName}
          </p>
          <Offer line={line} />
        </div>
      </td>
      <td className="qty" data-label="Кол-во">
        <strong>
          {line.qty} {line.unit}
        </strong>
        {line.unitNote ? <span className="fine">{line.unitNote}</span> : null}
        <span className="fine">как в заявке</span>
      </td>
      <td className="price" data-label="Цена">
        {line.offer && line.state !== "declined" ? (
          <>
            <strong className="money">{formatRub(line.offer.price)}</strong>
            <span className="fine">за {line.unit}, с НДС</span>
          </>
        ) : line.state === "declined" && line.offer ? (
          <>
            <span className="was money">{formatRub(line.offer.price)}</span>
            <span className="fine">цена была, строка снята</span>
          </>
        ) : (
          <span className="unpriced">Нет цены</span>
        )}
      </td>
      <td className="sum" data-label="Сумма">
        {line.amount !== null ? (
          <strong className="money">{formatRub(line.amount)}</strong>
        ) : (
          <span className="unpriced">Не входит в итог</span>
        )}
      </td>
      <td className="ship" data-label="Отгрузка">
        <Ship line={line} />
      </td>
    </tr>
  );
}

function Offer({ line }: { line: ResolvedLine }) {
  if (line.state === "waiting") {
    return (
      <p className="offer is-open">
        <span className="tag">Предложение поставщика</span>
        Пока нет. Менеджер уточняет наличие, цену и срок. Когда ответ придёт, строка получит сумму и
        попадёт в итог.
      </p>
    );
  }
  if (line.state === "queued") {
    return (
      <p className="offer is-open">
        <span className="tag">Предложение поставщика</span>
        Подбор по заявке ещё не начат. Здесь появится карточка товара, артикул и срок.
      </p>
    );
  }
  if (!line.offer) return null;
  if (line.state === "declined") {
    return (
      <p className="offer is-off">
        <span className="tag">Было предложение</span>
        {line.offer.name}
        <span className="sku">арт. {line.offer.sku}</span>
        <span className="fine">Вы убрали позицию при подтверждении. В счёт она не входит.</span>
      </p>
    );
  }
  return (
    <p className="offer">
      <span className="tag">Предложение поставщика</span>
      {line.offer.name}
      <span className="sku">арт. {line.offer.sku}</span>
    </p>
  );
}

function Ship({ line }: { line: ResolvedLine }) {
  if (line.state === "offered") {
    return line.offer?.ship ? (
      <span>{line.offer.ship}</span>
    ) : (
      <span className="muted-ship">Срок пока не назначен</span>
    );
  }
  if (line.state === "declined") return <span className="muted-ship">Отгрузка не планируется</span>;
  if (line.state === "waiting") return <span className="muted-ship">Появится вместе с ценой</span>;
  return <span className="muted-ship">Появится после подбора</span>;
}
