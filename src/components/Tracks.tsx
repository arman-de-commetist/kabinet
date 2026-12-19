import { phases, type Scenario } from "../data/request";

const paymentSteps = [
  { id: "none", label: "Нет счёта" },
  { id: "preview", label: "Для чтения" },
  { id: "due", label: "Ждём оплату" },
  { id: "paid", label: "Оплачено" },
] as const;

export function Tracks({ scenario }: { scenario: Scenario }) {
  const paymentIndex = paymentSteps.findIndex((step) => step.id === scenario.payment);

  return (
    <section className="tracks" aria-label="Обработка заявки и оплата">
      <article className="track">
        <header>
          <p className="kicker">Обработка заявки</p>
          <h2>Что происходит с заказом</h2>
        </header>
        <ol className="steps">
          {phases.map((phase, index) => {
            const mode =
              index < scenario.phaseIndex
                ? "done"
                : index === scenario.phaseIndex
                  ? scenario.phaseAttention
                    ? "attention"
                    : "current"
                  : "upcoming";
            return (
              <li key={phase.title} className={mode}>
                <span className="dot" aria-hidden="true" />
                <span className="step-title">{phase.title}</span>
                <span className="step-hint">{phase.hint}</span>
              </li>
            );
          })}
        </ol>
        <p className="phase-caption">{scenario.phaseCaption}</p>
      </article>

      <article className={`track pay pay-${scenario.payment}`}>
        <header>
          <p className="kicker">Оплата</p>
          <h2>{scenario.paymentTitle}</h2>
        </header>
        <ol className="pay-steps" aria-label="Этапы оплаты">
          {paymentSteps.map((step, index) => (
            <li
              key={step.id}
              className={index < paymentIndex ? "done" : index === paymentIndex ? "current" : "upcoming"}
            >
              {step.label}
            </li>
          ))}
        </ol>
        <p>{scenario.paymentText}</p>
      </article>
    </section>
  );
}
