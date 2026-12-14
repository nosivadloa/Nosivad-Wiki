// Set this only after the reviewed HTTPS gateway is live.
const QA_ENDPOINT = "https://localai1.tail602141.ts.net";

if (QA_ENDPOINT) {
    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = new URL("qa-widget.css?v=layout", document.currentScript.src).href;
    document.head.append(stylesheet);
  const attachAskNosivad = () => {
    const header = document.querySelector(".header-inner");
    if (!header) return;
    const launcher = document.createElement("button");
    launcher.type = "button";
    launcher.className = "wiki-qa-launch";
    launcher.textContent = "Ask Nosivad";
    launcher.setAttribute("aria-haspopup", "dialog");
    header.append(launcher);
    const panel = document.createElement("dialog");
    panel.className = "wiki-qa";
    panel.setAttribute("aria-labelledby", "wiki-qa-title");
    panel.innerHTML = '<div class="wiki-qa-heading"><h2 id="wiki-qa-title">Ask Nosivad</h2><button type="button" class="wiki-qa-close" aria-label="Close Ask Nosivad">×</button></div><p>Ask about gameplay or shard rules.</p><form><label for="wiki-qa-question">Gameplay question</label><input id="wiki-qa-question" maxlength="300" required autofocus><button>Ask</button></form><p class="wiki-qa-status" role="status"></p><div class="wiki-qa-answer" aria-live="polite"></div><ul class="wiki-qa-sources"></ul>';
    document.body.append(panel);
    launcher.addEventListener("click", () => panel.showModal());
    panel.querySelector(".wiki-qa-close").addEventListener("click", () => panel.close());
    const form = panel.querySelector("form");
    const input = panel.querySelector("input");
    const status = panel.querySelector(".wiki-qa-status");
    const answer = panel.querySelector(".wiki-qa-answer");
    const sources = panel.querySelector(".wiki-qa-sources");
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const question = input.value.trim();
      if (question.length < 3 || question.length > 300) return;
      form.querySelector("button").disabled = true;
      status.textContent = "Checking guides and gameplay rules…";
      answer.replaceChildren();
      sources.replaceChildren();
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 35000);
      try {
        const response = await fetch(QA_ENDPOINT + "/ask", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question }), signal: controller.signal
        });
        if (!response.ok) throw new Error("unavailable");
        const result = await response.json();
        answer.textContent = typeof result.answer === "string" ? result.answer : "No answer available.";
        for (const source of Array.isArray(result.sources) ? result.sources.slice(0, 3) : []) {
          const url = new URL(source.url);
          if (url.origin !== "https://nosivadloa.github.io" || !url.pathname.startsWith("/Nosivad-Wiki/")) continue;
          const li = document.createElement("li");
          const link = document.createElement("a");
          link.href = url.href;
          link.textContent = "[" + source.number + "] " + (source.title || url.pathname.split("/").pop());
          li.append(link);
          sources.append(li);
        }
        status.textContent = "";
      } catch {
        status.textContent = "The Wiki answer service is unavailable. Please use guide search.";
      } finally {
        clearTimeout(timer);
        form.querySelector("button").disabled = false;
      }
    });
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", attachAskNosivad, { once: true });
  } else {
    attachAskNosivad();
  }
}

