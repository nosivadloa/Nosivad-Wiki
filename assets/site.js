const pages = [
  ["index.html", "Knowledge Base", "Browse player guides by category"],
  ["getting-started.html", "Getting Started", "First steps, Eldeir Village, controls"],
  ["adventurer-levels.html", "Adventurer Progress", "Levels, grades, experience"],
  ["skills-stats.html", "Skills and Stats", "Skill caps, attributes, mana, Barding"],
  ["magic.html", "Magic Schools and Spellbooks", "Evocation, Warding, Conjuration, Verdancy, Necromancy, Magery, spells, summons, mounts"],
  ["armory.html", "Weapons and Abilities", "Weapon types and combat abilities"],
  ["vocation-renown.html", "Gathering and Crafting Progress", "Vocation, Insights, surveys, commissions"],
  ["professions-crafting.html", "Professions and Crafting", "Ranks, recipes, repair, enchanting"],
  ["housing-mounts.html", "Housing, Storage and Mounts", "Homes, secure storage, mounts"],
  ["adventurer-npcs.html", "Adventurer Companions", "Travelers, contracts, companion controls"],
  ["rifts.html", "Planar Rifts", "Scrolls, anchors, rift encounters"],
  ["breach-gates.html", "Rift Breach", "The Fallen Realm and planar marks"],
  ["regional-events.html", "Regional Events", "Regional activities and rewards"],
  ["world-bosses.html", "World Bosses", "Rare boss encounters"],
  ["creatures.html", "Creatures and Enemies", "Creature ranks and mutations"],
  ["taming-pets.html", "Taming and Pets", "Pet controls, growth and storage"],
  ["loot-relics.html", "Loot and Relics", "Riftborn equipment and planar rewards"],
  ["shrines-lore.html", "Shrines and Lore", "Shrines, blessings and regional lore"],
  ["story-discovery.html", "Story and Discovery", "The Unseen Thread"],
  ["bounties.html", "Bounty Boards", "Contracts and rewards"],
  ["renown-bards.html", "Renown and Bards", "Regional standing and music"],
  ["player-marketplace.html", "Player Marketplace", "Regional buy and sell orders"],
  ["reference.html", "Commands and Quick Reference", "Player commands and common terms"],
  ["recent-updates.html", "Recent Changes", "Player-facing changes that are live"],
  ["roadmap.html", "Roadmap", "Broad development directions"]  ["game-reference.html","Game Reference Library","Skills, spells, abilities, recipes, creatures, items, quests, maps"],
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
  input.addEventListener("input", () => {
    const term = input.value.trim().toLowerCase();
    resultList.replaceChildren();
    if (term.length < 2) {
      results.classList.remove("visible");
      return;
    }
    const matches = pages.filter((page) => page.join(" ").toLowerCase().includes(term));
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

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.getAttribute("href") === currentFile()) link.classList.add("active");
  });
  setupSearch();
});

(() => {
  const widget = document.createElement("script");
  widget.src = new URL("qa-widget.js", document.currentScript.src).href;
  document.head.append(widget);
})();
