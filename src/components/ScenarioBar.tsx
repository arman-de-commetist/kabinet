import { tabs, type Scenario, type ScenarioId } from "../data/request";

type Props = {
  scenario: Scenario;
  onGo: (id: ScenarioId) => void;
};

export function ScenarioBar({ scenario, onGo }: Props) {
  const partial = scenario.id === "payment-partial" || scenario.id === "shipping-partial";

  return (
    <div className="demo">
      <div className="demo-inner">
        <p className="demo-label">
          <span>Проверка прототипа</span>
          Покупатель на рабочей странице видит одно текущее состояние. Здесь можно пройти цепочку.
        </p>
        <div className="switcher" role="tablist" aria-label="Состояние заявки">
          {tabs.map((tab) => {
            const selected = tab.id === scenario.tab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={selected ? "is-on" : undefined}
                onClick={() => onGo(tab.hash)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        {partial ? (
          <p className="demo-path">
            Открыт второй путь: состав подтверждён без щита учёта, в счёте снова 131 786 ₽.
          </p>
        ) : null}
      </div>
    </div>
  );
}
