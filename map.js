// ─── Dataset ─────────────────────────────────────────────────────────────────

const POINTS = [
  // Paris / Île-de-France
  { id: 1,  name: 'Tour Eiffel',            lat: 48.8584, lon: 2.2945,  cat: 'Monument',  desc: 'Symbole de Paris',               score: 100 },
  { id: 2,  name: 'Louvre',                 lat: 48.8606, lon: 2.3376,  cat: 'Musée',     desc: 'Le plus grand musée du monde',   score: 95  },
  { id: 3,  name: 'Notre-Dame',             lat: 48.8530, lon: 2.3499,  cat: 'Monument',  desc: 'Cathédrale gothique',            score: 90  },
  { id: 4,  name: 'Sacré-Cœur',             lat: 48.8867, lon: 2.3431,  cat: 'Monument',  desc: 'Basilique de Montmartre',        score: 85  },
  { id: 5,  name: 'Arc de Triomphe',        lat: 48.8738, lon: 2.2950,  cat: 'Monument',  desc: 'Mémorial historique',            score: 88  },
  { id: 6,  name: "Musée d'Orsay",          lat: 48.8600, lon: 2.3266,  cat: 'Musée',     desc: 'Art impressionniste',            score: 82  },
  { id: 7,  name: 'Versailles',             lat: 48.8049, lon: 2.1204,  cat: 'Château',   desc: 'Résidence royale',               score: 98  },
  { id: 8,  name: 'Fontainebleau',          lat: 48.4025, lon: 2.7015,  cat: 'Château',   desc: 'Forêt et château',               score: 75  },
  { id: 9,  name: 'Stade de France',        lat: 48.9244, lon: 2.3601,  cat: 'Sport',     desc: 'Stade national',                 score: 70  },
  { id: 10, name: 'Disneyland Paris',       lat: 48.8674, lon: 2.7836,  cat: 'Loisirs',   desc: "Parc d'attractions",             score: 80  },
  // Lyon
  { id: 11, name: 'Vieux Lyon',             lat: 45.7600, lon: 4.8270,  cat: 'Monument',  desc: 'Quartier Renaissance',           score: 85  },
  { id: 12, name: 'Fourvière',              lat: 45.7621, lon: 4.8222,  cat: 'Monument',  desc: 'Basilique romaine',              score: 80  },
  { id: 13, name: 'Place Bellecour',        lat: 45.7577, lon: 4.8320,  cat: 'Place',     desc: 'Grande place piétonne',         score: 72  },
  { id: 14, name: 'Musée des Confluences',  lat: 45.7334, lon: 4.8182,  cat: 'Musée',     desc: 'Science et société',             score: 78  },
  { id: 15, name: "Parc de la Tête d'Or",   lat: 45.7765, lon: 4.8554,  cat: 'Nature',    desc: 'Grand parc urbain',              score: 65  },
  // Marseille
  { id: 16, name: 'Vieux-Port',             lat: 43.2965, lon: 5.3698,  cat: 'Port',      desc: 'Port historique',                score: 85  },
  { id: 17, name: 'Notre-Dame de la Garde', lat: 43.2845, lon: 5.3713,  cat: 'Monument',  desc: 'Basilique bonne mère',           score: 82  },
  { id: 18, name: 'Calanques',              lat: 43.2142, lon: 5.4421,  cat: 'Nature',    desc: 'Parc national marin',            score: 95  },
  { id: 19, name: 'MUCEM',                  lat: 43.2966, lon: 5.3599,  cat: 'Musée',     desc: 'Cultures méditerranéennes',      score: 78  },
  { id: 20, name: "Château d'If",           lat: 43.2796, lon: 5.3251,  cat: 'Château',   desc: 'Prison île',                     score: 75  },
  // Bordeaux
  { id: 21, name: 'Place de la Bourse',     lat: 44.8413, lon: -0.5697, cat: 'Monument',  desc: "Miroir d'eau",                   score: 88  },
  { id: 22, name: 'Saint-Émilion',          lat: 44.8944, lon: -0.1556, cat: 'Vignoble',  desc: 'Village viticole',               score: 90  },
  { id: 23, name: 'Cité du Vin',            lat: 44.8627, lon: -0.5491, cat: 'Musée',     desc: 'Musée du vin',                   score: 82  },
  { id: 24, name: 'Dune du Pilat',          lat: 44.5882, lon: -1.2125, cat: 'Nature',    desc: "Grande dune d'Europe",           score: 93  },
  { id: 25, name: 'Château Margaux',        lat: 45.0393, lon: -0.6749, cat: 'Vignoble',  desc: 'Grand cru classé',               score: 88  },
  // Toulouse
  { id: 26, name: 'Capitole',               lat: 43.6047, lon: 1.4442,  cat: 'Monument',  desc: 'Hôtel de ville',                 score: 85  },
  { id: 27, name: "Cité de l'Espace",       lat: 43.5840, lon: 1.4974,  cat: 'Musée',     desc: 'Musée spatial',                  score: 80  },
  { id: 28, name: 'Saint-Sernin',           lat: 43.6082, lon: 1.4422,  cat: 'Monument',  desc: 'Basilique romane',               score: 78  },
  { id: 29, name: 'Canal du Midi',          lat: 43.6114, lon: 3.8763,  cat: 'Nature',    desc: 'Patrimoine UNESCO',              score: 88  },
  // Côte d'Azur
  { id: 30, name: 'Promenade des Anglais',  lat: 43.6953, lon: 7.2664,  cat: 'Monument',  desc: 'Promenade célèbre',             score: 85  },
  { id: 31, name: 'Monaco',                 lat: 43.7384, lon: 7.4246,  cat: 'Ville',     desc: 'Principauté',                    score: 92  },
  { id: 32, name: 'Gorges du Verdon',       lat: 43.7237, lon: 6.3449,  cat: 'Nature',    desc: 'Grand canyon européen',          score: 95  },
  { id: 33, name: 'Cannes',                 lat: 43.5528, lon: 7.0174,  cat: 'Ville',     desc: 'Festival du film',               score: 82  },
  { id: 34, name: 'Antibes',                lat: 43.5808, lon: 7.1285,  cat: 'Ville',     desc: 'Picasso et remparts',            score: 78  },
  // Alsace
  { id: 35, name: 'Cathédrale Strasbourg',  lat: 48.5818, lon: 7.7508,  cat: 'Monument',  desc: 'Cathédrale gothique',            score: 90  },
  { id: 36, name: 'Colmar',                 lat: 48.0793, lon: 7.3585,  cat: 'Ville',     desc: 'Petite Venise',                  score: 88  },
  { id: 37, name: 'Route des Vins',         lat: 48.2041, lon: 7.2730,  cat: 'Vignoble',  desc: "Route viticole d'Alsace",        score: 85  },
  { id: 38, name: 'Haut-Koenigsbourg',      lat: 48.2491, lon: 7.3424,  cat: 'Château',   desc: 'Château médiéval',               score: 82  },
  // Normandie / Bretagne
  { id: 39, name: 'Mont Saint-Michel',      lat: 48.6359, lon: -1.5115, cat: 'Monument',  desc: 'Abbaye insulaire',               score: 98  },
  { id: 40, name: 'Plages du Débarquement', lat: 49.3654, lon: -0.8529, cat: 'Histoire',  desc: 'D-Day 1944',                     score: 92  },
  { id: 41, name: 'Étretat',                lat: 49.7073, lon: 0.2036,  cat: 'Nature',    desc: 'Falaises célèbres',              score: 90  },
  { id: 42, name: 'Pointe du Raz',          lat: 48.0413, lon: -4.7349, cat: 'Nature',    desc: 'Bout du monde breton',           score: 88  },
  { id: 43, name: 'Saint-Malo',             lat: 48.6493, lon: -2.0204, cat: 'Ville',     desc: 'Cité corsaire',                  score: 85  },
  // Alpes
  { id: 44, name: 'Mont Blanc',             lat: 45.8326, lon: 6.8652,  cat: 'Nature',    desc: "Plus haut sommet d'Europe",      score: 100 },
  { id: 45, name: 'Chamonix',               lat: 45.9237, lon: 6.8694,  cat: 'Sport',     desc: 'Station alpine',                 score: 92  },
  { id: 46, name: 'Annecy',                 lat: 45.8992, lon: 6.1294,  cat: 'Ville',     desc: 'Venise des Alpes',               score: 90  },
  { id: 47, name: 'Grenoble',               lat: 45.1885, lon: 5.7245,  cat: 'Ville',     desc: 'Capitale des Alpes',             score: 78  },
  // Val de Loire
  { id: 48, name: 'Chambord',               lat: 47.6161, lon: 1.5171,  cat: 'Château',   desc: 'Renaissance française',          score: 95  },
  { id: 49, name: 'Chenonceau',             lat: 47.3246, lon: 1.0700,  cat: 'Château',   desc: 'Château des Dames',              score: 93  },
  { id: 50, name: 'Amboise',                lat: 47.4132, lon: 0.9833,  cat: 'Château',   desc: 'Résidence royale',               score: 88  },
  // Sud-Ouest / Pyrénées
  { id: 51, name: 'Lascaux',                lat: 45.0495, lon: 1.0819,  cat: 'Histoire',  desc: 'Grottes préhistoriques',         score: 95  },
  { id: 52, name: 'Carcassonne',            lat: 43.2130, lon: 2.3491,  cat: 'Monument',  desc: 'Cité médiévale',                 score: 93  },
  { id: 53, name: 'Cirque de Gavarnie',     lat: 42.7308, lon: -0.0148, cat: 'Nature',    desc: 'Cirque glaciaire',               score: 90  },
  { id: 54, name: 'Biarritz',               lat: 43.4832, lon: -1.5586, cat: 'Ville',     desc: 'Surf et plages',                 score: 82  },
  { id: 55, name: 'Rocamadour',             lat: 44.7990, lon: 1.6192,  cat: 'Monument',  desc: 'Village falaise',                score: 88  },
  // Divers
  { id: 56, name: 'Nantes',                 lat: 47.2184, lon: -1.5536, cat: 'Ville',     desc: "Machines de l'île",              score: 80  },
  { id: 57, name: 'Rennes',                 lat: 48.1173, lon: -1.6778, cat: 'Ville',     desc: 'Capitale bretonne',              score: 75  },
  { id: 58, name: 'Avignon',                lat: 43.9493, lon: 4.8059,  cat: 'Monument',  desc: 'Palais des Papes',               score: 88  },
  { id: 59, name: 'Pont du Gard',           lat: 43.9474, lon: 4.5354,  cat: 'Histoire',  desc: 'Aqueduc romain',                 score: 92  },
  { id: 60, name: 'Viaduc de Millau',       lat: 44.0916, lon: 3.0258,  cat: 'Monument',  desc: 'Plus haut viaduc du monde',      score: 90  },
]

const CAT_COLORS = {
  Monument: '#e74c3c',
  Musée:    '#9b59b6',
  Château:  '#8e44ad',
  Nature:   '#27ae60',
  Ville:    '#2980b9',
  Vignoble: '#d35400',
  Sport:    '#16a085',
  Histoire: '#7f8c8d',
  Port:     '#2471a3',
  Place:    '#f39c12',
  Loisirs:  '#e91e63',
}

// ─── State ────────────────────────────────────────────────────────────────────

let map           = null
let clusterGroup  = null
let activeCategory = 'all'

// ─── Marker icon ─────────────────────────────────────────────────────────────

function makeIcon(color) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="36" viewBox="0 0 24 36">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 9 12 24 12 24s12-15 12-24C24 5.37 18.63 0 12 0z"
            fill="${color}" stroke="rgba(0,0,0,.4)" stroke-width="1"/>
      <circle cx="12" cy="12" r="5" fill="white" fill-opacity=".9"/>
    </svg>`
  return L.divIcon({
    html: svg,
    className: '',
    iconSize: [24, 36],
    iconAnchor: [12, 36],
    popupAnchor: [0, -36],
  })
}

// ─── Popup content ────────────────────────────────────────────────────────────

function popupHtml(p) {
  const color = CAT_COLORS[p.cat] || '#3498db'
  return `
    <span class="popup-badge" style="background:${color}">${p.cat}</span>
    <div class="popup-name">${p.name}</div>
    <div class="popup-desc">${p.desc}</div>
    <div class="popup-stats">
      <div class="popup-stat"><div class="lbl">Lat</div><div class="val">${p.lat.toFixed(3)}</div></div>
      <div class="popup-stat"><div class="lbl">Lon</div><div class="val">${p.lon.toFixed(3)}</div></div>
      <div class="popup-stat"><div class="lbl">Score</div><div class="val" style="color:${color}">${p.score}</div></div>
    </div>`
}

// ─── Build markers ───────────────────────────────────────────────────────────

function buildMarkers(points) {
  if (clusterGroup) map.removeLayer(clusterGroup)

  clusterGroup = L.markerClusterGroup({
    maxClusterRadius: 60,
    showCoverageOnHover: false,
    iconCreateFunction: function (cluster) {
      const n = cluster.getChildCount()
      const size = n < 10 ? 34 : n < 50 ? 42 : 50
      const color = n < 10 ? '#3498db' : n < 50 ? '#2ecc71' : '#e74c3c'
      return L.divIcon({
        html: `<div style="
          width:${size}px; height:${size}px;
          background:${color};
          border-radius:50%;
          border: 3px solid rgba(255,255,255,.5);
          display:flex; align-items:center; justify-content:center;
          font-weight:700; font-size:${n < 100 ? 13 : 11}px;
          color:white;
          box-shadow: 0 2px 8px rgba(0,0,0,.5);
        ">${n}</div>`,
        className: '',
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
      })
    },
  })

  points.forEach(p => {
    const color = CAT_COLORS[p.cat] || '#3498db'
    const marker = L.marker([p.lat, p.lon], { icon: makeIcon(color) })
    marker.bindPopup(popupHtml(p), { maxWidth: 240 })
    clusterGroup.addLayer(marker)
  })

  map.addLayer(clusterGroup)
}

// ─── Filters ─────────────────────────────────────────────────────────────────

function buildFilters() {
  const categories = [...new Set(POINTS.map(p => p.cat))].sort()
  const container  = document.getElementById('filters')

  function makeBtn(label, cat, color) {
    const btn = document.createElement('button')
    btn.className   = 'filter-btn' + (cat === 'all' ? ' active' : '')
    btn.textContent = label
    btn.style.borderColor = color
    btn.style.color       = cat === 'all' ? 'white' : color
    btn.style.background  = cat === 'all' ? color   : 'transparent'
    btn.dataset.cat   = cat
    btn.dataset.color = color
    btn.addEventListener('click', () => setCategory(cat))
    return btn
  }

  container.appendChild(makeBtn(`Tous (${POINTS.length})`, 'all', '#8b949e'))
  categories.forEach(cat => {
    const color = CAT_COLORS[cat] || '#3498db'
    const count = POINTS.filter(p => p.cat === cat).length
    container.appendChild(makeBtn(`${cat} (${count})`, cat, color))
  })
}

function setCategory(cat) {
  activeCategory = cat

  document.querySelectorAll('.filter-btn').forEach(btn => {
    const color = btn.dataset.color
    const active = btn.dataset.cat === cat
    btn.style.background = active ? color : 'transparent'
    btn.style.color      = active ? 'white' : color
  })

  const pts = cat === 'all' ? POINTS : POINTS.filter(p => p.cat === cat)
  buildMarkers(pts)
}

// ─── Init ─────────────────────────────────────────────────────────────────────

map = L.map('map', {
  center: [46.6, 2.3],   // centre de la France
  zoom: 6,
  minZoom: 5,
  maxZoom: 18,
  // Restreindre la vue à la France métropolitaine
  maxBounds: [[41.0, -5.5], [51.5, 10.0]],
  maxBoundsViscosity: 0.8,
})

// Tuiles OpenStreetMap (dark via CSS invert dans index.html)
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  maxZoom: 19,
}).addTo(map)

buildFilters()

// Charger le contour France (WGS84) pour construire le masque
fetch('france-outline.geojson')
  .then(r => r.json())
  .then(franceFeature => {
    // franceFeature est un Feature MultiPolygon en coordonnées lon/lat
    // On construit un masque = monde entier avec trous = polygones France
    const worldRing = [[-180, -90], [180, -90], [180, 90], [-180, 90], [-180, -90]]

    // Extraire les anneaux extérieurs de chaque polygone
    const franceRings = []
    franceFeature.geometry.coordinates.forEach(poly => {
      franceRings.push(poly[0]) // premier anneau = contour extérieur
    })

    const maskFeature = {
      type: 'Feature',
      geometry: {
        type: 'Polygon',
        coordinates: [worldRing, ...franceRings],
      },
    }

    L.geoJSON(maskFeature, {
      style: {
        fillColor: '#0d1117',
        fillOpacity: 1,
        stroke: false,
        interactive: false,
      },
    }).addTo(map)

    // Bordure France
    L.geoJSON(franceFeature, {
      style: {
        fill: false,
        color: '#4a9a4a',
        weight: 1.5,
        opacity: 0.8,
        interactive: false,
      },
    }).addTo(map)

    buildMarkers(POINTS)
  })
