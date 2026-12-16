import { App } from "./script.js";

export class AssistantMount {
  static GREETING =
    "I can search the labelled demo catalogue, explain deterministic eligibility, compare unknown funding fields and inspect evidence. These records are fictional and not verified awards.";

  static async start() {
    const status = document.querySelector("#assistant-status");
    const siteBase = new URL("./", import.meta.url).href;
    try {
      const { boot } = await import("./runtime/index.js");
      const booted = await boot("#agent-app", {
        originUrl: siteBase,
        sandboxWorkerUrl: new URL("runtime/sandbox-worker.js", siteBase).href,
      });
      AssistantMount.defaultReview = booted.engine.onActionConfirm;
      AssistantMount.defaultConsent = booted.engine.onConsent;
      booted.engine.onConsent = AssistantMount.consent;
      if (status)
        status.textContent =
          "Official browser runtime connected. Add your own provider key in AI model settings to start.";
      AssistantMount.greet();
      return booted.engine;
    } catch (error) {
      if (status)
        status.textContent =
          "The assistant could not load. The rest of the site remains available.";
      console.error("ScholarMesh assistant startup failed", error);
      return null;
    }
  }

  static greet() {
    const first = document.querySelector("#ns-msgs .ns-msg.bot");
    if (first) first.textContent = AssistantMount.GREETING;
  }

  static async consent(info) {
    const decision = await AssistantMount.defaultConsent(info);
    return decision;
  }

  static reviewDetails() {
    return {};
  }
}

if (typeof window !== "undefined") await AssistantMount.start();
