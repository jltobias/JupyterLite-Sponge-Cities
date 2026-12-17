"use strict";

// The HTML field notes are the source for the timeline, map and research panels.
const stops = Array.from(document.querySelectorAll(".stop"));
for (const stop of stops) stop.dataset.policyYear = stop.querySelector(".policy-date strong").textContent;
const byId = new Map(stops.map(stop => [stop.id, stop]));
const get = id => document.getElementById(id);
const modes = ["Map", "References", "Data", "Images", "Videos", "Figures", "Investment"];
const ns = "http://www.w3.org/2000/svg";
let ordered = [];
let active;
let mode = "Map";
let zoom = 0;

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
  ordered = [...stops].sort((a, b) => a.dataset[key] - b.dataset[key] ||
    a.dataset.year - b.dataset.year || a.dataset.city.localeCompare(b.dataset.city, "en"));
  const entries = ordered.map(stop => {
    const a = link("", "#" + stop.id);
    a.dataset.stopLink = stop.id;
    a.className = "timeline-link";
    const label = stop.dataset.projectStatus ? stop.dataset.city + " (" + stop.dataset.projectStatus + ")" : stop.dataset.city;
    a.append(element("span", "timeline-year", stop.dataset[key]), element("strong", "", label));
    const milestones = {year: stop.dataset.milestone, policyYear: stop.querySelector(".policy-date").textContent,
      studyYear: stop.dataset.studyLabel || "Selected study published"};
    a.title = milestones[key];
    return a;
  });
  get("timeline").replaceChildren(...entries);
}

function point(stop) {
  return [(Number(stop.dataset.lon) + 180) * 1000 / 360, (90 - Number(stop.dataset.lat)) * 500 / 180];
}

function markerCallouts(visible, markerScale) {
  const pins = visible.map(stop => {
    const [x, y] = point(stop);
    return {stop, x: x / markerScale, y: y / markerScale, dx: 0, dy: 0};
  });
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
    if (!moved) break;
  }
  const offsets = new Map();
  for (const pin of pins) {
    if (pin.dx || pin.dy) offsets.set(pin.stop, {x: pin.dx, y: pin.dy, labelY: pin.dy <= 0 ? -22 : 22});
  }
  return offsets;
}

function drawMap() {
  const factor = [1, 2, 4][zoom];
  const [cx, cy] = point(active);
  const w = 945 / factor, h = 400 / factor;
  const x = zoom ? Math.max(0, Math.min(1000 - w, cx - w / 2)) : 30;
  const y = zoom ? Math.max(0, Math.min(500 - h, cy - h / 2)) : 12;
  get("world-map").setAttribute("viewBox", [x, y, w, h].join(" "));
  const bounds = get("map-stage").getBoundingClientRect();
  const pixelsPerUnit = Math.min(bounds.width / w, bounds.height / h);
  const markerScale = pixelsPerUnit > 0 ? 1 / pixelsPerUnit : 1 / factor;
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

function resourceList(items) {
  const ul = element("ul", "resource-links");
  for (const item of items) {
    const li = element("li");
    li.append(link(item.title + " ↗", item.url), element("p", "", item.publisher));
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
    if (r.videos.length) panel.append(resourceList(r.videos));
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
  active = stop;
  const index = ordered.indexOf(stop);
  for (const item of stops) item.hidden = item !== stop;
  const controls = get("timeline").querySelectorAll("a");
  for (const a of controls) {
    if (a.dataset.stopLink === stop.id) a.setAttribute("aria-current", "step");
    else a.removeAttribute("aria-current");
  }
  const rail = get("timeline"), selected = controls[index];
  const shift = selected.getBoundingClientRect().left - rail.getBoundingClientRect().left;
  if (shift < 0 || shift + selected.offsetWidth > rail.clientWidth) rail.scrollLeft += shift - (rail.clientWidth - selected.offsetWidth) / 2;
  get("progress").textContent = String(index + 1).padStart(2, "0") + " / " + String(ordered.length).padStart(2, "0");
  get("previous").disabled = index === 0;
  get("next").disabled = index === ordered.length - 1;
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
for (const jump of document.querySelectorAll('a[href="#tour"]')) {
  jump.addEventListener("click", event => {
    event.preventDefault();
    get("tour-title").scrollIntoView({block:"start"});
    get("tour-title").focus({preventScroll:true});
  });
}
get("previous").addEventListener("click", () => visit(ordered[ordered.indexOf(active) - 1]));
get("next").addEventListener("click", () => visit(ordered[ordered.indexOf(active) + 1]));
get("zoom-in").addEventListener("click", () => { zoom++; drawMap(); });
get("zoom-out").addEventListener("click", () => { zoom--; drawMap(); });
get("fit").addEventListener("click", () => { zoom = 0; drawMap(); });
get("through-year").addEventListener("change", drawMap);
window.addEventListener("hashchange", () => {
  if (location.hash !== "#tour") selectStop(byId.get(location.hash.slice(1)) || ordered[0]);
});

drawLabels();
sortStops();
createTabs();
selectStop(byId.get(location.hash.slice(1)) || ordered[0], false);
document.body.classList.add("js");
new ResizeObserver(() => { if (mode === "Map") drawMap(); }).observe(get("map-stage"));
