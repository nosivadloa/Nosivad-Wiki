// Set this only after the reviewed HTTPS gateway is live.
const QA_ENDPOINT = "https://localai1.tail602141.ts.net";

if (QA_ENDPOINT) {
    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = new URL("qa-widget.css", document.currentScript.src).href;
    document.head.append(stylesheet);
  const attachAskNosivad = () => {
    const panel = document.createElement("section");
    panel.className = "wiki-qa";
    panel.innerHTML = '<h2>Ask Nosivad</h2><p>Answers use published player guides. For character or server issues, ask a moderator.</p><form><label for="wiki-qa-question">Gameplay question</label><input id="wiki-qa-question" maxlength="300" required><button>Ask</button></form><p class="wiki-qa-status" role="status"></p><div class="wiki-qa-answer"></div><ul class="wiki-qa-sources"></ul>';
    document.querySelector("main")?.prepend(panel);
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
      status.textContent = "Checking published guides…";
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
          if (url.origin !== "https://nosivadloa.github.io" || !url.pathname.startsWith("/Nosivad-Launcher/")) continue;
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

