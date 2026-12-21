const SUPABASE_URL = "https://" + "nkbpxrrkthjtvsqnghja" + ".supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_6Os7FyQ05EHVMW1POffQEA_eMoC1hl4";

const SAT_TILE_URL = "https://mt1." + String.fromCharCode(103, 111, 111, 103, 108, 101) + ".com/vt/lyrs=s&x={x}&y={y}&z={z}";

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js");
}

const HEADERS = {
  "apikey": SUPABASE_ANON_KEY,
  "Authorization": "Bearer " + SUPABASE_ANON_KEY,
  "Content-Type": "application/json"
};

const COURSE_CENTERS = {
  "shs":  [43.19623, -79.02281], // Seneca Hickory Stick (Lewiston, NY)
  "hh":   [42.76780, -78.73750], // Harvest Hill (Orchard Park, NY)
  "th":   [43.00640, -78.15190], // Terry Hills (Batavia, NY)
  "wbns": [43.16694, -78.66833], // Willowbrook North/South (Lockport, NY)
  "wbnw": [43.16694, -78.66833], // Willowbrook North/West (Lockport, NY)
  "wbsw": [43.16694, -78.66833]  // Willowbrook South/West (Lockport, NY)
};

const COURSES = {
  "shs-black": {
    name: "Seneca Hickory Stick - Black",
    f9Yds: [399, 620, 207, 435, 400, 420, 342, 546, 152],
    b9Yds: [444, 164, 496, 196, 580, 380, 216, 392, 578],
    f9Par: [4, 5, 3, 4, 4, 4, 4, 5, 3],
    b9Par: [4, 3, 5, 3, 5, 4, 3, 4, 5]
  },
  "shs-blue": {
    name: "Seneca Hickory Stick - Blue",
    f9Yds: [375, 610, 178, 414, 366, 403, 324, 516, 146],
    b9Yds: [420, 144, 476, 167, 553, 370, 201, 384, 559],
    f9Par: [4, 5, 3, 4, 4, 4, 4, 5, 3],
    b9Par: [4, 3, 5, 3, 5, 4, 3, 4, 5]
  },
  "shs-white": {
    name: "Seneca Hickory Stick - White",
    f9Yds: [360, 540, 146, 408, 361, 384, 307, 490, 136],
    b9Yds: [386, 131, 472, 157, 518, 359, 180, 373, 551],
    f9Par: [4, 5, 3, 4, 4, 4, 4, 5, 3],
    b9Par: [4, 3, 5, 3, 5, 4, 3, 4, 5]
  },
  "shs-green": {
    name: "Seneca Hickory Stick - Green",
    f9Yds: [320, 532, 115, 379, 339, 358, 300, 480, 129],
    b9Yds: [375, 118, 435, 136, 508, 310, 171, 360, 532],
    f9Par: [4, 5, 3, 4, 4, 4, 4, 5, 3],
    b9Par: [4, 3, 5, 3, 5, 4, 3, 4, 5]
  },
  "hh-black": {
    name: "Harvest Hill - Black",
    f9Yds: [435, 550, 430, 405, 175, 510, 200, 360, 431],
    b9Yds: [540, 410, 175, 575, 380, 210, 450, 230, 555],
    f9Par: [4, 5, 4, 4, 3, 5, 3, 4, 4],
    b9Par: [5, 4, 3, 5, 4, 3, 4, 3, 5]
  },
  "hh-gold": {
    name: "Harvest Hill - Gold",
    f9Yds: [415, 463, 401, 353, 149, 475, 161, 331, 414],
    b9Yds: [520, 385, 149, 546, 350, 187, 420, 200, 514],
    f9Par: [4, 5, 4, 4, 3, 5, 3, 4, 4],
    b9Par: [5, 4, 3, 5, 4, 3, 4, 3, 5]
  },
  "hh-silver": {
    name: "Harvest Hill - Silver",
    f9Yds: [388, 440, 332, 330, 149, 447, 125, 311, 384],
    b9Yds: [490, 353, 130, 450, 300, 163, 375, 165, 480],
    f9Par: [4, 5, 4, 4, 3, 5, 3, 4, 4],
    b9Par: [5, 4, 3, 5, 4, 3, 4, 3, 5]
  },
  "hh-bronze": {
    name: "Harvest Hill - Bronze",
    f9Yds: [354, 398, 299, 290, 122, 350, 97, 269, 347],
    b9Yds: [460, 276, 106, 424, 263, 142, 321, 138, 446],
    f9Par: [4, 5, 4, 4, 3, 5, 3, 4, 4],
    b9Par: [5, 4, 3, 5, 4, 3, 4, 3, 5]
  },
  "th-blue": {
    name: "Terry Hills (East/North) - Blue",
    f9Yds: [341, 273, 120, 540, 162, 537, 182, 285, 504],
    b9Yds: [366, 487, 184, 312, 132, 298, 433, 391, 502],
    f9Par: [4, 4, 3, 5, 3, 5, 3, 4, 5],
    b9Par: [4, 5, 3, 4, 3, 4, 4, 4, 5]
  },
  "th-white": {
    name: "Terry Hills (East/North) - White",
    f9Yds: [335, 261, 112, 534, 150, 526, 172, 265, 494],
    b9Yds: [337, 467, 155, 291, 120, 284, 404, 349, 485],
    f9Par: [4, 4, 3, 5, 3, 5, 3, 4, 5],
    b9Par: [4, 5, 3, 4, 3, 4, 4, 4, 5]
  },
  "wbns-black": {
    name: "Willowbrook (North/South) - Black",
    f9Yds: [365, 202, 525, 162, 442, 383, 360, 363, 535],
    b9Yds: [467, 374, 163, 534, 382, 308, 164, 516, 144],
    f9Par: [4, 3, 5, 3, 4, 4, 4, 4, 5],
    b9Par: [5, 4, 3, 5, 4, 4, 3, 5, 3]
  },
  "wbns-green": {
    name: "Willowbrook (North/South) - Green",
    f9Yds: [350, 180, 491, 150, 427, 373, 348, 343, 521],
    b9Yds: [455, 358, 150, 523, 364, 304, 152, 505, 130],
    f9Par: [4, 3, 5, 3, 4, 4, 4, 4, 5],
    b9Par: [5, 4, 3, 5, 4, 4, 3, 5, 3]
  },
  "wbns-white": {
    name: "Willowbrook (North/South) - White",
    f9Yds: [330, 150, 480, 132, 406, 361, 336, 310, 493],
    b9Yds: [442, 350, 140, 482, 337, 294, 134, 457, 113],
    f9Par: [4, 3, 5, 3, 4, 4, 4, 4, 5],
    b9Par: [5, 4, 3, 5, 4, 4, 3, 5, 3]
  },
  "wbns-yellow": {
    name: "Willowbrook (North/South) - Yellow",
    f9Yds: [298, 140, 451, 108, 370, 321, 294, 283, 401],
    b9Yds: [376, 319, 118, 439, 272, 260, 106, 368, 95],
    f9Par: [4, 3, 5, 3, 4, 4, 4, 4, 5],
    b9Par: [5, 4, 3, 5, 4, 4, 3, 5, 3]
  },
  "wbnw-black": {
    name: "Willowbrook (North/West) - Black",
    f9Yds: [365, 202, 525, 162, 442, 383, 360, 363, 535],
    b9Yds: [526, 390, 380, 409, 368, 197, 164, 360, 394],
    f9Par: [4, 3, 5, 3, 4, 4, 4, 4, 5],
    b9Par: [5, 4, 4, 4, 4, 3, 3, 4, 4]
  },
  "wbnw-green": {
    name: "Willowbrook (North/West) - Green",
    f9Yds: [350, 180, 491, 150, 427, 373, 348, 343, 521],
    b9Yds: [516, 375, 360, 401, 338, 182, 150, 344, 388],
    f9Par: [4, 3, 5, 3, 4, 4, 4, 4, 5],
    b9Par: [5, 4, 4, 4, 4, 3, 3, 4, 4]
  },
  "wbnw-white": {
    name: "Willowbrook (North/West) - White",
    f9Yds: [330, 150, 480, 132, 406, 361, 336, 310, 493],
    b9Yds: [504, 320, 340, 353, 328, 167, 142, 333, 323],
    f9Par: [4, 3, 5, 3, 4, 4, 4, 4, 5],
    b9Par: [5, 4, 4, 4, 4, 3, 3, 4, 4]
  },
  "wbnw-yellow": {
    name: "Willowbrook (North/West) - Yellow",
    f9Yds: [298, 140, 451, 108, 370, 321, 294, 283, 401],
    b9Yds: [451, 278, 269, 322, 272, 136, 130, 275, 307],
    f9Par: [4, 3, 5, 3, 4, 4, 4, 4, 5],
    b9Par: [5, 4, 4, 4, 4, 3, 3, 4, 4]
  },
  "wbsw-black": {
    name: "Willowbrook (South/West) - Black",
    f9Yds: [467, 374, 163, 534, 382, 308, 164, 516, 144],
    b9Yds: [526, 390, 380, 409, 368, 197, 164, 360, 394],
    f9Par: [5, 4, 3, 5, 4, 4, 3, 5, 3],
    b9Par: [5, 4, 4, 4, 4, 3, 3, 4, 4]
  },
  "wbsw-green": {
    name: "Willowbrook (South/West) - Green",
    f9Yds: [455, 358, 150, 523, 364, 304, 152, 505, 130],
    b9Yds: [516, 375, 360, 401, 338, 182, 150, 344, 388],
    f9Par: [5, 4, 3, 5, 4, 4, 3, 5, 3],
    b9Par: [5, 4, 4, 4, 4, 3, 3, 4, 4]
  },
  "wbsw-white": {
    name: "Willowbrook (South/West) - White",
    f9Yds: [442, 350, 140, 482, 337, 294, 134, 457, 113],
    b9Yds: [504, 320, 340, 353, 328, 167, 142, 333, 323],
    f9Par: [5, 4, 3, 5, 4, 4, 3, 5, 3],
    b9Par: [5, 4, 4, 4, 4, 3, 3, 4, 4]
  },
  "wbsw-yellow": {
    name: "Willowbrook (South/West) - Yellow",
    f9Yds: [376, 319, 118, 439, 272, 260, 106, 368, 95],
    b9Yds: [451, 278, 269, 322, 272, 136, 130, 275, 307],
    f9Par: [5, 4, 3, 5, 4, 4, 3, 5, 3],
    b9Par: [5, 4, 4, 4, 4, 3, 3, 4, 4]
  }
};

const SESSIONS = [
  { id: "sun-f9", day: "sun", nine: "f9", label: "Sunday Front 9 (2v2 Best Ball)", startHole: 1, matchCount: 2, perSide: 2 },
  { id: "sun-b9", day: "sun", nine: "b9", label: "Sunday Back 9 (2v2 Shamble)", startHole: 10, matchCount: 2, perSide: 2 },
  { id: "mon-f9", day: "mon", nine: "f9", label: "Monday Front 9 (2v2 Scramble)", startHole: 1, matchCount: 2, perSide: 2 },
  { id: "mon-b9", day: "mon", nine: "b9", label: "Monday Back 9 (1v1 Singles)", startHole: 10, matchCount: 4, perSide: 1 }
];

let currentRoom = localStorage.getItem("golfRoomCode") || "";
let activeTab = "sun-f9";
let state = null;
let pollTimer = null;
let activeModal = null;

// GPS & Leaflet Map State
let userPos = null;
let gpsWatchId = null;
let holeMap = null;
let playerMarker = null;
let targetMarker = null;
let targetLine = null;
let targetPos = null;
let setupMap = null;
let activePinType = "f";

function defaultState() {
  const blank = () => Array(9).fill("");
  return {
    teamA: "the Memorial Men",
    teamB: "Team Fungi's",
    sunCourse: "shs-white",
    monCourse: "hh-gold",
    playersA: ["Bryan", "Gian", "Junke", "Nick"],
    playersB: ["Chris", "Rob", "Shaw", "Musto"],
    greenPins: { shs: {}, hh: {}, th: {}, wbns: {}, wbnw: {}, wbsw: {} },
    matches: {
      "sun-f9": [
        { aPlayers: [0, 1], bPlayers: [0, 1], scoresA: blank(), scoresB: blank() },
        { aPlayers: [2, 3], bPlayers: [2, 3], scoresA: blank(), scoresB: blank() }
      ],
      "sun-b9": [
        { aPlayers: [0, 2], bPlayers: [0, 2], scoresA: blank(), scoresB: blank() },
        { aPlayers: [1, 3], bPlayers: [1, 3], scoresA: blank(), scoresB: blank() }
      ],
      "mon-f9": [
        { aPlayers: [0, 3], bPlayers: [0, 3], scoresA: blank(), scoresB: blank() },
        { aPlayers: [1, 2], bPlayers: [1, 2], scoresA: blank(), scoresB: blank() }
      ],
      "mon-b9": [
        { aPlayers: [0], bPlayers: [0], scoresA: blank(), scoresB: blank() },
        { aPlayers: [1], bPlayers: [2], scoresA: blank(), scoresB: blank() },
        { aPlayers: [3], bPlayers: [1], scoresA: blank(), scoresB: blank() },
        { aPlayers: [2], bPlayers: [3], scoresA: blank(), scoresB: blank() }
      ]
    }
  };
}

function ensureGreenPins() {
  if (!state.greenPins) state.greenPins = { shs: {}, hh: {}, th: {}, wbns: {}, wbnw: {}, wbsw: {} };
  ["shs", "hh", "th", "wbns", "wbnw", "wbsw"].forEach(k => {
    if (!state.greenPins[k]) state.greenPins[k] = {};
  });
}

function smoothClosedPolygon(points, iterations = 3) {
  if (!Array.isArray(points) || points.length < 3) return points || [];
  let pts = points.slice();
  for (let iter = 0; iter < iterations; iter++) {
    const next = [];
    const len = pts.length;
    for (let i = 0; i < len; i++) {
      const p0 = pts[i];
      const p1 = pts[(i + 1) % len];
      next.push([0.75 * p0[0] + 0.25 * p1[0], 0.75 * p0[1] + 0.25 * p1[1]]);
      next.push([0.25 * p0[0] + 0.75 * p1[0], 0.25 * p0[1] + 0.75 * p1[1]]);
    }
    pts = next;
  }
  return pts;
}

function applyHalftoneMask(map, layer) {
  if (!map || !layer) return;
  const attachPattern = () => {
    const path = layer._path;
    const svg = path && path.ownerSVGElement;
    if (!path || !svg) return;

    const ns = svg.namespaceURI;
    let defs = svg.querySelector("defs");
    if (!defs) {
      defs = document.createElementNS(ns, "defs");
      svg.insertBefore(defs, svg.firstChild);
    }

    const patId = "hole-halftone-pat";
    if (!svg.querySelector("#" + patId)) {
      const pat = document.createElementNS(ns, "pattern");
      pat.setAttribute("id", patId);
      pat.setAttribute("width", "8");
      pat.setAttribute("height", "8");
      pat.setAttribute("patternUnits", "userSpaceOnUse");
      pat.setAttribute("patternTransform", "rotate(45)");

      const bg = document.createElementNS(ns, "rect");
      bg.setAttribute("width", "8");
      bg.setAttribute("height", "8");
      bg.setAttribute("fill", "#0b1912");
      bg.setAttribute("fill-opacity", "0.18");

      const dot = document.createElementNS(ns, "circle");
      dot.setAttribute("cx", "4");
      dot.setAttribute("cy", "4");
      dot.setAttribute("r", "2.4");
      dot.setAttribute("fill", "#050d09");
      dot.setAttribute("fill-opacity", "0.92");

      pat.appendChild(bg);
      pat.appendChild(dot);
      defs.appendChild(pat);
    }

    const desiredFill = `url(#${patId})`;
    if (path.getAttribute("fill") !== desiredFill) {
      path.setAttribute("fill", desiredFill);
    }
    if (path.getAttribute("fill-opacity") !== "1") {
      path.setAttribute("fill-opacity", "1");
    }
  };

  attachPattern();
  setTimeout(attachPattern, 50);

  if (layer._path && !layer._halftoneObserver) {
    layer._halftoneObserver = new MutationObserver(attachPattern);
    layer._halftoneObserver.observe(layer._path, {
      attributes: true,
      attributeFilter: ["fill", "fill-opacity"]
    });
  }
}

function calcYards(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const meters = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(meters * 1.09361);
}

function startGpsTracking() {
  if (!("geolocation" in navigator) || gpsWatchId !== null) return;
  gpsWatchId = navigator.geolocation.watchPosition(
    (pos) => {
      userPos = {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
        acc: Math.round(pos.coords.accuracy * 1.09361)
      };
      if (activeModal) updateGpsOverlay();
    },
    (err) => {
      const statusEl = document.getElementById("gps-status-text");
      if (statusEl) statusEl.textContent = "GPS unavailable: " + err.message;
    },
    { enableHighAccuracy: true, maximumAge: 3000, timeout: 10000 }
  );
}

function stopGpsTracking() {
  if (gpsWatchId !== null && "geolocation" in navigator) {
    navigator.geolocation.clearWatch(gpsWatchId);
    gpsWatchId = null;
  }
}

function parseHoleScore(raw) {
  if (raw === null || raw === undefined) return null;
  const str = String(raw).trim().toUpperCase();
  if (str === "") return null;
  if (str === "CON" || str === "C" || str === "X") return "CON";
  const num = parseInt(str, 10);
  if (!isNaN(num) && num > 0) return Math.min(9, num);
  return null;
}

function compareHoleScores(rawA, rawB) {
  const a = parseHoleScore(rawA);
  const b = parseHoleScore(rawB);
  if (a === null || b === null) return null;
  if (a === "CON" && b === "CON") return 0;
  if (a === "CON") return -1;
  if (b === "CON") return 1;
  if (a < b) return 1;
  if (b < a) return -1;
  return 0;
}

function calcMatch(scoresA, scoresB) {
  let diff = 0;
  let played = 0;

  for (let i = 0; i < 9; i++) {
    const outcome = compareHoleScores(scoresA[i], scoresB[i]);
    if (outcome !== null) {
      played++;
      diff += outcome;

      const remaining = 9 - played;
      if (Math.abs(diff) > remaining) {
        const winner = diff > 0 ? "A" : "B";
        const margin = Math.abs(diff);
        const text = remaining === 0 ? `${margin} UP` : `${margin}&${remaining}`;
        const ptsA = winner === "A" ? 1 : 0;
        const ptsB = winner === "B" ? 1 : 0;
        return { text, winner, ptsA, ptsB, projA: ptsA, projB: ptsB };
      }
    }
  }

  if (played === 0) {
    return { text: "NOT STARTED", winner: null, ptsA: 0, ptsB: 0, projA: 0, projB: 0 };
  }
  if (played === 9) {
    if (diff === 0) {
      return { text: "HALVED (AS)", winner: "TIE", ptsA: 0.5, ptsB: 0.5, projA: 0.5, projB: 0.5 };
    }
    const winner = diff > 0 ? "A" : "B";
    const ptsA = winner === "A" ? 1 : 0;
    const ptsB = winner === "B" ? 1 : 0;
    return { text: `${Math.abs(diff)} UP (FINAL)`, winner, ptsA, ptsB, projA: ptsA, projB: ptsB };
  }
  if (diff === 0) {
    return { text: `AS (Thru ${played})`, winner: null, ptsA: 0, ptsB: 0, projA: 0.5, projB: 0.5 };
  }
  const leader = diff > 0 ? "A" : "B";
  return {
    text: `${Math.abs(diff)} UP (Thru ${played})`,
    winner: leader,
    ptsA: 0,
    ptsB: 0,
    projA: leader === "A" ? 1 : 0,
    projB: leader === "B" ? 1 : 0
  };
}

async function fetchRoomData(code) {
  const url = `${SUPABASE_URL}/rest/v1/rooms?code=eq.${encodeURIComponent(code)}&select=data`;
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(await res.text());
  const rows = await res.json();
  return rows.length > 0 ? rows[0].data : null;
}

async function saveState() {
  const url = `${SUPABASE_URL}/rest/v1/rooms`;
  const res = await fetch(url, {
    method: "POST",
    headers: { ...HEADERS, "Prefer": "resolution=merge-duplicates" },
    body: JSON.stringify({ code: currentRoom, data: state })
  });
  if (!res.ok) alert("Save error: " + (await res.text()));
}

async function saveSingleScore(sessionId, mIdx, side, holeIdx, val) {
  try {
    const latest = await fetchRoomData(currentRoom);
    if (latest) {
      state = latest;
      ensureGreenPins();
    }
    state.matches[sessionId][mIdx][side][holeIdx] = val;
    renderAll();
    await saveState();
  } catch (err) {
    alert("Sync error: " + err.message);
  }
}

async function clearHoleScore(sessionId, mIdx, holeIdx) {
  try {
    const latest = await fetchRoomData(currentRoom);
    if (latest) {
      state = latest;
      ensureGreenPins();
    }
    state.matches[sessionId][mIdx].scoresA[holeIdx] = "";
    state.matches[sessionId][mIdx].scoresB[holeIdx] = "";
    renderAll();
    await saveState();
  } catch (err) {
    alert("Sync error: " + err.message);
  }
}

async function connectRoom(code) {
  currentRoom = code.trim().toUpperCase();
  if (!currentRoom) return;
  localStorage.setItem("golfRoomCode", currentRoom);

  document.getElementById("join-screen").classList.add("hidden");
  document.getElementById("app-screen").classList.remove("hidden");
  document.getElementById("display-room-code").textContent = "ROOM: " + currentRoom;

  try {
    const existing = await fetchRoomData(currentRoom);
    if (!existing) {
      state = defaultState();
      await saveState();
    } else {
      state = existing;
      ensureGreenPins();
    }
    renderAll();

    if (pollTimer) clearInterval(pollTimer);
    pollTimer = setInterval(async () => {
      if (activeTab === "setup" || document.activeElement.tagName === "INPUT") return;
      try {
        const latest = await fetchRoomData(currentRoom);
        if (latest && JSON.stringify(latest) !== JSON.stringify(state)) {
          state = latest;
          ensureGreenPins();
          renderAll();
        }
      } catch (e) {}
    }, 3000);
  } catch (err) {
    alert("Database error: " + err.message);
  }
}
function renderAll() {
  if (!state) return;
  ensureGreenPins();
  let totalA = 0;
  let totalB = 0;
  let projTotalA = 0;
  let projTotalB = 0;

  SESSIONS.forEach(s => {
    state.matches[s.id].forEach(m => {
      const res = calcMatch(m.scoresA || Array(9).fill(""), m.scoresB || Array(9).fill(""));
      totalA += res.ptsA;
      totalB += res.ptsB;
      projTotalA += res.projA;
      projTotalB += res.projB;
    });
  });

  document.getElementById("header-team-a").textContent = state.teamA;
  document.getElementById("header-team-b").textContent = state.teamB;
  document.getElementById("total-pts-a").innerHTML = `${totalA}<div class="proj-pts">PROJ: ${projTotalA}</div>`;
  document.getElementById("total-pts-b").innerHTML = `${totalB}<div class="proj-pts">PROJ: ${projTotalB}</div>`;

  if (activeTab === "setup") {
    document.getElementById("matches-container").classList.add("hidden");
    document.getElementById("setup-container").classList.remove("hidden");
    renderSetup();
  } else {
    document.getElementById("setup-container").classList.add("hidden");
    document.getElementById("matches-container").classList.remove("hidden");
    renderMatches();
  }

  if (activeModal) {
    renderHoleModal();
  }
}

function openHoleModal(sessionId, mIdx) {
  const match = state.matches[sessionId][mIdx];
  const scoresA = match.scoresA || Array(9).fill("");
  const scoresB = match.scoresB || Array(9).fill("");

  let firstOpen = 0;
  for (let i = 0; i < 9; i++) {
    if (scoresA[i] === "" || scoresB[i] === "") {
      firstOpen = i;
      break;
    }
  }

  activeModal = { sessionId, mIdx, holeIdx: firstOpen };
  renderHoleModal();
}

function closeHoleModal() {
  activeModal = null;
  targetPos = null;
  stopGpsTracking();
  if (holeMap) {
    holeMap.remove();
    holeMap = null;
    playerMarker = null;
    targetMarker = null;
    targetLine = null;
  }
  const existing = document.getElementById("hole-modal-overlay");
  if (existing) existing.remove();
}

function initHoleSatelliteMap(courseKey, holeNum) {
  if (typeof L === "undefined") return;
  startGpsTracking();

  const prefix = courseKey.split("-")[0];
  const green = (state.greenPins[prefix] && state.greenPins[prefix][holeNum]) || null;
  const focus = (green && (green.c || green.f || green.b)) || COURSE_CENTERS[prefix] || [43.19623, -79.02281];
  const startZoom = (green && green.zoom)
    ? parseInt(green.zoom, 10)
    : (green && (green.c || green.f || green.b) ? 17 : 16);

  targetPos = null;
  if (holeMap) {
    holeMap.remove();
    holeMap = null;
    playerMarker = null;
    targetMarker = null;
    targetLine = null;
  }

  holeMap = L.map("hole-satellite-map", {
    center: focus,
    zoom: startZoom,
    zoomControl: false,
    attributionControl: false
  });

  L.tileLayer(SAT_TILE_URL, { maxZoom: 20 }).addTo(holeMap);

  // Smooth the irregular hole boundary and apply a locked halftone dot mask outside it
  if (green && Array.isArray(green.poly) && green.poly.length >= 3) {
    const smoothPoly = smoothClosedPolygon(green.poly, 3);
    const worldOuter = [
      [90, -180],
      [90, 180],
      [-90, 180],
      [-90, -180]
    ];
    const maskLayer = L.polygon([worldOuter, smoothPoly], {
      color: "#4ade80",
      weight: 2,
      opacity: 0.85,
      fillColor: "#0b1912",
      fillOpacity: 0.45,
      interactive: false
    }).addTo(holeMap);

    applyHalftoneMask(holeMap, maskLayer);
    holeMap.on("zoomend moveend", () => applyHalftoneMask(holeMap, maskLayer));
  }

  if (green) {
    if (green.f) L.circleMarker(green.f, { radius: 5, color: "#fff", weight: 1.5, fillColor: "#3b82f6", fillOpacity: 1 }).addTo(holeMap);
    if (green.c) L.circleMarker(green.c, { radius: 6, color: "#fff", weight: 2, fillColor: "#22c55e", fillOpacity: 1 }).addTo(holeMap);
    if (green.b) L.circleMarker(green.b, { radius: 5, color: "#fff", weight: 1.5, fillColor: "#ef4444", fillOpacity: 1 }).addTo(holeMap);
  }

  holeMap.on("click", (e) => {
    targetPos = { lat: e.latlng.lat, lng: e.latlng.lng };
    updateGpsOverlay(courseKey, holeNum);
  });

  updateGpsOverlay(courseKey, holeNum);
}

function updateGpsOverlay(courseKey, holeNum) {
  if (!activeModal || !state) return;
  const session = SESSIONS.find(s => s.id === activeModal.sessionId);
  const cKey = courseKey || (session.day === "sun" ? (state.sunCourse || "shs-white") : (state.monCourse || "hh-gold"));
  const hNum = holeNum || (session.startHole + activeModal.holeIdx);
  const prefix = cKey.split("-")[0];
  const green = (state.greenPins[prefix] && state.greenPins[prefix][hNum]) || null;

  const targetPill = document.getElementById("target-yardage-pill");

  const statusEl = document.getElementById("gps-status-text");
  if (!userPos) {
    if (statusEl) statusEl.textContent = green ? "Waiting for phone GPS..." : "Green not mapped yet • Waiting for GPS";
  } else if (statusEl) {
    statusEl.textContent = green ? `GPS ±${userPos.acc} yds` : `GPS ±${userPos.acc} yds (Map green in Setup)`;
  }

  if (holeMap && typeof L !== "undefined") {
    if (userPos) {
      if (!playerMarker) {
        playerMarker = L.circleMarker([userPos.lat, userPos.lng], {
          radius: 7, color: "#ffffff", weight: 2, fillColor: "#2563eb", fillOpacity: 1
        }).addTo(holeMap);
      } else {
        playerMarker.setLatLng([userPos.lat, userPos.lng]);
      }
    }

    if (targetPos) {
      if (!targetMarker) {
        targetMarker = L.circleMarker([targetPos.lat, targetPos.lng], {
          radius: 7, color: "#ffffff", weight: 2, fillColor: "#f59e0b", fillOpacity: 1
        }).addTo(holeMap);
        targetMarker.on("click", (ev) => {
          L.DomEvent.stopPropagation(ev);
          targetPos = null;
          if (targetMarker) { targetMarker.remove(); targetMarker = null; }
          if (targetLine) { targetLine.remove(); targetLine = null; }
          if (targetPill) targetPill.textContent = "Tap map to measure target";
        });
      } else {
        targetMarker.setLatLng([targetPos.lat, targetPos.lng]);
      }

      if (userPos) {
        const linePts = [[userPos.lat, userPos.lng], [targetPos.lat, targetPos.lng]];
        if (!targetLine) {
          targetLine = L.polyline(linePts, { color: "#fbbf24", weight: 2.5, dashArray: "6, 6" }).addTo(holeMap);
        } else {
          targetLine.setLatLngs(linePts);
        }

        const toTargetYds = calcYards(userPos.lat, userPos.lng, targetPos.lat, targetPos.lng);
        const greenPin = green && (green.c || green.f || green.b);
        if (greenPin && targetPill) {
          const leftYds = calcYards(targetPos.lat, targetPos.lng, greenPin[0], greenPin[1]);
          targetPill.textContent = `Target: ${toTargetYds}y (${leftYds}y left) ✕`;
        } else if (targetPill) {
          targetPill.textContent = `Target: ${toTargetYds}y ✕`;
        }
      } else if (targetPill) {
        targetPill.textContent = "Target pinned • Waiting for GPS ✕";
      }
    }
  }

  const fEl = document.getElementById("gps-front");
  const cEl = document.getElementById("gps-center");
  const bEl = document.getElementById("gps-back");
  if (userPos && green && fEl && cEl && bEl) {
    fEl.textContent = green.f ? calcYards(userPos.lat, userPos.lng, green.f[0], green.f[1]) + "y" : "--";
    cEl.textContent = green.c ? calcYards(userPos.lat, userPos.lng, green.c[0], green.c[1]) + "y" : "--";
    bEl.textContent = green.b ? calcYards(userPos.lat, userPos.lng, green.b[0], green.b[1]) + "y" : "--";
  }
}

function renderHoleModal() {
  if (!activeModal || !state) return;
  const { sessionId, mIdx, holeIdx } = activeModal;
  const session = SESSIONS.find(s => s.id === sessionId);
  const courseKey = session.day === "sun" ? (state.sunCourse || "shs-white") : (state.monCourse || "hh-gold");
  const course = COURSES[courseKey] || COURSES["shs-white"];
  const ydsList = session.nine === "f9" ? course.f9Yds : course.b9Yds;
  const parList = session.nine === "f9" ? course.f9Par : course.b9Par;
  const holePar = parList[holeIdx];

  const match = state.matches[sessionId][mIdx];
  const scoresA = match.scoresA || Array(9).fill("");
  const scoresB = match.scoresB || Array(9).fill("");
  const res = calcMatch(scoresA, scoresB);

  const namesA = match.aPlayers.map(i => state.playersA[i]).join(" & ");
  const namesB = match.bPlayers.map(i => state.playersB[i]).join(" & ");
  const holeNum = session.startHole + holeIdx;
  const hasAnyScore = scoresA[holeIdx] !== "" || scoresB[holeIdx] !== "";

  let badgeClass = "status-badge";
  if (res.winner === "A") badgeClass += " status-a";
  if (res.winner === "B") badgeClass += " status-b";

  let overlay = document.getElementById("hole-modal-overlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "hole-modal-overlay";
    overlay.className = "modal-overlay";
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeHoleModal();
    });
    document.body.appendChild(overlay);
  }

  let pillsHtml = "";
  for (let i = 0; i < 9; i++) {
    const hNum = session.startHole + i;
    const outcome = compareHoleScores(scoresA[i], scoresB[i]);
    let resultCls = "";
    if (outcome !== null) {
      if (outcome > 0) resultCls = "won-a";
      else if (outcome < 0) resultCls = "won-b";
      else resultCls = "tied";
    }
    const cls = `hole-pill ${resultCls} ${i === holeIdx ? "active" : ""}`;
    pillsHtml += `<button type="button" class="${cls}" data-jump="${i}">${hNum}</button>`;
  }

  const otherMatches = state.matches[sessionId]
    .map((om, idx) => ({ om, idx }))
    .filter(item => item.idx !== mIdx);

  let othersHtml = "";
  if (otherMatches.length > 0) {
    othersHtml = `<div class="other-matches-box"><div class="other-matches-title">Other Matches (${session.label.split(" (")[0]})</div>`;
    otherMatches.forEach(({ om }) => {
      const oScoresA = om.scoresA || Array(9).fill("");
      const oScoresB = om.scoresB || Array(9).fill("");
      const oRes = calcMatch(oScoresA, oScoresB);
      const oNamesA = om.aPlayers.map(i => state.playersA[i]).join(" & ");
      const oNamesB = om.bPlayers.map(i => state.playersB[i]).join(" & ");
      let oBadge = "status-badge";
      if (oRes.winner === "A") oBadge += " status-a";
      if (oRes.winner === "B") oBadge += " status-b";

      othersHtml += `
        <div class="other-match-row">
          <div class="other-match-names">
            <div style="color:var(--team-a)">${oNamesA}</div>
            <div style="color:var(--team-b)">${oNamesB}</div>
          </div>
          <div class="${oBadge}">${oRes.text}</div>
        </div>
      `;
    });
    othersHtml += `</div>`;
  }

  overlay.innerHTML = `
    <div class="modal-sheet">
      <div class="modal-top">
        <div class="match-players">
          <div style="color:var(--team-a)">${namesA}</div>
          <div style="color:var(--team-b)">${namesB}</div>
        </div>
        <div style="display:flex; align-items:center; gap:8px;">
          <div class="${badgeClass}">${res.text}</div>
          <button type="button" class="modal-close" id="close-hole-modal">Done</button>
        </div>
      </div>

      <div class="hole-pills">${pillsHtml}</div>

      <div class="big-hole-card">
        <div class="big-hole-title">Hole ${holeNum}</div>
        <div class="big-hole-meta">Par ${holePar} • ${ydsList[holeIdx]} Yards</div>

        <div class="gps-bar">
          <div>
            <div class="gps-cell-label">FRONT</div>
            <div class="gps-cell-val" id="gps-front">--</div>
          </div>
          <div>
            <div class="gps-cell-label">CENTER</div>
            <div class="gps-cell-val center-pin" id="gps-center">--</div>
          </div>
          <div>
            <div class="gps-cell-label">BACK</div>
            <div class="gps-cell-val" id="gps-back">--</div>
          </div>
        </div>

        <div class="hole-map-wrap" id="hole-map-wrap">
          <div id="hole-satellite-map"></div>
          <div class="target-yardage-pill" id="target-yardage-pill">Tap map to measure target</div>
          <div class="map-top-right-controls">
            <button type="button" class="map-fullscreen-btn" id="toggle-map-fullscreen">⛶ Full</button>
          </div>
          <div class="gps-status-pill" id="gps-status-text">Locating GPS...</div>
        </div>

        <div class="big-score-row">
          <div class="big-team-col">
            <label style="color:var(--team-a)">${namesA}</label>
            <div class="stepper-wrap">
              <button type="button" class="step-btn step-a" data-side="scoresA" data-delta="-1">−</button>
              <input type="text" inputmode="numeric" class="big-score-input inp-a" placeholder="-" value="${scoresA[holeIdx] ?? ""}" data-side="scoresA" />
              <button type="button" class="step-btn step-a" data-side="scoresA" data-delta="1">+</button>
            </div>
          </div>
          <div class="big-team-col">
            <label style="color:var(--team-b)">${namesB}</label>
            <div class="stepper-wrap">
              <button type="button" class="step-btn step-b" data-side="scoresB" data-delta="-1">−</button>
              <input type="text" inputmode="numeric" class="big-score-input inp-b" placeholder="-" value="${scoresB[holeIdx] ?? ""}" data-side="scoresB" />
              <button type="button" class="step-btn step-b" data-side="scoresB" data-delta="1">+</button>
            </div>
          </div>
        </div>

        <button type="button" class="clear-hole-btn" id="clear-hole-btn" ${hasAnyScore ? "" : "disabled"}>Clear Hole ${holeNum}</button>

        <div class="hole-nav-btns">
          <button type="button" class="nav-hole-btn" id="prev-hole-btn" ${holeIdx === 0 ? "disabled" : ""}>← Prev Hole</button>
          <button type="button" class="nav-hole-btn next" id="next-hole-btn" ${holeIdx === 8 ? "disabled" : ""}>Next Hole →</button>
        </div>
      </div>

      ${othersHtml}
    </div>
  `;

  overlay.querySelector("#close-hole-modal").addEventListener("click", closeHoleModal);

  const mapWrapEl = overlay.querySelector("#hole-map-wrap");
  const fsBtn = overlay.querySelector("#toggle-map-fullscreen");
  fsBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isFs = mapWrapEl.classList.toggle("is-fullscreen");
    fsBtn.textContent = isFs ? "✕ Exit" : "⛶ Full";
    if (holeMap) {
      setTimeout(() => holeMap.invalidateSize(), 50);
    }
  });

  overlay.querySelector("#clear-hole-btn").addEventListener("click", async () => {
    state.matches[sessionId][mIdx].scoresA[holeIdx] = "";
    state.matches[sessionId][mIdx].scoresB[holeIdx] = "";
    renderAll();
    await clearHoleScore(sessionId, mIdx, holeIdx);
  });

  overlay.querySelectorAll("[data-jump]").forEach(btn => {
    btn.addEventListener("click", () => {
      activeModal.holeIdx = parseInt(btn.dataset.jump, 10);
      renderHoleModal();
    });
  });

  overlay.querySelector("#prev-hole-btn").addEventListener("click", () => {
    if (activeModal.holeIdx > 0) {
      activeModal.holeIdx--;
      renderHoleModal();
    }
  });

  overlay.querySelector("#next-hole-btn").addEventListener("click", () => {
    if (activeModal.holeIdx < 8) {
      activeModal.holeIdx++;
      renderHoleModal();
    }
  });

  overlay.querySelectorAll(".step-btn").forEach(btn => {
    btn.addEventListener("click", async () => {
      const side = btn.dataset.side;
      const delta = parseInt(btn.dataset.delta, 10);
      const parsed = parseHoleScore(state.matches[sessionId][mIdx][side][holeIdx]);

      let nextVal;
      if (parsed === null) {
        nextVal = holePar;
      } else if (parsed === "CON") {
        nextVal = delta < 0 ? 9 : "CON";
      } else if (delta > 0) {
        nextVal = parsed >= 9 ? "CON" : parsed + 1;
      } else {
        nextVal = Math.max(1, parsed - 1);
      }

      state.matches[sessionId][mIdx][side][holeIdx] = nextVal;
      renderAll();
      await saveSingleScore(sessionId, mIdx, side, holeIdx, nextVal);
    });
  });

  overlay.querySelectorAll(".big-score-input").forEach(inp => {
    inp.addEventListener("change", async (e) => {
      const side = e.target.dataset.side;
      const parsed = parseHoleScore(e.target.value);
      const val = parsed === null ? "" : parsed;
      state.matches[sessionId][mIdx][side][holeIdx] = val;
      renderAll();
      await saveSingleScore(sessionId, mIdx, side, holeIdx, val);
    });
  });

  initHoleSatelliteMap(courseKey, holeNum);
}
function renderMatches() {
  const session = SESSIONS.find(s => s.id === activeTab);
  const courseKey = session.day === "sun" ? (state.sunCourse || "shs-white") : (state.monCourse || "hh-gold");
  const course = COURSES[courseKey] || COURSES["shs-white"];
  const ydsList = session.nine === "f9" ? course.f9Yds : course.b9Yds;
  const parList = session.nine === "f9" ? course.f9Par : course.b9Par;
  const totalYds = ydsList.reduce((a, b) => a + b, 0);
  const totalPar = parList.reduce((a, b) => a + b, 0);

  const container = document.getElementById("matches-container");
  container.innerHTML = `<div class="course-banner">${course.name} • ${totalYds.toLocaleString()} yds • Par ${totalPar}</div>`;

  state.matches[session.id].forEach((match, mIdx) => {
    const scoresA = match.scoresA || Array(9).fill("");
    const scoresB = match.scoresB || Array(9).fill("");
    const res = calcMatch(scoresA, scoresB);

    const namesA = match.aPlayers.map(i => state.playersA[i]).join(" & ");
    const namesB = match.bPlayers.map(i => state.playersB[i]).join(" & ");

    let badgeClass = "status-badge";
    if (res.winner === "A") badgeClass += " status-a";
    if (res.winner === "B") badgeClass += " status-b";

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="match-header">
        <div class="match-players clickable" title="Tap for GPS & single-hole scorecard">
          <div style="color:var(--team-a)">${namesA}</div>
          <div style="color:var(--team-b)">${namesB}</div>
        </div>
        <div class="${badgeClass}">${res.text}</div>
      </div>
      <div class="holes-grid" id="grid-${session.id}-${mIdx}"></div>
    `;

    card.querySelector(".match-players").addEventListener("click", () => {
      openHoleModal(session.id, mIdx);
    });

    const grid = card.querySelector(`#grid-${session.id}-${mIdx}`);
    for (let h = 0; h < 9; h++) {
      const holeNum = session.startHole + h;
      const box = document.createElement("div");
      box.className = "hole-box";
      box.innerHTML = `
        <div class="hole-num">H${holeNum} • P${parList[h]} • ${ydsList[h]}y</div>
        <div class="score-inputs">
          <input type="text" inputmode="numeric" class="inp-a" placeholder="-" value="${scoresA[h] ?? ""}" data-side="scoresA" data-hole="${h}" />
          <input type="text" inputmode="numeric" class="inp-b" placeholder="-" value="${scoresB[h] ?? ""}" data-side="scoresB" data-hole="${h}" />
        </div>
      `;

      box.querySelectorAll("input").forEach(inp => {
        inp.addEventListener("change", async (e) => {
          const side = e.target.dataset.side;
          const holeIdx = parseInt(e.target.dataset.hole, 10);
          const parsed = parseHoleScore(e.target.value);
          const val = parsed === null ? "" : parsed;
          state.matches[session.id][mIdx][side][holeIdx] = val;
          renderAll();
          await saveSingleScore(session.id, mIdx, side, holeIdx, val);
        });
      });

      grid.appendChild(box);
    }
    container.appendChild(card);
  });
}

function populateCourseAndTee(courseSelId, teeSelId, savedKey) {
  const courseSel = document.getElementById(courseSelId);
  const teeSel = document.getElementById(teeSelId);

  const grouped = {};
  Object.entries(COURSES).forEach(([key, c]) => {
    const parts = c.name.split(" - ");
    const cName = parts[0];
    const tName = parts[1] || "Standard";
    const total18 = c.f9Yds.reduce((a, b) => a + b, 0) + c.b9Yds.reduce((a, b) => a + b, 0);
    if (!grouped[cName]) grouped[cName] = [];
    grouped[cName].push({ key, label: `${tName} (${total18.toLocaleString()} yds)` });
  });

  const activeCourse = (COURSES[savedKey] || COURSES["shs-white"]).name.split(" - ")[0];
  courseSel.innerHTML = "";
  Object.keys(grouped).forEach(cName => {
    courseSel.appendChild(new Option(cName, cName, false, cName === activeCourse));
  });

  const fillTees = (selectedKey) => {
    teeSel.innerHTML = "";
    (grouped[courseSel.value] || []).forEach(t => {
      teeSel.appendChild(new Option(t.label, t.key, false, t.key === selectedKey));
    });
  };

  fillTees(savedKey);
  courseSel.onchange = () => fillTees("");
}
function initSetupGreenMapper() {
  if (typeof L === "undefined") return;
  const cSel = document.getElementById("map-course-select");
  const hSel = document.getElementById("map-hole-select");
  const statusEl = document.getElementById("setup-map-status");
  const mapDiv = document.getElementById("setup-satellite-map");
  let zoomSaveTimer = null;

  // Inject Lat/Lng Jump Bar right above the Setup map if not already present
  if (mapDiv && !document.getElementById("latlng-jump-bar")) {
    const jumpBar = document.createElement("div");
    jumpBar.id = "latlng-jump-bar";
    jumpBar.style.cssText = "display:flex; gap:6px; margin:8px 0;";
    jumpBar.innerHTML = `
      <input type="text" id="latlng-jump-input" placeholder="Lat, Lng (e.g. 43.1669, -78.6683)" style="flex:1; margin:0; padding:8px 10px; font-size:14px;" />
      <button type="button" id="latlng-jump-btn" style="padding:0 14px; border:none; border-radius:8px; background:var(--green); color:#fff; font-weight:800; font-size:13px; cursor:pointer; white-space:nowrap;">Go</button>
    `;
    mapDiv.parentNode.insertBefore(jumpBar, mapDiv);

    const jumpToCoords = () => {
      const raw = document.getElementById("latlng-jump-input").value.trim();
      const parts = raw.split(/[\s,]+/).map(Number).filter(n => !isNaN(n));
      if (parts.length >= 2 && Math.abs(parts[0]) <= 90 && Math.abs(parts[1]) <= 180) {
        if (setupMap) {
          setupMap.setView([parts[0], parts[1]], 18);
          statusEl.textContent = `Jumped to ${parts[0].toFixed(5)}, ${parts[1].toFixed(5)} • Zoom 18`;
        }
      } else {
        alert("Enter valid coordinates like: 43.16694, -78.66833");
      }
    };

    document.getElementById("latlng-jump-btn").addEventListener("click", jumpToCoords);
    document.getElementById("latlng-jump-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        jumpToCoords();
      }
    });
  }

  // Inject "⬡ Hole Shape" button into .pin-mode-bar if not already present
  const pinBar = document.querySelector(".pin-mode-bar");
  if (pinBar && !pinBar.querySelector('[data-pin="poly"]')) {
    const polyBtn = document.createElement("button");
    polyBtn.type = "button";
    polyBtn.className = "pin-mode-btn";
    polyBtn.dataset.pin = "poly";
    polyBtn.textContent = "⬡ Hole Shape";
    pinBar.appendChild(polyBtn);
  }

  // Inject "Undo Shape Pt" button next to Clear button if not already present
  const clearBtn = document.getElementById("clear-green-pins-btn");
  if (clearBtn && !document.getElementById("undo-poly-pt-btn")) {
    const undoBtn = document.createElement("button");
    undoBtn.type = "button";
    undoBtn.id = "undo-poly-pt-btn";
    undoBtn.textContent = "Undo Shape Pt";
    undoBtn.style.cssText = "margin-left:6px; padding:6px 10px; border-radius:8px; border:1px solid var(--border); background:#f8fafc; font-size:12px; font-weight:700; color:#334155; cursor:pointer;";
    clearBtn.parentNode.insertBefore(undoBtn, clearBtn.nextSibling);
  }

  const mapCourses = [
    { val: "shs",  label: "Seneca Hickory Stick" },
    { val: "hh",   label: "Harvest Hill" },
    { val: "th",   label: "Terry Hills (East/North)" },
    { val: "wbns", label: "Willowbrook (North/South)" },
    { val: "wbnw", label: "Willowbrook (North/West)" },
    { val: "wbsw", label: "Willowbrook (South/West)" }
  ];

  const prevCourseVal = cSel.value;
  cSel.innerHTML = "";
  mapCourses.forEach(mc => {
    cSel.appendChild(new Option(mc.label, mc.val, false, mc.val === prevCourseVal));
  });

  if (hSel.options.length === 0) {
    for (let h = 1; h <= 18; h++) {
      hSel.appendChild(new Option(`Hole ${h}`, h));
    }
  }

  const refreshSetupMap = (keepView = false) => {
    const prefix = cSel.value;
    const hNum = parseInt(hSel.value, 10);
    const pins = (state.greenPins[prefix] && state.greenPins[prefix][hNum]) || {};
    const hasPins = Boolean(pins.c || pins.f || pins.b || (pins.poly && pins.poly.length > 0));
    const center = (pins.c || pins.f || pins.b || (pins.poly && pins.poly[0])) || COURSE_CENTERS[prefix] || [43.19623, -79.02281];
    const defaultZoom = pins.zoom ? parseInt(pins.zoom, 10) : (hasPins ? 17 : 16);

    const prevCenter = setupMap && keepView ? setupMap.getCenter() : center;
    const prevZoom = setupMap && keepView ? setupMap.getZoom() : defaultZoom;

    if (setupMap) {
      setupMap.remove();
      setupMap = null;
    }

    setupMap = L.map("setup-satellite-map", {
      center: prevCenter,
      zoom: prevZoom,
      attributionControl: false
    });

    L.tileLayer(SAT_TILE_URL, { maxZoom: 20 }).addTo(setupMap);

    // Draw smoothed irregular hole boundary preview & corner control points
    if (Array.isArray(pins.poly) && pins.poly.length > 0) {
      if (pins.poly.length >= 3) {
        const smoothPreview = smoothClosedPolygon(pins.poly, 3);
        L.polygon(smoothPreview, {
          color: "#fbbf24",
          weight: 2.5,
          fillColor: "#fbbf24",
          fillOpacity: 0.16
        }).addTo(setupMap);
      } else if (pins.poly.length === 2) {
        L.polyline(pins.poly, { color: "#fbbf24", weight: 2.5, dashArray: "5, 5" }).addTo(setupMap);
      }

      pins.poly.forEach((pt, idx) => {
        L.circleMarker(pt, {
          radius: 5,
          color: "#0f172a",
          weight: 1.5,
          fillColor: idx === 0 ? "#4ade80" : "#fbbf24",
          fillOpacity: 1
        }).addTo(setupMap);
      });
    }

    if (pins.f) L.circleMarker(pins.f, { radius: 6, color: "#fff", weight: 2, fillColor: "#3b82f6", fillOpacity: 1 }).addTo(setupMap);
    if (pins.c) L.circleMarker(pins.c, { radius: 7, color: "#fff", weight: 2, fillColor: "#22c55e", fillOpacity: 1 }).addTo(setupMap);
    if (pins.b) L.circleMarker(pins.b, { radius: 6, color: "#fff", weight: 2, fillColor: "#ef4444", fillOpacity: 1 }).addTo(setupMap);

    const updateStatus = (extra = "") => {
      const currentPins = (state.greenPins[prefix] && state.greenPins[prefix][hNum]) || {};
      const count = ["f", "c", "b"].filter(k => currentPins[k]).length;
      const polyCount = Array.isArray(currentPins.poly) ? currentPins.poly.length : 0;
      const shapeTag = polyCount >= 3 ? ` • Crop: ${polyCount} pts ✓` : (polyCount > 0 ? ` • Crop: ${polyCount}/3 pts` : "");
      statusEl.textContent = `Hole ${hNum}: ${count}/3 pins${shapeTag} • Zoom ${setupMap.getZoom()}${extra}`;
    };

    updateStatus();

    setupMap.on("zoomend", () => {
      if (!state.greenPins[prefix][hNum]) state.greenPins[prefix][hNum] = {};
      state.greenPins[prefix][hNum].zoom = setupMap.getZoom();
      updateStatus(" (Saving...)");

      clearTimeout(zoomSaveTimer);
      zoomSaveTimer = setTimeout(async () => {
        await saveState();
        updateStatus(" (Saved ✓)");
      }, 600);
    });

    setupMap.on("click", async (e) => {
      if (!state.greenPins[prefix][hNum]) state.greenPins[prefix][hNum] = {};
      const latlng = [
        Number(e.latlng.lat.toFixed(6)),
        Number(e.latlng.lng.toFixed(6))
      ];
      state.greenPins[prefix][hNum].zoom = setupMap.getZoom();

      if (activePinType === "poly") {
        if (!Array.isArray(state.greenPins[prefix][hNum].poly)) {
          state.greenPins[prefix][hNum].poly = [];
        }
        state.greenPins[prefix][hNum].poly.push(latlng);
      } else {
        state.greenPins[prefix][hNum][activePinType] = latlng;
        const order = ["f", "c", "b"];
        const nextIdx = (order.indexOf(activePinType) + 1) % 3;
        activePinType = order[nextIdx];
        document.querySelectorAll(".pin-mode-btn").forEach(b => {
          b.classList.toggle("active", b.dataset.pin === activePinType);
        });
      }

      refreshSetupMap(true);
      statusEl.textContent = `Hole ${hNum}: Saving...`;
      await saveState();
      updateStatus(" (Saved ✓)");
    });
  };

  document.querySelectorAll(".pin-mode-btn").forEach(btn => {
    btn.onclick = () => {
      activePinType = btn.dataset.pin;
      document.querySelectorAll(".pin-mode-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    };
  });

  const undoBtn = document.getElementById("undo-poly-pt-btn");
  if (undoBtn) {
    undoBtn.onclick = async () => {
      const prefix = cSel.value;
      const hNum = parseInt(hSel.value, 10);
      const holeObj = state.greenPins[prefix] && state.greenPins[prefix][hNum];
      if (holeObj && Array.isArray(holeObj.poly) && holeObj.poly.length > 0) {
        holeObj.poly.pop();
        refreshSetupMap(true);
        await saveState();
      }
    };
  }

  document.getElementById("clear-green-pins-btn").onclick = async () => {
    const prefix = cSel.value;
    const hNum = parseInt(hSel.value, 10);
    if (state.greenPins[prefix]) delete state.greenPins[prefix][hNum];
    activePinType = "f";
    document.querySelectorAll(".pin-mode-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.pin === "f");
    });
    refreshSetupMap(true);
    await saveState();
  };

  cSel.onchange = () => refreshSetupMap(false);
  hSel.onchange = () => refreshSetupMap(false);

  setTimeout(() => refreshSetupMap(false), 50);
}

function renderSetup() {
  populateCourseAndTee("sun-course-select", "sun-tee-select", state.sunCourse || "shs-white");
  populateCourseAndTee("mon-course-select", "mon-tee-select", state.monCourse || "hh-gold");

  document.getElementById("teamA-name").value = state.teamA;
  document.getElementById("teamB-name").value = state.teamB;
  for (let i = 0; i < 4; i++) {
    document.getElementById("pA" + i).value = state.playersA[i];
    document.getElementById("pB" + i).value = state.playersB[i];
  }

  const editor = document.getElementById("pairings-editor");
  editor.innerHTML = "";

  SESSIONS.forEach(s => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = "<h3>" + s.label + "</h3>";

    state.matches[s.id].forEach((m, mIdx) => {
      const row = document.createElement("div");
      row.className = "pairing-row";
      row.innerHTML = "<strong>Match " + (mIdx + 1) + "</strong><div class='grid-2' id='pair-" + s.id + "-" + mIdx + "'></div>";
      const grid = row.querySelector("#pair-" + s.id + "-" + mIdx);

      ["A", "B"].forEach(side => {
        const col = document.createElement("div");
        const arr = side === "A" ? m.aPlayers : m.bPlayers;
        const roster = side === "A" ? state.playersA : state.playersB;

        for (let slot = 0; slot < s.perSide; slot++) {
          const sel = document.createElement("select");
          sel.setAttribute("data-session", s.id);
          sel.setAttribute("data-match", mIdx);
          sel.setAttribute("data-side", side === "A" ? "aPlayers" : "bPlayers");
          sel.setAttribute("data-slot", slot);

          roster.forEach((pName, pIdx) => {
            const opt = document.createElement("option");
            opt.value = pIdx;
            opt.textContent = pName;
            if (arr[slot] === pIdx) opt.selected = true;
            sel.appendChild(opt);
          });
          col.appendChild(sel);
        }
        grid.appendChild(col);
      });
      card.appendChild(row);
    });
    editor.appendChild(card);
  });

  initSetupGreenMapper();
}

document.getElementById("join-btn").addEventListener("click", () => {
  connectRoom(document.getElementById("room-code-input").value);
});

document.getElementById("switch-room-btn").addEventListener("click", () => {
  localStorage.removeItem("golfRoomCode");
  location.reload();
});

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeTab = btn.dataset.tab;
    renderAll();
  });
});

document.getElementById("save-setup-btn").addEventListener("click", async () => {
  state.sunCourse = document.getElementById("sun-tee-select").value;
  state.monCourse = document.getElementById("mon-tee-select").value;
  state.teamA = document.getElementById("teamA-name").value || "the Memorial Men";
  state.teamB = document.getElementById("teamB-name").value || "Team Fungi's";
  state.playersA = [0, 1, 2, 3].map(i => document.getElementById("pA" + i).value || "Player A" + (i + 1));
  state.playersB = [0, 1, 2, 3].map(i => document.getElementById("pB" + i).value || "Player B" + (i + 1));

  document.querySelectorAll("#pairings-editor select").forEach(sel => {
    const sId = sel.getAttribute("data-session");
    const mIdx = sel.getAttribute("data-match");
    const side = sel.getAttribute("data-side");
    const slot = sel.getAttribute("data-slot");
    state.matches[sId][mIdx][side][slot] = parseInt(sel.value, 10);
  });

  await saveState();
  alert("Courses, Rosters, Lineups & GPS Saved!");
});

if (currentRoom) {
  connectRoom(currentRoom);
}
