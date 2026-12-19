import { buyer, delivery, manager, supplier, type Scenario } from "../data/request";

export function Details({ scenario, managerHours }: { scenario: Scenario; managerHours: string }) {
  return (
    <>
      <section className="panel" aria-labelledby="party-title">
        <header className="panel-head">
          <div>
            <p className="kicker">Реквизиты</p>
            <h2 id="party-title">Кто покупает и куда везти</h2>
          </div>
          <p className="panel-note">
            Проверьте плательщика до подтверждения. Если платить будет другое юрлицо, напишите
            менеджеру — счёт выставим на него. Сейчас плательщик совпадает с покупателем.
          </p>
        </header>
        <div className="cards">
          <article>
            <h3>Покупатель</h3>
            <dl>
              <div>
                <dt>Организация</dt>
                <dd>{buyer.name}</dd>
              </div>
              <div>
                <dt>ИНН / КПП</dt>
                <dd>
                  {buyer.inn} / {buyer.kpp}
                </dd>
              </div>
              <div>
                <dt>ОГРН</dt>
                <dd>{buyer.ogrn}</dd>
              </div>
              <div>
                <dt>Юридический адрес</dt>
                <dd>{buyer.address}</dd>
              </div>
              <div>
                <dt>Почта и телефон</dt>
                <dd>
                  {buyer.email}
                  <br />
                  {buyer.phone}
                </dd>
              </div>
            </dl>
          </article>
          <article>
            <h3>Плательщик</h3>
            <p className="same">Совпадает с покупателем</p>
            <dl>
              <div>
                <dt>Организация</dt>
                <dd>{buyer.name}</dd>
              </div>
              <div>
                <dt>ИНН / КПП</dt>
                <dd>
                  {buyer.inn} / {buyer.kpp}
                </dd>
              </div>
              <div>
                <dt>Куда поступят закрывающие</dt>
                <dd>{buyer.email}</dd>
              </div>
            </dl>
          </article>
          <article>
            <h3>Поставка</h3>
            <dl>
              <div>
                <dt>Объект</dt>
                <dd>{delivery.place}</dd>
              </div>
              <div>
                <dt>Адрес</dt>
                <dd>{delivery.address}</dd>
              </div>
              <div>
                <dt>На площадке</dt>
                <dd>{delivery.contact}</dd>
              </div>
              <div>
                <dt>Окно</dt>
                <dd>{delivery.window}</dd>
              </div>
            </dl>
          </article>
          <article>
            <h3>Кто ведёт заявку</h3>
            <dl>
              <div>
                <dt>Компания</dt>
                <dd>{supplier.name}</dd>
              </div>
              <div>
                <dt>Менеджер</dt>
                <dd>
                  {manager.name}
                  <span className="fine">{manager.role}</span>
                </dd>
              </div>
              <div>
                <dt>Связь</dt>
                <dd>
                  <a href={`tel:${manager.phone.replace(/[^\d+]/g, "")}`}>{manager.phone}</a>
                  <br />
                  <a href={`mailto:${manager.email}`}>{manager.email}</a>
                </dd>
              </div>
              <div>
                <dt>Часы</dt>
                <dd>{managerHours}</dd>
              </div>
            </dl>
          </article>
        </div>
      </section>

      <section className="split">
        <article className="panel">
          <p className="kicker">Ход заявки</p>
          <h2>Что уже произошло</h2>
          <ol className="timeline">
            {scenario.events.map((event) => (
              <li key={`${event.time}-${event.title}`}>
                <time>{event.time}</time>
                <strong>{event.title}</strong>
                <p>{event.text}</p>
              </li>
            ))}
          </ol>
        </article>
        <article className="panel how">
          <p className="kicker">Как читать статусы</p>
          <h2>Заявка и оплата идут рядом</h2>
          <p>
            Подбор, подтверждение и отгрузка относятся к заявке. Счёт и деньги живут отдельной
            дорожкой: предложение может быть готово, пока платить ещё рано, а подтверждённая заявка
            может стоять в ожидании оплаты.
          </p>
          <ol>
            <li>Принята — документ в системе, товаров поставщика ещё нет.</li>
            <li>Подбор — часть строк уже с ценой, часть может ждать. Пустая цена в итог не входит.</li>
            <li>Подтверждение — нужно ваше решение. Без него счёт к оплате не выставляем.</li>
            <li>Исполнение — после подтверждения. Склад стартует, когда оплата получена.</li>
          </ol>
        </article>
      </section>

      <footer className="colophon">
        <p>
          Учебный прототип кабинета покупателя {supplier.short}. Компания, банк, адреса и счёт
          вымышлены и не предназначены для оплаты. Поставщик на странице — {supplier.name}, ИНН{" "}
          {supplier.inn}.
        </p>
      </footer>
    </>
  );
}
