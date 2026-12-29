// Optional offline map export. No map library, tiles or API calls are needed on the site.
// Run with Node 22.12+ after installing d3@7, topojson-client@3, topojson-simplify@3 and world-atlas@2
// with npm install --no-save. Natural Earth 1:50m, public domain, via world-atlas.
const fs = require('node:fs');
const path = require('node:path');
const d3 = require('d3');
const topo = require('topojson-client');
const {simplify, presimplify} = require('topojson-simplify');
const data = require('world-atlas/countries-50m.json');
const overview = simplify(presimplify(data), 0.017);
const britain = data.objects.countries.geometries.find(g => g.id === '826');
const campus = {
  suzhou: [120.738, 31.275], liverpool: [-2.964, 53.406],
  harvard: [-71.117, 42.377], london: [-0.134, 51.524], cambridge: [0.118, 52.205]
};

// Both the interactive labels and the map use the same projected coordinates.
function sheet(width, height, centre, scale) {
  const projection = d3.geoMercator().scale(scale).center(centre)
    .translate([width / 2, height / 2]).clipExtent([[-2, -2], [width + 2, height + 2]])
    .precision(0.1);
  const project = coords => projection(coords).map(x => +x.toFixed(2));
  return {width, height, project, plot: d3.geoPath(projection).digits(1)};
}
const world = sheet(1112, 392, [21, 44.6], 1112 * 180 / (242 * Math.PI));
const uk = sheet(264, 258, [-1.05, 54.6], 831);
const ukCities = ['liverpool', 'london', 'cambridge'];
const locations = Object.fromEntries(Object.entries(campus).map(([id, point]) =>
  [id, (ukCities.includes(id) ? uk : world).project(point)]));
const ukPoint = world.project(campus.liverpool);
const layers = {
  source: 'Natural Earth (public domain), world-atlas 2, 1:50m; D3 Mercator',
  locations, ukPoint,
  world: {
    width: world.width, height: world.height,
    land: world.plot(topo.feature(overview, overview.objects.land)),
    borders: world.plot(topo.mesh(overview, overview.objects.countries, (a, b) => a !== b)),
    asia: world.plot({type: 'LineString', coordinates: [campus.suzhou, campus.liverpool]}),
    atlantic: world.plot({type: 'LineString', coordinates: [campus.liverpool, campus.harvard]})
  },
  uk: {width: uk.width, height: uk.height, land: uk.plot(topo.feature(data, britain))}
};
fs.writeFileSync(path.join(__dirname, '../assets/education-map.json'), JSON.stringify(layers) + '\n');
