"use strict";

// The HTML field notes are the source for the timeline, map and research panels.
const stops = Array.from(document.querySelectorAll(".stop"));
for (const stop of stops) stop.dataset.policyYear = stop.querySelector(".policy-date strong").textContent;
const byId = new Map(stops.map(stop => [stop.id, stop]));
const initialCityLink = byId.has(location.hash.slice(1)) ? location.hash : "";
const get = id => document.getElementById(id);
const modes = ["References", "Map", "Images", "Videos", "Data", "Figures", "Investment"];
const ns = "http://www.w3.org/2000/svg";
let ordered = [];
let active;
const requestedView = new URLSearchParams(location.search).get("view");
const launchMode = ["Map", "Figures"].find(name => name.toLowerCase() === requestedView);
let mode = launchMode || "References";
let zoom = 0;
let mapCenter = null;
const worldView = {x: 30, y: 12, width: 1055, height: 400};
const map = get("world-map");
const mapStage = get("map-stage");

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

function link(title, url) {
  const node = element("a", "", title);
  node.href = url;
  return node;
}

function svgNode(tag, attributes) {
  const node = document.createElementNS(ns, tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  return node;
}

function icon(id) {
  const svg = svgNode("svg", {"aria-hidden": "true", focusable: "false"});
  svg.append(svgNode("use", {href: "#" + id}));
  return svg;
}

function sortStops() {
  const key = get("order").value;
  document.body.classList.toggle("policy-order", key === "policyYear");
  document.body.classList.toggle("study-order", key === "studyYear");
  ordered = [...stops].sort((a, b) => a.dataset[key] - b.dataset[key] ||
    a.dataset.year - b.dataset.year || a.dataset.city.localeCompare(b.dataset.city, "en"));
  const entries = ordered.map(stop => {
    const a = link("", "#" + stop.id);
    a.dataset.stopLink = stop.id;
    a.className = "timeline-link";
    const city = element("strong", "timeline-city", stop.dataset.city);
    if (stop.dataset.projectStatus) city.append(element("span", "timeline-status", stop.dataset.projectStatus));
    a.append(element("span", "timeline-year", stop.dataset[key]), city,
      element("span", "timeline-project", stop.querySelector("h2").textContent));
    const milestones = {year: stop.dataset.milestone, policyYear: stop.querySelector(".policy-date").textContent,
      studyYear: stop.querySelector(".study-date").textContent};
    a.title = milestones[key];
    return a;
  });
  const rail = get("timeline");
  rail.setAttribute("aria-label", "Sponge city timeline, ordered by " + get("order").selectedOptions[0].textContent.toLowerCase());
  rail.replaceChildren(...entries);
}

function centerTimelineStop(selected) {
  if (!selected) return;
  const rail = get("timeline");
  const offset = selected.getBoundingClientRect().left - rail.getBoundingClientRect().left;
  rail.scrollLeft += offset - (rail.clientWidth - selected.offsetWidth) / 2;
}

function point(stop) {
  return [(Number(stop.dataset.lon) + 180) * 1000 / 360, (90 - Number(stop.dataset.lat)) * 500 / 180];
}

function markerCallouts(visible, markerScale) {
  const pins = visible.map(stop => {
    const [x, y] = point(stop);
    return {stop, x: x / markerScale, y: y / markerScale, dx: 0, dy: 0};
  });
  // Leave room for edge labels while neighbouring pins move apart on small screens.
  const rightEdge = (worldView.x + worldView.width) / markerScale - 32;
  // A shift can bring a third pin closer. Recheck pairs in screen pixels.
  for (let pass = 0; pass < 12; pass++) {
    let moved = false;
    for (let i = 0; i < pins.length; i++) {
      const a = pins[i];
      for (let j = i + 1; j < pins.length; j++) {
        const b = pins[j];
        const dx = (a.x + a.dx) - (b.x + b.dx), dy = (a.y + a.dy) - (b.y + b.dy);
        const distance = Math.hypot(dx, dy);
        if (distance >= 45.9) continue;
        const shift = (46 - distance) / 2;
        const sx = distance ? shift * dx / distance : shift, sy = distance ? shift * dy / distance : 0;
        a.dx += sx;
        a.dy += sy;
        b.dx -= sx;
        b.dy -= sy;
        moved = true;
      }
    }
    if (!zoom) {
      for (const pin of pins) {
        if (pin.x + pin.dx <= rightEdge) continue;
        pin.dx = rightEdge - pin.x;
        moved = true;
      }
    }
    if (!moved) break;
  }
  const offsets = new Map();
  for (const pin of pins) {
    if (pin.dx || pin.dy) offsets.set(pin.stop, {x: pin.dx, y: pin.dy, labelY: pin.dy <= 0 ? -22 : 22});
  }
  return offsets;
}

function positionMap(cx, cy) {
  const w = worldView.width / 2 ** zoom, h = worldView.height / 2 ** zoom;
  const east = worldView.x + worldView.width;
  const x = zoom ? Math.max(0, Math.min(east - w, cx - w / 2)) : worldView.x;
  const y = zoom ? Math.max(0, Math.min(500 - h, cy - h / 2)) : worldView.y;
  mapCenter = zoom ? [x + w / 2, y + h / 2] : null;
  map.setAttribute("viewBox", [x, y, w, h].join(" "));
  const atEdge = {west: x === 0, north: y === 0, east: x + w >= east, south: y + h >= 500};
  for (const button of get("map-pan").children) button.disabled = atEdge[button.dataset.pan];
}

function drawMap() {
  positionMap(...(mapCenter || point(active)));
  const {width: w, height: h} = map.viewBox.baseVal;
  const bounds = mapStage.getBoundingClientRect();
  const pixelsPerUnit = Math.min(bounds.width / w, bounds.height / h);
  const markerScale = pixelsPerUnit > 0 ? 1 / pixelsPerUnit : 1 / 2 ** zoom;
  map.classList.toggle("can-pan", zoom > 0);
  get("map-pan").hidden = zoom === 0;
  get("zoom-in").disabled = zoom === 2;
  get("zoom-out").disabled = zoom === 0;
  get("fit").disabled = zoom === 0;
  get("map-scale").textContent = ["World overview", "Regional locator", "Regional detail"][zoom];
  const key = get("order").value;
  const year = active.dataset[key];
  get("year-label").textContent = "Through " + year;
  const visible = ordered.filter(stop => !get("through-year").checked || Number(stop.dataset[key]) <= Number(year));
  const callouts = markerCallouts(visible, markerScale);
  get("markers").replaceChildren(...visible.map(stop => {
    const [px, py] = point(stop);
    const group = svgNode("g", {transform: "translate(" + px + " " + py + ") scale(" + markerScale + ")"});
    const a = svgNode("a", {href: "#" + stop.id, "data-stop-link": stop.id, class: "marker", "aria-label": "Select " + stop.dataset.city});
    const offset = callouts.get(stop);
    if (offset) {
      const leader = svgNode("g", {class: "marker-leader", "aria-hidden": "true"});
      leader.append(svgNode("line", {x1: 0, y1: 0, x2: offset.x, y2: offset.y}), svgNode("circle", {r: 1.8}));
      group.append(leader);
      a.classList.add("callout");
      a.setAttribute("transform", "translate(" + offset.x + " " + offset.y + ")");
    }
    if (stop === active) a.setAttribute("aria-current", "location");
    const number = svgNode("text", {y: .5});
    number.textContent = ordered.indexOf(stop) + 1;
    const name = svgNode("text", {class: "city-label", y: offset ? offset.labelY : 24});
    name.textContent = stop.dataset.city;
    a.append(svgNode("circle", {class: "hit", r: 18}), svgNode("circle", {class: "halo", r: 15}), svgNode("circle", {r: 9.5}), number, name);
    group.append(a);
    return group;
  }));
}

function drawLabels() {
  const places = [["NORTH AMERICA", 205, 91], ["SOUTH AMERICA", 309, 278], ["AFRICA", 553, 244],
    ["ASIA", 713, 134], ["EUROPE", 569, 77], ["AUSTRALIA", 865, 316]];
  const oceans = [["Pacific Ocean", 129, 244], ["Atlantic Ocean", 399, 200], ["Indian Ocean", 698, 309]];
  for (const [name, x, y] of [...places, ...oceans]) {
    const t = svgNode("text", {x, y, class: name.endsWith("Ocean") ? "ocean-label" : "place-label"});
    t.textContent = name;
    get("labels").append(t);
  }
}

function setMapZoom(next, anchor) {
  const level = Math.max(0, Math.min(2, next));
  if (zoom === level) return;
  if (anchor) {
    const box = map.viewBox.baseVal;
    const ratio = 2 ** (zoom - level);
    mapCenter = [anchor.x + (box.x + box.width / 2 - anchor.x) * ratio,
      anchor.y + (box.y + box.height / 2 - anchor.y) * ratio];
  } else if (level > zoom && mapCenter) {
    const [x, y] = point(active);
    const box = map.viewBox.baseVal;
    // Keep the selected city in view when a previous zoom reached the map edge.
    if (x >= box.x && x <= box.x + box.width && y >= box.y && y <= box.y + box.height) {
      mapCenter = [x, y];
    }
  }
  zoom = level;
  drawMap();
}

function panMap(direction) {
  if (!zoom) return;
  const box = map.viewBox.baseVal;
  const steps = {west: [-box.width / 4, 0], east: [box.width / 4, 0],
    north: [0, -box.height / 4], south: [0, box.height / 4]};
  const [dx, dy] = steps[direction];
  positionMap(mapCenter[0] + dx, mapCenter[1] + dy);
}

function enableMapControls() {
  get("zoom-in").addEventListener("click", () => setMapZoom(zoom + 1));
  get("zoom-out").addEventListener("click", () => setMapZoom(zoom - 1));
  get("fit").addEventListener("click", () => setMapZoom(0));
  for (const button of get("map-pan").children) {
    button.addEventListener("click", () => panMap(button.dataset.pan));
  }
  map.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const direction = {ArrowLeft: "west", ArrowRight: "east", ArrowUp: "north", ArrowDown: "south"}[event.key];
    if (direction && zoom) panMap(direction);
    else if (event.key === "+" || event.key === "=") setMapZoom(zoom + 1);
    else if (event.key === "-") setMapZoom(zoom - 1);
    else if (event.key === "Home") setMapZoom(0);
    else return;
    event.preventDefault();
    map.focus({preventScroll: true});
  });
  map.addEventListener("focusin", event => {
    const marker = event.target.closest(".marker");
    if (!marker || !zoom) return;
    const [x, y] = point(byId.get(marker.dataset.stopLink));
    const box = map.viewBox.baseVal;
    if (x < box.x || x > box.x + box.width || y < box.y || y > box.y + box.height) positionMap(x, y);
  });

  let drag = null;
  let suppressClick = false;
  map.addEventListener("dragstart", event => event.preventDefault());
  map.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    drag = {id: event.pointerId, x: event.clientX, y: event.clientY, center: mapCenter,
      scale: map.getScreenCTM().a};
  });
  window.addEventListener("pointermove", event => {
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (!suppressClick && Math.hypot(dx, dy) < 5) return;
    if (!suppressClick && event.pointerType === "touch" && document.fullscreenElement !== mapStage && Math.abs(dy) > Math.abs(dx)) {
      drag = null;
      return;
    }
    if (!suppressClick && drag.center) {
      map.setPointerCapture(event.pointerId);
      map.classList.add("dragging");
    }
    suppressClick = true;
    if (drag.center) positionMap(drag.center[0] - dx / drag.scale, drag.center[1] - dy / drag.scale);
  });
  function endDrag(event) {
    if (!drag || event.pointerId !== drag.id) return;
    if (map.hasPointerCapture(drag.id)) map.releasePointerCapture(drag.id);
    map.classList.remove("dragging");
    drag = null;
  }
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);
  map.addEventListener("click", event => {
    if (!suppressClick || event.detail === 0) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);
  let lastWheelZoom = -Infinity;
  map.addEventListener("wheel", event => {
    if (!event.ctrlKey && !event.metaKey && document.fullscreenElement !== mapStage) return;
    if (!event.deltaY) return;
    event.preventDefault();
    if (event.timeStamp - lastWheelZoom < 160) return;
    lastWheelZoom = event.timeStamp;
    const anchor = new DOMPoint(event.clientX, event.clientY).matrixTransform(map.getScreenCTM().inverse());
    setMapZoom(zoom - Math.sign(event.deltaY), anchor);
  }, {passive: false});

  const fullscreen = get("map-fullscreen");
  if (document.fullscreenEnabled && mapStage.requestFullscreen) {
    fullscreen.hidden = false;
    fullscreen.addEventListener("click", async () => {
      try {
        if (document.fullscreenElement === mapStage) await document.exitFullscreen();
        else await mapStage.requestFullscreen();
      } catch {
        get("announcement").textContent = "The browser could not change the full-screen map view.";
      }
    });
    document.addEventListener("fullscreenchange", () => {
      const label = document.fullscreenElement === mapStage ? "Exit full screen" : "Enter full screen";
      fullscreen.setAttribute("aria-label", label);
      fullscreen.title = label;
    });
  }
}

function createTabs() {
  for (const label of modes) {
    const id = label.toLowerCase();
    const button = element("button", "tab");
    button.type = "button";
    button.id = "tab-" + id;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", id + "-panel");
    button.append(icon(id === "investment" ? "figures-icon" : id + "-icon"), label);
    if (["References", "Images", "Videos", "Figures"].includes(label)) {
      const count = element("small", "tab-count");
      count.setAttribute("aria-hidden", "true");
      button.append(count);
    }
    button.addEventListener("click", () => selectMode(label));
    get("tabs").append(button);
    if (label === "Map") continue;
    const panel = element("section", "panel");
    panel.id = id + "-panel";
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", button.id);
    panel.tabIndex = 0;
    get("resource-panels").append(panel);
  }
  get("tabs").addEventListener("keydown", event => {
    const index = modes.indexOf(mode);
    const move = {ArrowLeft: (index + modes.length - 1) % modes.length, ArrowRight: (index + 1) % modes.length,
      Home: 0, End: modes.length - 1};
    if (!(event.key in move)) return;
    event.preventDefault();
    selectMode(modes[move[event.key]]);
    get("tab-" + mode.toLowerCase()).focus();
  });
}

function selectMode(value) {
  if (mode === "Videos" && value !== "Videos") get("videos-panel").replaceChildren();
  mode = value;
  for (const name of modes) {
    const selected = mode === name;
    const id = name.toLowerCase();
    const button = get("tab-" + id);
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
    get(id + "-panel").hidden = !selected;
  }
  if (mode !== "Map") renderPanel(get(mode.toLowerCase() + "-panel"));
}

function facts(pairs) {
  const dl = element("dl", "facts");
  for (const [key, value] of pairs) dl.append(element("dt", "", key), element("dd", "", value));
  return dl;
}

function formatCoordinates(stop) {
  const {lat, lon} = stop.dataset;
  return Math.abs(lat).toFixed(3) + "° " + (lat < 0 ? "S" : "N") + ", " +
    Math.abs(lon).toFixed(3) + "° " + (lon < 0 ? "W" : "E");
}

function resourceList(items, showPlayers = false) {
  const ul = element("ul", "resource-links");
  for (const item of items) {
    const li = element("li");
    li.append(link(item.title + " ↗", item.url), element("p", "", item.publisher));
    if (showPlayers && (location.protocol === "https:" || location.protocol === "http:")) {
      const url = new URL(item.url);
      const id = url.searchParams.get("v");
      if (url.hostname === "www.youtube.com" && url.pathname === "/watch" && /^[\w-]{11}$/.test(id)) {
        const play = element("button", "play-film", "Play here");
        play.type = "button";
        play.setAttribute("aria-label", "Play " + item.title + " in the viewer");
        play.addEventListener("click", () => {
          const frame = element("iframe", "film-player");
          frame.title = item.title;
          frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
          frame.allowFullscreen = true;
          frame.referrerPolicy = "strict-origin-when-cross-origin";
          frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1";
          play.replaceWith(frame);
          frame.focus({preventScroll: true});
        });
        li.append(play);
      }
    }
    ul.append(li);
  }
  return ul;
}

function renderPanel(panel) {
  const d = active.dataset;
  const r = stopResources[active.id];
  const title = {References:"Research & sources", Data:"Site & water data", Images:"Site images",
    Videos:"Project films", Figures:"Research figures", Investment:"Investment & GDP"};
  panel.replaceChildren(element("span", "panel-kicker", d.city + " / " + d.strategy), element("h2", "", title[mode]));
  if (mode === "References") {
    panel.append(active.querySelector(".sources").cloneNode(true), link("Full literature review ↗", "../REFERENCES.md"));
  } else if (mode === "Data") {
    panel.append(facts([["Project milestone", d.year + " · " + d.milestone],
      [d.studyType || "Research publication", d.studyLabel ? d.studyYear + " · " + d.studyLabel : d.studyYear],
      ["Map location", formatCoordinates(active)], ["Point represents", d.location]]), link("Project date source ↗", d.dateSource),
      element("h3", "", "Policy milestone"), active.querySelector(".policy-date").cloneNode(true),
      element("h3", "", r.gauge.title), element("p", "", r.gauge.text), link("Open source record ↗", r.gauge.url));
    if (r.gauge.download) {
      const row = element("p");
      row.append(link(r.gauge.download.title + " ↗", r.gauge.download.url));
      panel.append(row);
    }
    if (r.datasets?.length) panel.append(element("h3", "", "Datasets and models"), resourceList(r.datasets));
    panel.append(element("h3", "", "Sea level, tides & terrain"), element("p", "", "Find station downloads, elevation models and tide–surge simulations, with regional sea-level scenarios for 2020–2100."),
      link("Open coastal data guide ↗", "../COASTAL_DATA.md"));
  } else if (mode === "Images") {
    const photo = active.querySelector(".photo");
    if (photo) panel.append(photo.cloneNode(true), element("p", "image-description", photo.querySelector("img").alt));
    panel.append(resourceList(r.imageLinks));
  } else if (mode === "Videos") {
    if (r.videos.length) panel.append(resourceList(r.videos, true));
    else panel.append(element("p", "", "An exact-site film has yet to be verified. The linked project imagery documents this study location."), resourceList(r.imageLinks));
  } else if (mode === "Figures") {
    const f = r.figure;
    if (f) {
      const chart = element("figure", "chart");
      chart.append(element("figcaption", "", f.title));
      for (const bar of f.bars) {
        const row = element("div", "bar-label", bar.label);
        row.append(element("strong", "", bar.value.toLocaleString("en") + " " + f.unit));
        const track = element("div", "bar-track"), fill = element("div", "bar");
        fill.style.width = 100 * bar.value / f.maximum + "%";
        track.setAttribute("aria-hidden", "true");
        track.append(fill);
        chart.append(row, track);
      }
      panel.append(chart, element("p", "", f.text), link(f.source + " ↗", f.url));
    } else {
      panel.append(element("p", "", "This stop has no prepared comparison chart. Its field note explains the study design and the evidence available."));
      panel.append(active.querySelector(".sources").cloneNode(true));
    }
  } else if (mode === "Investment") {
    const item = stopInvestment[active.id];
    panel.append(element("h3", "", item.amount), element("p", "", item.label), element("h3", "", "Share of GDP"),
      element("p", "", item.gdp), element("p", "limits", item.note), link("Source for this stop ↗", item.url),
      element("h3", "", "Comparing expenditure"), link("All stops, calculations & source notes ↗", "../INVESTMENT.md"));
  }
}

function selectStop(stop, announce = true) {
  const changed = active !== stop;
  if (changed) mapCenter = null;
  active = stop;
  const index = ordered.indexOf(stop);
  for (const item of stops) item.hidden = item !== stop;
  const controls = get("timeline").querySelectorAll("a");
  for (const a of controls) {
    const current = a.dataset.stopLink === stop.id;
    a.tabIndex = current ? 0 : -1;
    if (current) a.setAttribute("aria-current", "step");
    else a.removeAttribute("aria-current");
  }
  centerTimelineStop(controls[index]);
  get("progress").textContent = "Stop " + (index + 1) + " of " + ordered.length;
  get("previous").disabled = index === 0;
  get("next").disabled = index === ordered.length - 1;
  get("map-project").textContent = stop.querySelector("h2").textContent;
  get("map-point").textContent = stop.dataset.location + " · " + formatCoordinates(stop);
  const {lat, lon} = stop.dataset;
  get("street-map").href = "https://www.openstreetmap.org/?mlat=" + lat + "&mlon=" + lon + "#map=14/" + lat + "/" + lon;
  const resources = stopResources[stop.id];
  const counts = {
    References: stop.querySelectorAll(".sources li").length,
    Images: (stop.querySelector(".photo") ? 1 : 0) + resources.imageLinks.length,
    Videos: resources.videos.length,
    Figures: resources.figure ? 1 : 0
  };
  for (const [name, count] of Object.entries(counts)) {
    const tab = get("tab-" + name.toLowerCase());
    tab.querySelector(".tab-count").textContent = count;
    tab.setAttribute("aria-description", count + " available for " + stop.dataset.city);
  }
  drawMap();
  selectMode(mode);
  if (changed) {
    get("stories").scrollTop = 0;
    get("resource-panels").scrollTop = 0;
    get("map-panel").scrollTop = 0;
  }
  document.title = stop.dataset.city + " · Sponge Cities";
  if (announce) get("announcement").textContent = "Stop " + (index + 1) + " of " + ordered.length + ". " + stop.dataset.city + ". " + stop.querySelector("h2").textContent;
}

function visit(stop) {
  if (!stop) return;
  if (location.hash !== "#" + stop.id) history.pushState(null, "", "#" + stop.id);
  selectStop(stop);
}

document.addEventListener("click", event => {
  const anchor = event.target.closest("[data-stop-link]");
  if (!anchor || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  const wasMarker = anchor.classList.contains("marker");
  visit(byId.get(anchor.dataset.stopLink));
  if (wasMarker) get("markers").querySelector("[aria-current]").focus({preventScroll:true});
});
get("order").addEventListener("change", () => { sortStops(); selectStop(active); });
get("timeline").addEventListener("keydown", event => {
  const item = event.target.closest("a[data-stop-link]");
  if (!item || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const index = ordered.indexOf(byId.get(item.dataset.stopLink));
  const destinations = {ArrowLeft: Math.max(0, index - 1), ArrowRight: Math.min(ordered.length - 1, index + 1),
    Home: 0, End: ordered.length - 1};
  if (!(event.key in destinations)) return;
  event.preventDefault();
  visit(ordered[destinations[event.key]]);
  get("timeline").querySelector('[aria-current="step"]').focus({preventScroll: true});
});
for (const jump of document.querySelectorAll('a[href="#tour"]')) {
  jump.addEventListener("click", event => {
    event.preventDefault();
    get("tour-title").scrollIntoView({block:"start"});
    get("tour-title").focus({preventScroll:true});
  });
}
get("jump-resources").addEventListener("click", event => {
  event.preventDefault();
  get("tabs").querySelector('[aria-selected="true"]').focus({preventScroll:true});
  get("tabs").scrollIntoView({block:"start"});
});
function pageStop(direction) {
  visit(ordered[ordered.indexOf(active) + direction]);
  if (get("jump-resources").offsetHeight > 0) {
    get("tour-title").focus({preventScroll:true});
    get("tour-title").scrollIntoView({block:"start"});
  }
}
get("previous").addEventListener("click", () => pageStop(-1));
get("next").addEventListener("click", () => pageStop(1));
enableMapControls();
get("through-year").addEventListener("change", drawMap);
function restoreStop(announce) {
  const requested = byId.get(location.hash.slice(1));
  const stop = requested || (location.hash === "#tour" && active) || ordered[0];
  if (!requested && location.hash !== "#tour") history.replaceState(null, "", "#" + stop.id);
  selectStop(stop, announce);
}

window.addEventListener("hashchange", () => restoreStop(true));
// With JavaScript disabled, city fragments lead directly to their field notes.
// A direct resource link should bring its panel into view on a stacked layout.
if ((initialCityLink || launchMode) && performance.getEntriesByType("navigation")[0]?.type === "navigate") {
  window.addEventListener("pageshow", event => {
    if (event.persisted || (initialCityLink && location.hash !== initialCityLink)) return;
    requestAnimationFrame(() => {
      if (launchMode && get("jump-resources").offsetHeight) {
        const tab = get("tabs").querySelector('[aria-selected="true"]');
        tab.focus({preventScroll: true});
        tab.scrollIntoView({block: "start", inline: "nearest"});
      } else if (initialCityLink) {
        window.scrollTo({top: 0, behavior: "instant"});
      }
    });
  }, {once: true});
}

drawLabels();
sortStops();
createTabs();
document.body.classList.add("js");
restoreStop(false);
new ResizeObserver(() => centerTimelineStop(get("timeline").querySelector('[aria-current="step"]'))).observe(get("timeline"));
new ResizeObserver(() => { if (mapStage.clientWidth) drawMap(); }).observe(mapStage);
