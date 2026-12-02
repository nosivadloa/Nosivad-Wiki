async function startReference() {
  const kind = document.querySelector("#live-kind");
  const search = document.querySelector("#live-search");
  const count = document.querySelector("#live-count");
  const entries = document.querySelector("#live-entries");
  const more = document.querySelector("#live-more");
  try {
    const response = await fetch("data/live/gameplay-catalog.json");
    if (!response.ok) throw new Error("Catalog unavailable");
    const records = await response.json();
    for (const category of new Set(records.map((record) => record.kind))) {
      kind.add(new Option(category, category));
    }
    let limit = 40;
    function render() {
      const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const matches = records.filter((record) => {
        const text = (record.name + " " + record.description).toLowerCase();
        return (!kind.value || kind.value === record.kind) && words.every((word) => text.includes(word));
      });
      const cards = matches.slice(0, limit).map(({ kind, name, description }) => {
        const card = document.createElement("section");
        card.className = "card";
        const heading = document.createElement("h3");
        heading.textContent = name;
        const tag = document.createElement("span");
        tag.className = "live-kind-label";
        tag.textContent = kind;
        const detail = document.createElement("p");
        detail.textContent = description;
        card.append(tag, heading, detail);
        return card;
      });
      entries.replaceChildren(...cards);
      count.textContent = matches.length ? `Showing ${cards.length} of ${matches.length} entries` : "No matching entries.";
      more.hidden = matches.length <= limit;
    }
    function filter() { limit = 40; render(); }
    kind.addEventListener("change", filter);
    search.addEventListener("input", filter);
    more.addEventListener("click", () => {
      const firstNew = limit;
      limit += 40;
      render();
      const card = entries.children[firstNew];
      if (card) {
        card.tabIndex = -1;
        card.focus();
      }
    });
    render();
  } catch {
    count.textContent = "The catalog is unavailable. Use the Game Reference Library.";
  }
}
startReference();
