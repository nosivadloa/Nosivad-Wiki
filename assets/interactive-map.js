async function startMap() {
  const select = document.querySelector("#map-region");
  const viewport = document.querySelector("#map-viewport");
  const image = viewport.querySelector("img");
  const zoomLabel = document.querySelector("#map-zoom");
  const markerArea = document.querySelector("#landmark-area");
  const markerSearch = document.querySelector("#landmark-search");
  const markerList = document.querySelector("#landmark-list");
  const status = document.querySelector("#landmark-status");
  let zoom = 1, x = 0, y = 0, drag;
  function draw() {
    const maxX = viewport.clientWidth * (zoom - 1) / 2;
    const maxY = viewport.clientHeight * (zoom - 1) / 2;
    x = Math.min(maxX, Math.max(-maxX, x));
    y = Math.min(maxY, Math.max(-maxY, y));
    image.style.transform = `translate(${x}px,${y}px) scale(${zoom})`;
    zoomLabel.textContent = Math.round(zoom * 100) + "%";
    viewport.dataset.zoomed = String(zoom > 1);
  }
  function changeZoom(delta) { zoom = Math.min(6, Math.max(1, zoom + delta)); draw(); }
  function reset() { zoom = 1; x = 0; y = 0; draw(); }
  document.querySelector("#map-in").addEventListener("click", () => changeZoom(.5));
  document.querySelector("#map-out").addEventListener("click", () => changeZoom(-.5));
  document.querySelector("#map-reset").addEventListener("click", reset);
  viewport.addEventListener("keydown", (event) => {
    if (event.key === "+" || event.key === "=") changeZoom(.5);
    else if (event.key === "-") changeZoom(-.5);
    else if (event.key === "Home") reset();
    else if (event.key === "ArrowLeft") x += 36;
    else if (event.key === "ArrowRight") x -= 36;
    else if (event.key === "ArrowUp") y += 36;
    else if (event.key === "ArrowDown") y -= 36;
    else return;
    event.preventDefault();
    draw();
  });
  viewport.addEventListener("pointerdown", (event) => {
    if (zoom === 1 || event.button !== 0) return;
    drag = { id: event.pointerId, startX: event.clientX - x, startY: event.clientY - y };
    viewport.setPointerCapture(event.pointerId);
  });
  viewport.addEventListener("pointermove", (event) => {
    if (drag?.id !== event.pointerId) return;
    x = event.clientX - drag.startX;
    y = event.clientY - drag.startY;
    draw();
  });
  viewport.addEventListener("lostpointercapture", () => { drag = undefined; });
  window.addEventListener("resize", draw);

  try {
    const response = await fetch("data/live/map-landmarks.json");
    if (!response.ok) throw new Error("Map data unavailable");
    const { maps, landmarks: savedLandmarks } = await response.json();
    let landmarks = savedLandmarks;
    let live = false;
    for (const name of Object.keys(maps)) select.add(new Option(name, name));
    function chooseMap() {
      image.src = "assets/maps/" + maps[select.value];
      image.alt = select.value + " region map";
      reset();
    }
    select.addEventListener("change", chooseMap);
    chooseMap();
    for (const area of [...new Set(landmarks.map((marker) => marker.area))].sort()) {
      markerArea.add(new Option(area, area));
    }
    function renderMarkers() {
      const term = markerSearch.value.trim().toLowerCase();
      const matches = landmarks.filter((marker) =>
        (!markerArea.value || marker.area === markerArea.value) &&
        (marker.name + " " + marker.area).toLowerCase().includes(term));
      const rows = matches.slice(0, 60).map((marker) => {
        const row = document.createElement("tr");
        for (const value of [marker.name, marker.area, marker.x, marker.z]) {
          const cell = document.createElement("td");
          cell.textContent = value;
          row.append(cell);
        }
        return row;
      });
      markerList.replaceChildren(...rows);
      status.textContent = matches.length ? `${matches.length} landmarks · ${live ? "Live server map" : "Published map"}${matches.length > 60 ? ". Refine your search to see more." : ""}` : "No matching landmarks.";
    }
    markerSearch.addEventListener("input", renderMarkers);
    markerArea.addEventListener("change", renderMarkers);
    renderMarkers();
    try {
      const update = await fetch("https://localai1.tail602141.ts.net/map-landmarks", { signal: AbortSignal.timeout(9000) });
      if (!update.ok) return;
      const data = await update.json();
      if (!Array.isArray(data.landmarks) || data.landmarks.length < 10) return;
      landmarks = data.landmarks;
      live = true;
      const selected = markerArea.value;
      markerArea.replaceChildren(new Option("All areas", ""));
      for (const area of [...new Set(landmarks.map((marker) => marker.area))].sort()) {
        markerArea.add(new Option(area, area));
      }
      if ([...markerArea.options].some((option) => option.value === selected)) markerArea.value = selected;
      renderMarkers();
    } catch {
      // Published landmarks are still available.
    }
  } catch {
    status.textContent = "Map details are temporarily unavailable.";
  }
}
startMap();
