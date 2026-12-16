import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  FlaskConical,
  Globe2,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";

interface DemoOpportunity {
  id: string;
  title: string;
  destination_country: string;
  degree_levels: string[];
  academic_fields: string[];
  funding: string;
  deadline: null;
  demo_fixture: true;
}

declare global {
  interface Window {
    ScholarMeshPeerActions?: Record<
      string,
      (args: Record<string, unknown>) => unknown
    >;
  }
}

const examples: DemoOpportunity[] = [
  {
    id: "provider-demo-01",
    title: "DEMO Provider Example 01 · AI Research",
    destination_country: "Finland (fictional)",
    degree_levels: ["masters"],
    academic_fields: ["Artificial intelligence"],
    funding: "Unknown",
    deadline: null,
    demo_fixture: true,
  },
  {
    id: "provider-demo-02",
    title: "DEMO Provider Example 02 · Data Systems",
    destination_country: "Germany (fictional)",
    degree_levels: ["phd"],
    academic_fields: ["Data science"],
    funding: "Unknown",
    deadline: null,
    demo_fixture: true,
  },
  {
    id: "provider-demo-03",
    title: "DEMO Provider Example 03 · Robotics",
    destination_country: "Sweden (fictional)",
    degree_levels: ["masters"],
    academic_fields: ["Robotics"],
    funding: "Unknown",
    deadline: null,
    demo_fixture: true,
  },
];

window.ScholarMeshPeerActions = {
  search_demo_opportunities(args) {
    const query =
      typeof args.query === "string" ? args.query.toLowerCase() : "";
    return {
      label: "DEMO FIXTURE ONLY",
      opportunities: examples.filter((item) =>
        `${item.title} ${item.academic_fields.join(" ")}`
          .toLowerCase()
          .includes(query),
      ),
    };
  },
};

export function PeerApp() {
  const [runtimeStatus, setRuntimeStatus] = useState(
    "Loading browser runtime…",
  );
  useEffect(() => {
    let active = true;
    const siteScript = new URL("/site.js", window.location.origin).href;
    import(/* @vite-ignore */ siteScript)
      .then(() => {
        if (active) setRuntimeStatus("Official browser runtime connected.");
      })
      .catch(() => {
        if (active)
          setRuntimeStatus(
            "Runtime unavailable. Demo examples remain viewable.",
          );
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="peer-page">
      <header className="peer-header">
        <a href="/" className="peer-brand">
          <span>
            <GraduationCap size={22} />
          </span>
          <b>Provider Demonstration Network</b>
        </a>
        <span className="peer-origin">
          <Globe2 size={14} />
          Independent local peer · 127.0.0.1:4174
        </span>
      </header>
      <section className="peer-hero">
        <span className="peer-badge">
          <FlaskConical size={13} />
          INDEPENDENT DEMO NETWORK
        </span>
        <h1>
          Education agents,
          <br />
          <em>connected with consent.</em>
        </h1>
        <p>
          This separate site publishes the named{" "}
          <code>provider_scholarships</code> network for local interoperability
          testing.
        </p>
        <div className="peer-warning">
          <ShieldCheck size={18} />
          <span>
            Every listing below is fictional. No university, provider,
            scholarship, award, deadline or funding claim is real or endorsed.
          </span>
        </div>
      </section>
      <section className="peer-content">
        <div className="peer-section-heading">
          <div>
            <span className="peer-kicker">SAMPLE CATALOGUE</span>
            <h2>Clearly labelled examples</h2>
          </div>
          <a href="/agent-manifest.json">
            Inspect manifest <ExternalLink size={13} />
          </a>
        </div>
        <div className="peer-cards">
          {examples.map((item) => (
            <article className="peer-card" key={item.id}>
              <span className="peer-demo-tag">DEMO FIXTURE</span>
              <h3>{item.title}</h3>
              <div className="peer-line">
                <span>Destination</span>
                <b>{item.destination_country}</b>
              </div>
              <div className="peer-line">
                <span>Degree / field</span>
                <b>
                  {item.degree_levels[0]} · {item.academic_fields[0]}
                </b>
              </div>
              <div className="peer-line">
                <span>Funding / deadline</span>
                <b>Unknown · not provided</b>
              </div>
              <p>
                Fictional placeholder only. No official source is available.
              </p>
            </article>
          ))}
        </div>
      </section>
      <section className="peer-assistant">
        <div>
          <span className="peer-kicker">PUBLISHED NETWORK</span>
          <h2>Ask this demo network</h2>
          <p>
            Network answers are limited to the public fictional examples above.
          </p>
          <p id="peer-runtime-status" role="status">
            {runtimeStatus}
          </p>
        </div>
        <div id="peer-agent-app">
          <div data-ns-slot="header" />
          <div className="peer-assistant-panels">
            <div data-ns-slot="chat" />
            <div data-ns-slot="agents" />
          </div>
          <div data-ns-slot="settings" />
        </div>
      </section>
      <footer className="peer-footer">
        No institutional affiliation · local demonstration only{" "}
        <a href="/provider_scholarships.network.json">
          Network JSON <ArrowUpRight size={13} />
        </a>
      </footer>
    </main>
  );
}
