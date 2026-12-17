"use strict";

const get = id => document.getElementById(id);
const radians = Math.PI / 180;
const clamp = (n, low, high) => Math.max(low, Math.min(n, high));
const is3D = new URLSearchParams(location.search).get("view") === "3d";
const scene = get("scene");
const ctx = scene.getContext("2d");
const texture = document.createElement("canvas");
const globeFace = document.createElement("canvas");
const ocean = "#477e80";
const gold = "#ffcb74";
let pixels, stops, selected, width, height, yaw, tilt;
let hits = [];
let drag = null;
let frame = 0;

function fieldLink(stop) {
  return "../storymap/#" + encodeURIComponent(stop.id);
}

function resetView() {
  yaw = is3D ? -9 : Number(selected.longitude);
  tilt = is3D ? 43 : Number(selected.latitude);
  renderSoon();
}

function selectCity(stop, center, updateHash) {
  selected = stop;
  const hash = "#" + encodeURIComponent(stop.id);
  if (updateHash && location.hash !== hash) history.pushState(null, "", hash);
  get("city").value = stop.id;
  get("place").textContent = [stop.city, stop.country, stop.project_status].filter(Boolean).join(" · ");
  get("project").textContent = stop.project;
  get("strategy").textContent = stop.strategy;
  get("milestone").textContent = stop.milestone;
  get("location-note").textContent = stop.location_note;
  get("facts").replaceChildren();
  for (const [label, value] of [["Project initiation", stop.year], ["Policy milestone", stop.policy_year], ["Study publication", stop.study_year]]) {
    const dt = document.createElement("dt"), dd = document.createElement("dd");
    dt.textContent = label;
    dd.textContent = value;
    get("facts").append(dt, dd);
  }
  get("field").href = fieldLink(stop);
  get("source").href = stop.source_url;
  get("globe-link").href = "?view=globe" + hash;
  get("space-time-link").href = "?view=3d" + hash;
  if (center && !is3D) resetView();
  else renderSoon();
}

function renderSoon() {
  if (!frame) frame = requestAnimationFrame(render);
}

async function makeTexture() {
  texture.width = 1600;
  texture.height = 800;
  const surface = texture.getContext("2d", {willReadFrequently: true});
  surface.fillStyle = ocean;
  surface.fillRect(0, 0, texture.width, texture.height);
  const earth = new Image();
  earth.src = "../storymap/assets/world.svg";
  await earth.decode();
  surface.drawImage(earth, 0, 0, texture.width, texture.height);
  surface.strokeStyle = "rgba(26,57,51,.19)";
  surface.lineWidth = 1;
  surface.beginPath();
  for (let i = 1; i < 12; i++) {
    const x = texture.width * i / 12;
    surface.moveTo(x, 0); surface.lineTo(x, texture.height);
  }
  for (let j = 1; j < 6; j++) {
    const y = texture.height * j / 6;
    surface.moveTo(0, y); surface.lineTo(texture.width, y);
  }
  surface.stroke();
  if (!is3D) pixels = surface.getImageData(0, 0, texture.width, texture.height).data;
}

function line(x1, y1, x2, y2, color, strokeWidth = 1) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = color; ctx.lineWidth = strokeWidth; ctx.stroke();
}

function pin(stop, x, y) {
  const active = stop === selected;
  ctx.beginPath(); ctx.arc(x, y, active ? 6.8 : 4.4, 0, 2 * Math.PI);
  ctx.fillStyle = active ? gold : "#fcfff1";
  ctx.fill(); ctx.strokeStyle = "#1b4643"; ctx.lineWidth = 1.7; ctx.stroke();
  hits.push({stop, x, y});
}

function labelCity(x, y, label = selected.city) {
  ctx.font = "600 13px Segoe UI, sans-serif";
  const labelWidth = ctx.measureText(label).width + 14;
  const left = clamp(x + 9, 2, width - labelWidth - 2);
  const top = clamp(y - 25, 2, height - 23);
  ctx.fillStyle = "#183e39"; ctx.fillRect(left, top, labelWidth, 21);
  ctx.fillStyle = "#ffde9f"; ctx.fillText(label, left + 7, top + 15);
}

function drawGlobe() {
  const radius = Math.min(width, height) * .445;
  const cx = width / 2, cy = height / 2;
  const sinLat = Math.sin(tilt * radians), cosLat = Math.cos(tilt * radians);
  // Inverse orthographic projection samples only the visible half of the sphere.
  const size = Math.min(drag ? 290 : 680, Math.round(2 * radius * devicePixelRatio));
  if (globeFace.width !== size || globeFace.height !== size) globeFace.width = globeFace.height = size;
  const surface = globeFace.getContext("2d");
  const image = surface.createImageData(size, size);
  const target = image.data;
  const centerLon = yaw * radians;
  for (let row = 0; row < size; row++) {
    const up = 1 - (row + .5) * 2 / size;
    for (let col = 0; col < size; col++) {
      const right = (col + .5) * 2 / size - 1;
      const depth2 = 1 - right * right - up * up;
      if (depth2 < 0) continue;
      const front = Math.sqrt(depth2);
      const lat = Math.asin(clamp(up * cosLat + front * sinLat, -1, 1));
      const lon = centerLon + Math.atan2(right, front * cosLat - up * sinLat);
      const tx = Math.floor(((lon / (2 * Math.PI) + 1.5) % 1) * texture.width);
      const ty = clamp(Math.floor((.5 - lat / Math.PI) * texture.height), 0, texture.height - 1);
      const src = 4 * (ty * texture.width + tx), dest = 4 * (row * size + col);
      const shade = .80 + .18 * front + .07 * up - .07 * right;
      for (let c = 0; c < 3; c++) target[dest + c] = pixels[src + c] * shade;
      target[dest + 3] = 255;
    }
  }
  surface.putImageData(image, 0, 0);
  ctx.drawImage(globeFace, cx - radius, cy - radius, 2 * radius, 2 * radius);
  ctx.beginPath(); ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
  ctx.strokeStyle = "#adcbb5"; ctx.lineWidth = 1; ctx.stroke();
  for (const stop of [...stops.filter(s => s !== selected), selected]) {
    const lon = (stop.longitude - yaw) * radians, lat = stop.latitude * radians;
    const cosB = Math.cos(lat), sinB = Math.sin(lat), meridian = cosB * Math.cos(lon);
    if (sinB * sinLat + meridian * cosLat < 0) continue;
    const x = cx + radius * cosB * Math.sin(lon);
    const y = cy - radius * (sinB * cosLat - meridian * sinLat);
    pin(stop, x, y);
    if (stop === selected) labelCity(x, y);
  }
}

function drawSpaceTime() {
  const key = get("time").value;
  const years = stops.map(stop => Number(stop[key]));
  const base = Math.floor(Math.min(...years) / 10) * 10;
  const ceiling = Math.max(base + 10, Math.ceil(Math.max(...years) / 10) * 10);
  const vertical = year => .65 * (year - base) / (ceiling - base);
  const sinY = Math.sin(yaw * radians), cosY = Math.cos(yaw * radians);
  const sinT = Math.sin(tilt * radians), cosT = Math.cos(tilt * radians);
  // Orthographic camera looking down on longitude, latitude and milestone year.
  const project = (east, north, z) => [
    east * cosY - north * sinY,
    -(east * sinY + north * cosY) * sinT - z * cosT
  ];
  const corners = [[-1,-.5], [-1,.5], [1,.5], [1,-.5]];
  const bounds = corners.flatMap(([x,y]) => [project(x,y,0), project(x,y,.65)]);
  const xs = bounds.map(p => p[0]), ys = bounds.map(p => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const scale = Math.min((width - 64) / (maxX - minX), (height - 48) / (maxY - minY));
  const screen = (x,y,z) => {
    const [px,py] = project(x,y,z);
    return [width/2 + (px - (minX + maxX)/2)*scale, height/2 + (py - (minY + maxY)/2)*scale];
  };
  const tl = screen(-1,.5,0), tr = screen(1,.5,0), bl = screen(-1,-.5,0);
  ctx.save();
  ctx.transform((tr[0]-tl[0])/texture.width, (tr[1]-tl[1])/texture.width,
    (bl[0]-tl[0])/texture.height, (bl[1]-tl[1])/texture.height, tl[0], tl[1]);
  ctx.drawImage(texture, 0, 0);
  ctx.restore();
  const left = corners.reduce((a,b) => screen(...a,0)[0] < screen(...b,0)[0] ? a : b);
  line(...screen(...left,0), ...screen(...left,.65), "#f3d4a1");
  ctx.font = "11px Segoe UI, sans-serif"; ctx.textAlign = "right";
  for (let year = base; year <= ceiling; year += 10) {
    const [x,y] = screen(...left,vertical(year));
    line(x-3,y,x+3,y,"#f3d4a1");
    ctx.fillStyle = "#ffdeaa"; ctx.fillText(String(year),x-4,y+4);
  }
  ctx.textAlign = "left";
  const depth = stop => stop.longitude * sinY + stop.latitude * cosY;
  const drawOrder = [...stops].sort((a,b) => depth(b) - depth(a));
  for (const stop of drawOrder) {
    const x = stop.longitude / 180, y = stop.latitude / 180;
    const floor = screen(x,y,0), head = screen(x,y,vertical(stop[key]));
    line(...floor,...head,stop === selected ? "#ffac32" : "#779d86",stop === selected ? 3.5 : 1.7);
    pin(stop, ...head);
  }
  const point = hits.find(point => point.stop === selected);
  labelCity(point.x,point.y,selected.city + " · " + selected[key]);
}

function render() {
  frame = 0;
  if (!selected || !texture.width || (!is3D && !pixels)) return;
  width = scene.clientWidth; height = scene.clientHeight;
  if (!width || !height) return;
  const dpr = Math.min(devicePixelRatio, 2);
  const w = Math.round(width * dpr), h = Math.round(height * dpr);
  if (scene.width !== w || scene.height !== h) { scene.width = w; scene.height = h; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0,0,width,height);
  hits = [];
  if (is3D) drawSpaceTime();
  else drawGlobe();
}

function turn(horizontal, vertical) {
  yaw = ((yaw + horizontal + 180) % 360 + 360) % 360 - 180;
  tilt = clamp(tilt + vertical, is3D ? 20 : -85, is3D ? 70 : 85);
  renderSoon();
}

function control(action) {
  if (action === "reset") return resetView();
  const [x,y] = {left:[-15,0], right:[15,0], up:[0,10], down:[0,-10]}[action];
  turn(x,y);
}

function enableControls() {
  get("city").addEventListener("change", () => selectCity(stops.find(s => s.id === get("city").value), true, true));
  get("time").addEventListener("change", renderSoon);
  document.querySelector(".toolbar").addEventListener("click", event => {
    const button = event.target.closest("[data-control]");
    if (button) control(button.dataset.control);
  });
  scene.addEventListener("keydown", event => {
    const action = {ArrowLeft:"left", ArrowRight:"right", ArrowUp:"up", ArrowDown:"down", Home:"reset"}[event.key];
    if (action) { event.preventDefault(); control(action); }
  });
  scene.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = {x:event.clientX, y:event.clientY, lastX:event.clientX, lastY:event.clientY, moved:false};
    scene.setPointerCapture(event.pointerId);
  });
  scene.addEventListener("pointermove", event => {
    if (!drag || !event.isPrimary) return;
    if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 4) drag.moved = true;
    if (drag.moved) turn((drag.lastX - event.clientX)*.38, (event.clientY - drag.lastY)*.35);
    drag.lastX = event.clientX; drag.lastY = event.clientY;
  });
  scene.addEventListener("pointerup", event => {
    if (!drag || !event.isPrimary) return;
    if (!drag.moved) {
      const rect = scene.getBoundingClientRect();
      const x = event.clientX - rect.left, y = event.clientY - rect.top;
      const candidates = hits.map(point => ({stop:point.stop, distance:Math.hypot(x-point.x,y-point.y)}));
      const nearest = candidates.sort((a,b) => a.distance - b.distance)[0];
      if (nearest && nearest.distance <= 14) selectCity(nearest.stop,false,true);
    }
    drag = null;
    renderSoon();
  });
  scene.addEventListener("pointercancel", () => { drag = null; renderSoon(); });
  window.addEventListener("hashchange", () => selectCity(cityFromURL(),true,false));
  new ResizeObserver(renderSoon).observe(scene);
}

function cityFromURL() {
  return stops.find(stop => stop.id === location.hash.slice(1)) || stops[0];
}

async function start() {
  get("status").textContent = "Loading the atlas…";
  const title = is3D ? "3D map of adaptation dates" : "Sponge city globe";
  get("title").textContent = title;
  document.title = title + " · Sponge Cities";
  get(is3D ? "space-time-link" : "globe-link").setAttribute("aria-current","page");
  if (is3D) {
    get("intro").textContent = "Each line rises from a city on a flat world map. Its height shows the milestone year on the gold axis. A higher point means a later date.";
    get("height-control").hidden = false;
    scene.setAttribute("aria-label","Rotatable 3D map of city locations and milestone years");
  }
  const response = await fetch("./stops.json");
  if (!response.ok) throw new Error("City data unavailable");
  stops = await response.json();
  if (!stops.length) throw new Error("City data unavailable");
  for (const stop of [...stops].sort((a,b) => a.city.localeCompare(b.city))) {
    get("city").add(new Option(stop.city + " · " + stop.country,stop.id));
    const row = document.createElement("tr"), name = document.createElement("th"), link = document.createElement("a");
    link.href = fieldLink(stop); link.textContent = stop.city + " · " + stop.project;
    name.scope = "row"; name.append(link); row.append(name);
    for (const value of [Number(stop.latitude).toFixed(3),Number(stop.longitude).toFixed(3),stop.year,stop.policy_year,stop.study_year]) {
      const td = document.createElement("td"); td.textContent = value; row.append(td);
    }
    get("rows").append(row);
  }
  get("city-table").hidden = false;
  await makeTexture();
  get("explorer").hidden = false;
  get("status").hidden = true;
  selectCity(cityFromURL(),false,false);
  resetView();
  enableControls();
}

start().catch(() => {
  get("status").textContent = "The interactive map could not load. The field atlas and downloadable records are linked below.";
});
