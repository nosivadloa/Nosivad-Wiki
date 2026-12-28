const pages = [
  ["index.html", "Knowledge Base", "Browse player guides by category"],
  ["getting-started.html", "Getting Started", "First steps, Eldeir Village, controls, death, corpse recovery, resurrection"],
  ["adventurer-levels.html", "Adventurer Progress", "Levels, grades, experience"],
  ["skills-stats.html", "Skills and Stats", "Skill caps, attributes, mana, Barding, Power Hour"],
  ["magic.html", "Magic Schools and Spellbooks", "Evocation, Warding, Conjuration, Verdancy, Necromancy, Magery, spells, summons, mounts"],
  ["armory.html", "Weapons and Abilities", "Weapon types and combat abilities"],
  ["vocation-renown.html", "Gathering and Crafting Progress", "Vocation, Insights, surveys, commissions"],
  ["professions-crafting.html", "Professions and Crafting", "Ranks, recipes, field repair kits, enchanting satchel, Essence Converter catalog, runes"],
  ["housing-mounts.html", "Housing, Storage and Mounts", "Homes, secure storage, mounts"],
  ["adventurer-npcs.html", "Adventurer Companions", "Travelers, contracts, companion controls"],
  ["rifts.html", "Planar Rifts", "Scrolls, anchors, rift encounters"],
  ["breach-gates.html", "Rift Breach", "The Fallen Realm and planar marks"],
  ["regional-events.html", "Regional Events", "Regional activities and rewards"],
  ["world-bosses.html", "World Bosses", "Rare boss encounters, Monolith, Watcher, artifact schematics"],
  ["creatures.html", "Creatures and Enemies", "Creature ranks and mutations"],
  ["taming-pets.html", "Taming and Pets", "Pet vendors, Bestiary, bonded pet statues, companion training, Grimoire migration"],
  ["loot-relics.html", "Loot and Relics", "Riftborn equipment, planar rewards, field repair kits, Loot All, loot filtering, Sorcery runes"],
  ["shrines-lore.html", "Shrines and Lore", "Shrines, blessings and regional lore"],
  ["story-discovery.html", "Story and Discovery", "The Unseen Thread"],
  ["bounties.html", "Bounty Boards", "Contracts and rewards"],
  ["renown-bards.html", "Renown and Bards", "Regional standing and music"],
  ["player-marketplace.html", "Player Marketplace", "Regional buy and sell orders"],
  ["reference.html", "Commands and Quick Reference", "Player commands, lootsettings, fastloot, report, decorate, upgradeartifact"],
  ["recent-updates.html", "Recent Changes", "December 28 release, 1.0.11.0, 1.0.9.0, 1.0.10.0, player-facing changes that are live"],
  ["roadmap.html", "Roadmap", "Broad development directions"],
  ["game-reference.html", "Game Reference Library", "Skills, spells, abilities, recipes, creatures, items, quests, maps"],
  ["skills-reference.html","All Skills","47 skills with effects and primary stats"],
  ["spell-reference.html","All Spells","139 spell and song entries with schools, effects, circles and mana"],
  ["abilities-reference.html","Abilities","Combat and profession abilities"],
  ["crafting-reference.html","Crafting Recipes","Skills, materials and recipes"],
  ["equipment-reference.html","Equipment","Weapons, armor and equipment roles"],
  ["items-reference.html","Items and Resources","Items and crafting materials"],
  ["creatures-reference.html","Creature Catalog","Creatures, health, attack, armor"],
  ["quests-reference.html","Quests","Quest objectives and requirements"],
  ["housing-reference.html","Housing Blueprints","House requirements and properties"],
  ["combat-reference.html","Combat Stats","Combat stats and effects"],
  ["regions-reference.html","Regions and Maps","Named regions and maps"],
  ["official-data.html", "Live Gameplay Reference", "Search player-facing skills, spells, items, creatures, and NPCs"],
  ["interactive-map.html", "Interactive Map", "Regional maps, towns, landmarks and coordinates"],
  ["item-sources-reference.html", "Item Sources", "Loot, merchants, gathering, and item sources"],
  ["enchanting-reference.html", "Enchanting", "Enchantments, materials, and effects"],
  ["spawners-reference.html", "Creature Spawns", "Creature spawn locations and regions"],
  ["essences-reference.html", "Essences", "Essence effects and sources"],
  ["necromancy.html", "Necromancy", "Necromancy spells, skills, and summons"],
];

function currentFile() {
  return window.location.pathname.split("/").pop() || "index.html";
}

function setupSearch() {
  const input = document.querySelector("[data-search]");
  const results = document.querySelector("[data-search-results]");
  const resultList = document.querySelector("[data-search-list]");
  if (!input || !results || !resultList) return;

  input.setAttribute("aria-label", "Search player guides");
  input.setAttribute("type", "search");
  input.setAttribute("aria-controls", "guide-search-results");
  results.id = "guide-search-results";
  results.setAttribute("aria-live", "polite");
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      input.value = "";
      input.dispatchEvent(new Event("input"));
    } else if (event.key === "ArrowDown" && resultList.querySelector("a")) {
      event.preventDefault();
      resultList.querySelector("a").focus();
    }
  });
  input.addEventListener("input", () => {
    const term = input.value.trim().toLowerCase();
    resultList.replaceChildren();
    if (term.length < 2) {
      results.classList.remove("visible");
      return;
    }
    const words = term.split(/\s+/);
    const matches = pages.filter((page) => words.every((word) => page.join(" ").toLowerCase().includes(word)));
    matches.forEach(([href, title, summary]) => {
      const link = document.createElement("a");
      link.className = "search-result";
      link.href = href;
      const heading = document.createElement("strong");
      heading.textContent = title;
      const description = document.createElement("span");
      description.textContent = summary;
      link.append(heading, description);
      resultList.append(link);
    });
    if (!matches.length) {
      const empty = document.createElement("p");
      empty.className = "search-empty";
      empty.textContent = "No matching guides. Try a broader topic such as skills, crafting, rifts or housing.";
      resultList.append(empty);
    }
    results.classList.add("visible");
  });
}

function disclosure(label, className) {
  const details = document.createElement("details");
  details.className = className;
  const summary = document.createElement("summary");
  summary.textContent = label;
  details.append(summary);
  return details;
}

function setupNavigation() {
  const sidebar = document.querySelector(".sidebar");
  const nav = sidebar?.querySelector(".nav-panel");
  if (!nav) return;
  const reference = nav.querySelector('[data-nav][href$="official-data.html"]');
  if (reference) {
    reference.textContent = "Live Gameplay Reference";
    const map = document.createElement("a");
    map.dataset.nav = "";
    map.href = new URL("../interactive-map.html", SITE_SCRIPT_URL).href;
    map.textContent = "Interactive Map";
    reference.after(map);
  }
  const current = currentFile();
  const active = Array.from(nav.querySelectorAll("[data-nav]"))
    .find((link) => new URL(link.href).pathname.split("/").pop() === current);
  if (active) {
    active.classList.add("active");
    active.setAttribute("aria-current", "page");
  }
  nav.querySelectorAll(".nav-group").forEach((group) => {
    const heading = group.querySelector("h3");
    if (!heading) return;
    const section = disclosure(heading.textContent, "nav-group");
    section.open = Boolean(active && group.contains(active));
    section.append(...group.querySelectorAll("a"));
    group.replaceWith(section);
  });
  const menu = disclosure("Browse guides", "mobile-guide-menu");
  nav.before(menu);
  menu.append(nav);
  const narrow = matchMedia("(max-width: 820px)");
  function relocateNavigation() {
    if (narrow.matches) menu.append(nav);
    else menu.after(nav);
  }
  narrow.addEventListener("change", relocateNavigation);
  relocateNavigation();

  const brand = document.querySelector(".brand");
  if (brand) {
    const home = document.createElement("a");
    home.className = "brand-home";
    home.href = new URL("../", SITE_SCRIPT_URL).href;
    home.append(...brand.childNodes);
    brand.append(home);
  }
}

function setupGuideOutline() {
  const article = document.querySelector(".content > .article");
  if (!article) return;
  const title = article.querySelector(":scope > h2");
  const headings = Array.from(article.querySelectorAll(":scope > h3"));
  if (!title || headings.length < 3 || article.querySelector("[data-catalog-card], #catalog-filter")) return;
  const outline = disclosure("On this page", "guide-outline");
  const links = document.createElement("ul");
  for (const [index, heading] of headings.entries()) {
    if (!heading.id) {
      const slug = heading.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      heading.id = slug && !document.getElementById(slug) ? slug : "guide-section-" + (index + 1);
    }
    const link = document.createElement("a");
    link.href = "#" + heading.id;
    link.textContent = heading.textContent;
    const item = document.createElement("li");
    item.append(link);
    links.append(item);
  }
  outline.append(links);
  outline.open = !matchMedia("(max-width: 620px)").matches;
  const lead = article.querySelector(":scope > .lead");
  (lead || title).after(outline);
  if (location.hash && document.getElementById(location.hash.slice(1))) {
    document.getElementById(location.hash.slice(1)).scrollIntoView({ behavior: "instant" });
  }
}

const SITE_SCRIPT_URL = document.currentScript.src;

document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  setupSearch();
  setupGuideOutline();
});

(() => {
  const widget = document.createElement("script");
  widget.src = new URL("qa-widget.js?v=layout", SITE_SCRIPT_URL).href;
  document.head.append(widget);
})();
