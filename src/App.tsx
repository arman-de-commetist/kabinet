import { useEffect, useState } from "react";
import {
  manager,
  parseScenario,
  requestMeta,
  scenarios,
  supplier,
  type ScenarioId,
} from "./data/request";
import { Details } from "./components/Details";
import { Items } from "./components/Items";
import { Overview } from "./components/Overview";
import { ScenarioBar } from "./components/ScenarioBar";
import { Tracks } from "./components/Tracks";

export function App() {
  const [id, setId] = useState<ScenarioId>(() => parseScenario(window.location.hash));

  useEffect(() => {
    const sync = () => setId(parseScenario(window.location.hash));
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    document.title = `${scenarios[id].title} · заявка ${requestMeta.number}`;
  }, [id]);

  const go = (next: ScenarioId) => {
    if (parseScenario(window.location.hash) === next && window.location.hash) return;
    window.location.hash = next;
  };

  const scenario = scenarios[id];

  return (
    <>
      <a className="skip" href="#status-title">
        К статусу заявки
      </a>
      <header className="top">
        <div className="top-inner">
          <div className="brand">
            <span className="mark" aria-hidden="true">
              С
            </span>
            <span>
              <strong>{supplier.short}</strong>
              <small>Кабинет покупателя</small>
            </span>
          </div>
          <p className="top-meta">
            <span>Учебный прототип</span>
            <span>заявка {requestMeta.number}</span>
          </p>
        </div>
      </header>
      <ScenarioBar scenario={scenario} onGo={go} />
      <main className="shell">
        <Overview scenario={scenario} onGo={go} />
        <Tracks scenario={scenario} />
        <Items scenario={scenario} />
        <Details scenario={scenario} managerHours={manager.hours} />
      </main>
    </>
  );
}
