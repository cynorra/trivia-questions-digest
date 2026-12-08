// Land borders and areas shown in the quiz tables. Build time only.
// Countries: the world-countries dataset (ODbL), the same one the tests use to check capitals.
// US states: two states are neighbours when their outlines share an arc in the Census-based us-atlas file,
// so meetings at a single point (the Four Corners diagonal) and water-only boundaries are not counted.
import { createRequire } from "node:module";
import { neighbors } from "topojson-client";
import { COUNTRIES } from "./countries.js";

const require = createRequire(import.meta.url);
const world = require("world-countries");
const us = require("us-atlas/states-10m.json");

const byA2 = Object.fromEntries(world.map((c) => [c.cca2, c]));
const byA3 = Object.fromEntries(world.map((c) => [c.cca3, c]));
const ourName = Object.fromEntries(COUNTRIES.map((c) => [c.a2, c.name]));
const list = new Intl.ListFormat("en-US", { type: "conjunction" });

export function countryExtra(a2) {
  const c = byA2[a2];
  const borders = (c?.borders ?? []).map((x) => ourName[byA3[x]?.cca2] ?? byA3[x]?.name.common).filter(Boolean).sort();
  return { area: c?.area ?? 0, borders };
}

const geoms = us.objects.states.geometries;
const adjacency = neighbors(geoms);
const stateNames = new Set(geoms.map((g) => g.properties.name));
export function stateNeighbours(name) {
  const i = geoms.findIndex((g) => g.properties.name === name);
  if (i < 0 || !stateNames.has(name)) return [];
  return adjacency[i].map((j) => geoms[j].properties.name).sort();
}

const km2 = (n) => `${n < 10 ? n.toLocaleString("en-US") : Math.round(n).toLocaleString("en-US")} km²`;
export const formatArea = km2;

/** Plain sentences computed from the same data as the table. */
export function countryHighlights(countries) {
  const rows = countries.map((c) => ({ name: c.name, ...countryExtra(c.a2) }));
  const bySize = [...rows].sort((a, b) => b.area - a.area);
  const most = Math.max(...rows.map((r) => r.borders.length));
  const islands = rows.filter((r) => r.borders.length === 0).map((r) => r.name);
  const single = rows.filter((r) => r.borders.length === 1).map((r) => `${r.name} (${r.borders[0]})`);
  const out = [
    `Largest by area: ${list.format(bySize.slice(0, 3).map((r) => `${r.name} (${km2(r.area)})`))}.`,
    `Smallest by area: ${list.format(bySize.slice(-3).reverse().map((r) => `${r.name} (${km2(r.area)})`))}. These are the easiest to miss on the map, so learn what surrounds them.`,
  ];
  if (most >= 3) out.push(`Most land neighbors: ${list.format(rows.filter((r) => r.borders.length === most).map((r) => r.name))}, with ${most}. A country like this is a good anchor: place it first, then work around its borders.`);
  if (single.length) out.push(`Only one land neighbor: ${list.format(single)}.`);
  if (islands.length) out.push(`No land border at all (${islands.length}): ${list.format(islands)}.`);
  return out;
}

export function stateHighlights(names) {
  const rows = names.map((n) => ({ name: n, borders: stateNeighbours(n) }));
  const most = Math.max(...rows.map((r) => r.borders.length));
  const few = rows.filter((r) => r.borders.length <= 1);
  const inside = rows.filter((r) => r.borders.length && r.borders.every((b) => names.includes(b))).map((r) => r.name);
  const out = [`Most neighbors: ${list.format(rows.filter((r) => r.borders.length === most).map((r) => r.name))}, touching ${most} states. Start there and name the states around it.`];
  if (few.length) out.push(`One neighbor or none: ${list.format(few.map((r) => (r.borders.length ? `${r.name} (only ${r.borders[0]})` : `${r.name} (no land border with another state)`)))}.`);
  if (inside.length && inside.length < names.length) out.push(`Surrounded only by other states in this quiz (apart from coasts and national borders): ${list.format(inside)}.`);
  return out;
}
