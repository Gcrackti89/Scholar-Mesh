import { App } from "./script.js";

export class AssistantMount {
  static GREETING =
    "I can show the fictional provider demo examples. They are not real awards or deadlines.";

  static async start() {
    const status = document.querySelector("#peer-runtime-status");
    const siteBase = new URL("./", import.meta.url).href;
    try {
      const { boot } = await import("./runtime/index.js");
      const booted = await boot("#peer-agent-app", {
        originUrl: siteBase,
        sandboxWorkerUrl: new URL("runtime/sandbox-worker.js", siteBase).href,
      });
      if (status)
        status.textContent =
          "Official browser runtime connected. Add your own provider key in AI model settings.";
      AssistantMount.greet();
      return booted.engine;
    } catch (error) {
      if (status)
        status.textContent =
          "Runtime did not start. Demo examples remain viewable.";
      console.error("Peer assistant startup failed", error);
      return null;
    }
  }

  static greet() {
    const first = document.querySelector("#ns-msgs .ns-msg.bot");
    if (first) first.textContent = AssistantMount.GREETING;
  }
}

if (typeof window !== "undefined") await AssistantMount.start();
