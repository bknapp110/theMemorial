const SUPABASE_URL = "https://" + "nkbpxrrkthjtvsqnghja" + ".supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_6Os7FyQ05EHVMW1POffQEA_eMoC1hl4";
const SAT_TILE_URL = "https://" + "server.arcgisonline.com" + "/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
let APP_VERSION = "v52"

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js");
  let refreshing = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!refreshing) {
      refreshing = true;
      window.location.reload();
    }
  });
}

const HEADERS = {
  "apikey": SUPABASE_ANON_KEY,
  "Authorization": "Bearer " + SUPABASE_ANON_KEY,
  "Content-Type": "application/json"
};

const COURSE_CENTERS = {
  "ah":   [ 43.01620, -78.52380 ], // Arrowhead Golf Club (Akron, NY)
  "dh":   [ 42.92850, -78.71050 ], // Diamond Hawk Golf Club (Cheektowaga, NY)
  "go":   [ 43.04780, -78.71280 ], // Glen Oak Golf Course (East Amherst, NY)
  "hh":   [ 42.80680, -78.70620 ], // Harvest Hill (Orchard Park, NY)
  "ir":   [ 43.00580, -78.54530 ], // Links at Ivy Ridge (Akron, NY)
  "shs":  [ 43.19623, -79.02281 ], // Seneca Hickory Stick (Lewiston, NY)
  "th":   [ 43.00640, -78.15190 ], // Terry Hills East/North (Batavia, NY)
  "thns": [ 43.00640, -78.15190 ], // Terry Hills North/South (Batavia, NY)
  "thse": [ 43.00640, -78.15190 ], // Terry Hills South/East (Batavia, NY)
  "wbns": [ 43.20780, -78.68580 ], // Willowbrook North/South (Lockport, NY)
  "wbnw": [ 43.20850, -78.68650 ], // Willowbrook North/West (Lockport, NY)
  "wbsw": [ 43.20580, -78.68580 ]  // Willowbrook South/West (Lockport, NY)
};

const HARDCODED_GREENS = {
  "wbns": {
    1:  { c: [ 43.211608, -78.683211 ], t: null },
    2:  { c: [ 43.212380, -78.682126 ], t: null },
    3:  { c: [ 43.212585, -78.689348 ], t: null },
    4:  { c: [ 43.211587, -78.689065 ], t: null },
    5:  { c: [ 43.208950, -78.690092 ], t: null },
    6:  { c: [ 43.210302, -78.689227 ], t: null },
    7:  { c: [ 43.211616, -78.685730 ], t: null },
    8:  { c: [ 43.209592, -78.688099 ], t: null },
    9:  { c: [ 43.209909, -78.682282 ], t: null },
    10: { c: [ 43.204873, -78.684236 ], t: null },
    11: { c: [ 43.204677, -78.689697 ], t: null },
    12: { c: [ 43.203327, -78.689901 ], t: null },
    13: { c: [ 43.201992, -78.685691 ], t: null },
    14: { c: [ 43.204061, -78.689211 ], t: null },
    15: { c: [ 43.203773, -78.686159 ], t: null },
    16: { c: [ 43.204297, -78.685632 ], t: null },
    17: { c: [ 43.207117, -78.680867 ], t: null },
    18: { c: [ 43.209367, -78.681208 ], t: null }
  },
  "wbnw": {
    1:  { c: [ 43.211608, -78.683211 ], t: null },
    2:  { c: [ 43.212380, -78.682126 ], t: null },
    3:  { c: [ 43.212585, -78.689348 ], t: null },
    4:  { c: [ 43.211587, -78.689065 ], t: null },
    5:  { c: [ 43.208950, -78.690092 ], t: null },
    6:  { c: [ 43.210302, -78.689227 ], t: null },
    7:  { c: [ 43.211616, -78.685730 ], t: null },
    8:  { c: [ 43.209592, -78.688099 ], t: null },
    9:  { c: [ 43.209909, -78.682282 ], t: null },
    10: { c: [ 43.207982, -78.687674 ], t: null },
    11: { c: [ 43.206762, -78.690711 ], t: null },
    12: { c: [ 43.207181, -78.686479 ], t: null },
    13: { c: [ 43.205457, -78.690013 ], t: null },
    14: { c: [ 43.205313, -78.686508 ], t: null },
    15: { c: [ 43.206556, -78.685638 ], t: null },
    16: { c: [ 43.207282, -78.684325 ], t: null },
    17: { c: [ 43.205099, -78.685288 ], t: null },
    18: { c: [ 43.207469, -78.682878 ], t: null }
  },
  "wbsw": {
    1:  { c: [ 43.204873, -78.684236 ], t: null },
    2:  { c: [ 43.204677, -78.689697 ], t: null },
    3:  { c: [ 43.203327, -78.689901 ], t: null },
    4:  { c: [ 43.201992, -78.685691 ], t: null },
    5:  { c: [ 43.204061, -78.689211 ], t: null },
    6:  { c: [ 43.203773, -78.686159 ], t: null },
    7:  { c: [ 43.204297, -78.685632 ], t: null },
    8:  { c: [ 43.207117, -78.680867 ], t: null },
    9:  { c: [ 43.209367, -78.681208 ], t: null },
    10: { c: [ 43.207982, -78.687674 ], t: null },
    11: { c: [ 43.206762, -78.690711 ], t: null },
    12: { c: [ 43.207181, -78.686479 ], t: null },
    13: { c: [ 43.205457, -78.690013 ], t: null },
    14: { c: [ 43.205313, -78.686508 ], t: null },
    15: { c: [ 43.206556, -78.685638 ], t: null },
    16: { c: [ 43.207282, -78.684325 ], t: null },
    17: { c: [ 43.205099, -78.685288 ], t: null },
    18: { c: [ 43.207469, -78.682878 ], t: null }
  },
  "shs": {
    1:  { c: [ 43.191209, -79.020023 ], t: null },
    2:  { c: [ 43.186084, -79.020728 ], t: null },
    3:  { c: [ 43.187523, -79.021780 ], t: null },
    4:  { c: [ 43.188648, -79.025889 ], t: null },
    5:  { c: [ 43.189106, -79.021672 ], t: null },
    6:  { c: [ 43.192014, -79.023420 ], t: null },
    7:  { c: [ 43.189567, -79.024575 ], t: null },
    8:  { c: [ 43.193406, -79.025275 ], t: null },
    9:  { c: [ 43.193622, -79.023943 ], t: null },
    10: { c: [ 43.198441, -79.024196 ], t: null },
    11: { c: [ 43.200639, -79.024858 ], t: null },
    12: { c: [ 43.206347, -79.025273 ], t: null },
    13: { c: [ 43.205844, -79.022781 ], t: null },
    14: { c: [ 43.201912, -79.022206 ], t: null },
    15: { c: [ 43.204428, -79.023926 ], t: null },
    16: { c: [ 43.203132, -79.024685 ], t: null },
    17: { c: [ 43.198970, -79.024510 ], t: null },
    18: { c: [ 43.194129, -79.023843 ], t: null }
  },
  "hh": {
    1:  { c: [ 42.807666, -78.699156 ], t: null },
    2:  { c: [ 42.808480, -78.705499 ], t: null },
    3:  { c: [ 42.805446, -78.706414 ], t: null },
    4:  { c: [ 42.808364, -78.707474 ], t: null },
    5:  { c: [ 42.809038, -78.709588 ], t: null },
    6:  { c: [ 42.810288, -78.704562 ], t: null },
    7:  { c: [ 42.808728, -78.704405 ], t: null },
    8:  { c: [ 42.807797, -78.699916 ], t: null },
    9:  { c: [ 42.804436, -78.698672 ], t: null },
    10: { c: [ 42.803562, -78.706348 ], t: null },
    11: { c: [ 42.806547, -78.708945 ], t: null },
    12: { c: [ 42.807474, -78.708956 ], t: null },
    13: { c: [ 42.807444, -78.714744 ], t: null },
    14: { c: [ 42.807706, -78.710401 ], t: null },
    15: { c: [ 42.806490, -78.713193 ], t: null },
    16: { c: [ 42.805746, -78.709884 ], t: null },
    17: { c: [ 42.804303, -78.708471 ], t: null },
    18: { c: [ 42.803564, -78.700125 ], t: null }
  },
  "go": {
    1:  { c: [ 43.045295, -78.713676 ], t: null },
    2:  { c: [ 43.044924, -78.712874 ], t: null },
    3:  { c: [ 43.043797, -78.716369 ], t: null },
    4:  { c: [ 43.041804, -78.719635 ], t: null },
    5:  { c: [ 43.045583, -78.715756 ], t: null },
    6:  { c: [ 43.048862, -78.716581 ], t: null },
    7:  { c: [ 43.046977, -78.719654 ], t: null },
    8:  { c: [ 43.048461, -78.719817 ], t: null },
    9:  { c: [ 43.049748, -78.716072 ], t: null },
    10: { c: [ 43.048862, -78.709642 ], t: null },
    11: { c: [ 43.053327, -78.708032 ], t: null },
    12: { c: [ 43.054016, -78.705597 ], t: null },
    13: { c: [ 43.051086, -78.707346 ], t: null },
    14: { c: [ 43.049147, -78.708774 ], t: null },
    15: { c: [ 43.047976, -78.711623 ], t: null },
    16: { c: [ 43.045263, -78.708919 ], t: null },
    17: { c: [ 43.045261, -78.711629 ], t: null },
    18: { c: [ 43.049202, -78.713803 ], t: null }
  },
  "ah": {
    1:  { c: [ 43.017041, -78.523701 ], t: null },
    2:  { c: [ 43.019232, -78.519400 ], t: null },
    3:  { c: [ 43.018003, -78.523521 ], t: null },
    4:  { c: [ 43.017533, -78.525460 ], t: null },
    5:  { c: [ 43.019426, -78.521799 ], t: null },
    6:  { c: [ 43.018868, -78.526700 ], t: null },
    7:  { c: [ 43.019720, -78.528344 ], t: null },
    8:  { c: [ 43.019004, -78.528378 ], t: null },
    9:  { c: [ 43.014313, -78.527217 ], t: null },
    10: { c: [ 43.015581, -78.523008 ], t: null },
    11: { c: [ 43.017119, -78.521446 ], t: null },
    12: { c: [ 43.017955, -78.519350 ], t: null },
    13: { c: [ 43.014124, -78.519813 ], t: null },
    14: { c: [ 43.012309, -78.521398 ], t: null },
    15: { c: [ 43.016940, -78.520187 ], t: null },
    16: { c: [ 43.015888, -78.522549 ], t: null },
    17: { c: [ 43.013314, -78.522987 ], t: null },
    18: { c: [ 43.011980, -78.526951 ], t: null }
  },
  "dh": {
    1:  { c: [ 42.931949, -78.713848 ], t: [ 42.928468, -78.714429 ] },
    2:  { c: [ 42.934485, -78.713176 ], t: [ 42.932261, -78.714473 ] },
    3:  { c: [ 42.932588, -78.713590 ], t: [ 42.934035, -78.712556 ] },
    4:  { c: [ 42.929218, -78.713381 ], t: [ 42.932375, -78.712764 ] },
    5:  { c: [ 42.933933, -78.711456 ], t: [ 42.929566, -78.712293 ] },
    6:  { c: [ 42.932603, -78.711018 ], t: [ 42.933752, -78.710925 ] },
    7:  { c: [ 42.929235, -78.711763 ], t: [ 42.931955, -78.710825 ] },
    8:  { c: [ 42.928757, -78.706575 ], t: [ 42.929503, -78.710391 ] },
    9:  { c: [ 42.928534, -78.711834 ], t: [ 42.928357, -78.706689 ] },
    10: { c: [ 42.923581, -78.708890 ], t: [ 42.927427, -78.710233 ] },
    11: { c: [ 42.926538, -78.706197 ], t: [ 42.923787, -78.707759 ] },
    12: { c: [ 42.924022, -78.705872 ], t: [ 42.926518, -78.705496 ] },
    13: { c: [ 42.923775, -78.707154 ], t: [ 42.923500, -78.705517 ] },
    14: { c: [ 42.927531, -78.709497 ], t: [ 42.923788, -78.708141 ] },
    15: { c: [ 42.924679, -78.710262 ], t: [ 42.927317, -78.710544 ] },
    16: { c: [ 42.922485, -78.714637 ], t: [ 42.923957, -78.711374 ] },
    17: { c: [ 42.924068, -78.713580 ], t: [ 42.923016, -78.714928 ] },
    18: { c: [ 42.927705, -78.713140 ], t: [ 42.924213, -78.713152 ] }
  },
  "th": {
    1:  { c: null, t: null }, 2:  { c: null, t: null }, 3:  { c: null, t: null },
    4:  { c: null, t: null }, 5:  { c: null, t: null }, 6:  { c: null, t: null },
    7:  { c: null, t: null }, 8:  { c: null, t: null }, 9:  { c: null, t: null },
    10: { c: null, t: null }, 11: { c: null, t: null }, 12: { c: null, t: null },
    13: { c: null, t: null }, 14: { c: null, t: null }, 15: { c: null, t: null },
    16: { c: null, t: null }, 17: { c: null, t: null }, 18: { c: null, t: null }
  },
  "thns": {
    1:  { c: null, t: null }, 2:  { c: null, t: null }, 3:  { c: null, t: null },
    4:  { c: null, t: null }, 5:  { c: null, t: null }, 6:  { c: null, t: null },
    7:  { c: null, t: null }, 8:  { c: null, t: null }, 9:  { c: null, t: null },
    10: { c: null, t: null }, 11: { c: null, t: null }, 12: { c: null, t: null },
    13: { c: null, t: null }, 14: { c: null, t: null }, 15: { c: null, t: null },
    16: { c: null, t: null }, 17: { c: null, t: null }, 18: { c: null, t: null }
  },
  "thse": {
    1:  { c: null, t: null }, 2:  { c: null, t: null }, 3:  { c: null, t: null },
    4:  { c: null, t: null }, 5:  { c: null, t: null }, 6:  { c: null, t: null },
    7:  { c: null, t: null }, 8:  { c: null, t: null }, 9:  { c: null, t: null },
    10: { c: null, t: null }, 11: { c: null, t: null }, 12: { c: null, t: null },
    13: { c: null, t: null }, 14: { c: null, t: null }, 15: { c: null, t: null },
    16: { c: null, t: null }, 17: { c: null, t: null }, 18: { c: null, t: null }
  },
    "ir": {
    1:  { c: null, t: null }, 2:  { c: null, t: null }, 3:  { c: null, t: null },
    4:  { c: null, t: null }, 5:  { c: null, t: null }, 6:  { c: null, t: null },
    7:  { c: null, t: null }, 8:  { c: null, t: null }, 9:  { c: null, t: null },
    10: { c: null, t: null }, 11: { c: null, t: null }, 12: { c: null, t: null },
    13: { c: null, t: null }, 14: { c: null, t: null }, 15: { c: null, t: null },
    16: { c: null, t: null }, 17: { c: null, t: null }, 18: { c: null, t: null }
  }
};

const COURSES = {

  "shs-black": {
    name: "Seneca Hickory Stick - Black",
    f9Yds: [ 399, 620, 207, 435, 400, 420, 342, 546, 152 ],
    b9Yds: [ 444, 164, 496, 196, 580, 380, 216, 392, 578 ],
    f9Par: [ 4, 5, 3, 4, 4, 4, 4, 5, 3 ],
    b9Par: [ 4, 3, 5, 3, 5, 4, 3, 4, 5 ]
  },
  "shs-blue": {
    name: "Seneca Hickory Stick - Blue",
    f9Yds: [ 375, 610, 178, 414, 366, 403, 324, 516, 146 ],
    b9Yds: [ 420, 144, 476, 167, 553, 370, 201, 384, 559 ],
    f9Par: [ 4, 5, 3, 4, 4, 4, 4, 5, 3 ],
    b9Par: [ 4, 3, 5, 3, 5, 4, 3, 4, 5 ]
  },
  "shs-white": {
    name: "Seneca Hickory Stick - White",
    f9Yds: [ 360, 540, 146, 408, 361, 384, 307, 490, 136 ],
    b9Yds: [ 386, 131, 472, 157, 518, 359, 180, 373, 551 ],
    f9Par: [ 4, 5, 3, 4, 4, 4, 4, 5, 3 ],
    b9Par: [ 4, 3, 5, 3, 5, 4, 3, 4, 5 ]
  },
  "shs-green": {
    name: "Seneca Hickory Stick - Green",
    f9Yds: [ 320, 532, 115, 379, 339, 358, 300, 480, 129 ],
    b9Yds: [ 375, 118, 435, 136, 508, 310, 171, 360, 532 ],
    f9Par: [ 4, 5, 3, 4, 4, 4, 4, 5, 3 ],
    b9Par: [ 4, 3, 5, 3, 5, 4, 3, 4, 5 ]
  },
    "ah-blue": {
    name: "Arrowhead - Blue",
    f9Yds: [ 555, 420, 376, 149, 371, 362, 329, 182, 480 ],
    b9Yds: [ 488, 424, 164, 410, 317, 530, 193, 355, 415 ],
    f9Par: [ 5, 4, 4, 3, 4, 4, 4, 3, 5 ],
    b9Par: [ 5, 4, 3, 4, 4, 5, 3, 4, 4 ]
  },
  "ah-white": {
    name: "Arrowhead - White",
    f9Yds: [ 531, 395, 351, 121, 350, 339, 317, 166, 452 ],
    b9Yds: [ 465, 396, 151, 392, 281, 506, 188, 320, 393 ],
    f9Par: [ 5, 4, 4, 3, 4, 4, 4, 3, 5 ],
    b9Par: [ 5, 4, 3, 4, 4, 5, 3, 4, 4 ]
  },
  "ah-gold": {
    name: "Arrowhead - Gold",
    f9Yds: [ 486, 356, 327, 100, 317, 305, 285, 148, 396 ],
    b9Yds: [ 418, 365, 134, 360, 255, 470, 157, 306, 363 ],
    f9Par: [ 5, 4, 4, 3, 4, 4, 4, 3, 5 ],
    b9Par: [ 5, 4, 3, 4, 4, 5, 3, 4, 4 ]
  },
  "ah-red": {
    name: "Arrowhead - Red",
    f9Yds: [ 455, 323, 302, 87, 276, 280, 247, 119, 349 ],
    b9Yds: [ 370, 339, 107, 331, 240, 430, 125, 283, 334 ],
    f9Par: [ 5, 4, 4, 3, 4, 4, 4, 3, 5 ],
    b9Par: [ 5, 4, 3, 4, 4, 5, 3, 4, 4 ]
  },
  "dh-black": {
    name: "Diamond Hawk - Black",
    f9Yds: [ 447, 370, 230, 424, 589, 185, 391, 415, 511 ],
    b9Yds: [ 540, 418, 352, 158, 575, 381, 392, 224, 469 ],
    f9Par: [ 4, 4, 3, 4, 5, 3, 4, 4, 5 ],
    b9Par: [ 5, 4, 4, 3, 5, 4, 4, 3, 4 ]
  },
  "dh-gold": {
    name: "Diamond Hawk - Gold",
    f9Yds: [ 425, 348, 216, 402, 567, 170, 369, 393, 489 ],
    b9Yds: [ 518, 396, 330, 145, 553, 359, 370, 209, 434 ],
    f9Par: [ 4, 4, 3, 4, 5, 3, 4, 4, 5 ],
    b9Par: [ 5, 4, 4, 3, 5, 4, 4, 3, 4 ]
  },
  "dh-green": {
    name: "Diamond Hawk - Green",
    f9Yds: [ 397, 320, 201, 374, 539, 150, 341, 365, 461 ],
    b9Yds: [ 490, 368, 302, 126, 525, 331, 342, 189, 434 ],
    f9Par: [ 4, 4, 3, 4, 5, 3, 4, 4, 5 ],
    b9Par: [ 5, 4, 4, 3, 5, 4, 4, 3, 4 ]
  },
  "dh-silver": {
    name: "Diamond Hawk - Silver",
    f9Yds: [ 365, 288, 181, 342, 507, 128, 309, 333, 429 ],
    b9Yds: [ 458, 336, 270, 103, 493, 299, 310, 167, 374 ],
    f9Par: [ 4, 4, 3, 4, 5, 3, 4, 4, 5 ],
    b9Par: [ 5, 4, 4, 3, 5, 4, 4, 3, 4 ]
  },
  "ir-blue": {
    name: "Links at Ivy Ridge - Blue",
    f9Yds: [ 392, 448, 516, 386, 197, 607, 406, 164, 434 ],
    b9Yds: [ 397, 338, 217, 548, 511, 180, 422, 429, 413 ],
    f9Par: [ 4, 4, 5, 4, 3, 5, 4, 3, 4 ],
    b9Par: [ 4, 4, 3, 5, 5, 3, 4, 4, 4 ]
  },
  "ir-white": {
    name: "Links at Ivy Ridge - White",
    f9Yds: [ 359, 409, 478, 362, 172, 566, 368, 144, 390 ],
    b9Yds: [ 370, 308, 184, 516, 480, 174, 396, 402, 368 ],
    f9Par: [ 4, 4, 5, 4, 3, 5, 4, 3, 4 ],
    b9Par: [ 4, 4, 3, 5, 5, 3, 4, 4, 4 ]
  },
  "ir-white-gold": {
    name: "Links at Ivy Ridge - White/Gold",
    f9Yds: [ 328, 374, 478, 362, 172, 506, 368, 144, 352 ],
    b9Yds: [ 326, 308, 184, 450, 480, 146, 358, 402, 368 ],
    f9Par: [ 4, 4, 5, 4, 3, 5, 4, 3, 4 ],
    b9Par: [ 4, 4, 3, 5, 5, 3, 4, 4, 4 ]
  },
  "ir-gold": {
    name: "Links at Ivy Ridge - Gold",
    f9Yds: [ 328, 374, 434, 328, 159, 506, 334, 124, 352 ],
    b9Yds: [ 326, 282, 159, 450, 430, 146, 358, 358, 336 ],
    f9Par: [ 4, 4, 5, 4, 3, 5, 4, 3, 4 ],
    b9Par: [ 4, 4, 3, 5, 5, 3, 4, 4, 4 ]
  },
  "ir-gold-red": {
    name: "Links at Ivy Ridge - Gold/Red",
    f9Yds: [ 282, 313, 381, 328, 159, 450, 334, 124, 320 ],
    b9Yds: [ 290, 282, 159, 410, 430, 146, 358, 336, 336 ],
    f9Par: [ 4, 4, 5, 4, 3, 5, 4, 3, 4 ],
    b9Par: [ 4, 4, 3, 5, 5, 3, 4, 4, 4 ]
  },
  "ir-red": {
    name: "Links at Ivy Ridge - Red",
    f9Yds: [ 282, 313, 381, 300, 148, 450, 296, 108, 320 ],
    b9Yds: [ 290, 252, 147, 410, 397, 130, 303, 330, 297 ],
    f9Par: [ 4, 4, 5, 4, 3, 5, 4, 3, 4 ],
    b9Par: [ 4, 4, 3, 5, 5, 3, 4, 4, 4 ]
  },
    "go-1": {
    name: "Glen Oak - Tee #1",
    f9Yds: [ 540, 195, 445, 390, 590, 445, 365, 185, 450 ],
    b9Yds: [ 440, 540, 210, 450, 445, 225, 420, 400, 575 ],
    f9Par: [ 5, 3, 4, 4, 5, 4, 4, 3, 4 ],
    b9Par: [ 4, 5, 3, 4, 4, 3, 4, 4, 5 ]
  },
  "go-2": {
    name: "Glen Oak - Tee #2",
    f9Yds: [ 505, 180, 410, 370, 540, 415, 335, 175, 400 ],
    b9Yds: [ 410, 510, 170, 405, 385, 205, 400, 360, 545 ],
    f9Par: [ 5, 3, 4, 4, 5, 4, 4, 3, 4 ],
    b9Par: [ 4, 5, 3, 4, 4, 3, 4, 4, 5 ]
  },
  "go-3": {
    name: "Glen Oak - Tee #3",
    f9Yds: [ 480, 170, 375, 340, 500, 390, 310, 160, 360 ],
    b9Yds: [ 375, 470, 155, 370, 340, 185, 370, 330, 490 ],
    f9Par: [ 5, 3, 4, 4, 5, 4, 4, 3, 4 ],
    b9Par: [ 4, 5, 3, 4, 4, 3, 4, 4, 5 ]
  },
  "go-4": {
    name: "Glen Oak - Tee #4",
    f9Yds: [ 450, 145, 345, 290, 450, 340, 290, 145, 320 ],
    b9Yds: [ 340, 440, 140, 350, 320, 170, 340, 295, 450 ],
    f9Par: [ 5, 3, 4, 4, 5, 4, 4, 3, 4 ],
    b9Par: [ 4, 5, 3, 4, 4, 3, 4, 4, 5 ]
  },
  "go-5": {
    name: "Glen Oak - Tee #5",
    f9Yds: [ 360, 135, 300, 260, 390, 310, 260, 125, 285 ],
    b9Yds: [ 290, 390, 120, 305, 280, 150, 305, 270, 405 ],
    f9Par: [ 5, 3, 4, 4, 5, 4, 4, 3, 4 ],
    b9Par: [ 4, 5, 3, 4, 4, 3, 4, 4, 5 ]
  },
  "go-6": {
    name: "Glen Oak - Tee #6",
    f9Yds: [ 315, 115, 265, 225, 335, 260, 225, 105, 250 ],
    b9Yds: [ 260, 350, 110, 270, 250, 125, 270, 240, 355 ],
    f9Par: [ 5, 3, 4, 4, 5, 4, 4, 3, 4 ],
    b9Par: [ 4, 5, 3, 4, 4, 3, 4, 4, 5 ]
  },
  "go-7": {
    name: "Glen Oak - Tee #7",
    f9Yds: [ 280, 95, 225, 195, 290, 230, 200, 90, 215 ],
    b9Yds: [ 225, 300, 95, 235, 220, 105, 235, 210, 310 ],
    f9Par: [ 5, 3, 4, 4, 5, 4, 4, 3, 4 ],
    b9Par: [ 4, 5, 3, 4, 4, 3, 4, 4, 5 ]
  },
  "go-8": {
    name: "Glen Oak - Tee #8",
    f9Yds: [ 225, 80, 190, 160, 250, 190, 180, 75, 185 ],
    b9Yds: [ 190, 250, 75, 200, 185, 85, 200, 180, 260 ],
    f9Par: [ 5, 3, 4, 4, 5, 4, 4, 3, 4 ],
    b9Par: [ 4, 5, 3, 4, 4, 3, 4, 4, 5 ]
  },
  "hh-black": {
    name: "Harvest Hill - Black",
    f9Yds: [ 435, 550, 430, 405, 175, 510, 200, 360, 431 ],
    b9Yds: [ 540, 410, 175, 575, 380, 210, 450, 230, 555 ],
    f9Par: [ 4, 5, 4, 4, 3, 5, 3, 4, 4 ],
    b9Par: [ 5, 4, 3, 5, 4, 3, 4, 3, 5 ]
  },
  "hh-gold": {
    name: "Harvest Hill - Gold",
    f9Yds: [ 415, 463, 401, 353, 149, 475, 161, 331, 414 ],
    b9Yds: [ 520, 385, 149, 546, 350, 187, 420, 200, 514 ],
    f9Par: [ 4, 5, 4, 4, 3, 5, 3, 4, 4 ],
    b9Par: [ 5, 4, 3, 5, 4, 3, 4, 3, 5 ]
  },
  "hh-silver": {
    name: "Harvest Hill - Silver",
    f9Yds: [ 388, 440, 332, 330, 149, 447, 125, 311, 384 ],
    b9Yds: [ 490, 353, 130, 450, 300, 163, 375, 165, 480 ],
    f9Par: [ 4, 5, 4, 4, 3, 5, 3, 4, 4 ],
    b9Par: [ 5, 4, 3, 5, 4, 3, 4, 3, 5 ]
  },
  "hh-bronze": {
    name: "Harvest Hill - Bronze",
    f9Yds: [ 354, 398, 299, 290, 122, 350, 97, 269, 347 ],
    b9Yds: [ 460, 276, 106, 424, 263, 142, 321, 138, 446 ],
    f9Par: [ 4, 5, 4, 4, 3, 5, 3, 4, 4 ],
    b9Par: [ 5, 4, 3, 5, 4, 3, 4, 3, 5 ]
  },
  "th-blue": {
    name: "Terry Hills (East/North) - Blue",
    f9Yds: [ 341, 273, 120, 540, 162, 537, 182, 285, 504 ],
    b9Yds: [ 366, 487, 184, 312, 132, 298, 433, 391, 502 ],
    f9Par: [ 4, 4, 3, 5, 3, 5, 3, 4, 5 ],
    b9Par: [ 4, 5, 3, 4, 3, 4, 4, 4, 5 ]
  },
  "th-white": {
    name: "Terry Hills (East/North) - White",
    f9Yds: [ 335, 261, 112, 534, 150, 526, 172, 265, 494 ],
    b9Yds: [ 337, 467, 155, 291, 120, 284, 404, 349, 485 ],
    f9Par: [ 4, 4, 3, 5, 3, 5, 3, 4, 5 ],
    b9Par: [ 4, 5, 3, 4, 3, 4, 4, 4, 5 ]
  },
    "th-gold": {
    name: "Terry Hills (East/North) - Gold",
    f9Yds: [ 329, 248, 104, 509, 138, 472, 162, 256, 369 ],
    b9Yds: [ 298, 425, 125, 257, 102, 263, 345, 333, 404 ],
    f9Par: [ 4, 4, 3, 5, 3, 5, 3, 4, 5 ],
    b9Par: [ 4, 5, 3, 4, 3, 4, 4, 4, 5 ]
  },
  "th-red": {
    name: "Terry Hills (East/North) - Red",
    f9Yds: [ 320, 243, 96, 505, 126, 467, 152, 247, 364 ],
    b9Yds: [ 287, 417, 117, 250, 96, 257, 337, 324, 398 ],
    f9Par: [ 4, 4, 3, 5, 3, 5, 3, 4, 5 ],
    b9Par: [ 4, 5, 3, 4, 3, 4, 4, 4, 5 ]
  },
    "thns-blue": {
    name: "Terry Hills (North/South) - Blue",
    f9Yds: [ 366, 487, 184, 312, 132, 298, 433, 391, 502 ],
    b9Yds: [ 316, 521, 366, 134, 346, 486, 157, 403, 333 ],
    f9Par: [ 4, 5, 3, 4, 3, 4, 4, 4, 5 ],
    b9Par: [ 4, 5, 4, 3, 4, 5, 3, 4, 4 ]
  },
  "thns-white": {
    name: "Terry Hills (North/South) - White",
    f9Yds: [ 337, 467, 155, 291, 120, 284, 404, 349, 485 ],
    b9Yds: [ 306, 500, 335, 127, 339, 457, 137, 390, 318 ],
    f9Par: [ 4, 5, 3, 4, 3, 4, 4, 4, 5 ],
    b9Par: [ 4, 5, 4, 3, 4, 5, 3, 4, 4 ]
  },
  "thns-gold": {
    name: "Terry Hills (North/South) - Gold",
    f9Yds: [ 298, 425, 125, 257, 102, 263, 345, 333, 404 ],
    b9Yds: [ 296, 470, 288, 120, 280, 389, 120, 336, 303 ],
    f9Par: [ 4, 5, 3, 4, 3, 4, 4, 4, 5 ],
    b9Par: [ 4, 5, 4, 3, 4, 5, 3, 4, 4 ]
  },
  "thns-red": {
    name: "Terry Hills (North/South) - Red",
    f9Yds: [ 287, 417, 117, 250, 96, 257, 337, 324, 398 ],
    b9Yds: [ 286, 460, 283, 113, 275, 383, 112, 328, 267 ],
    f9Par: [ 4, 5, 3, 4, 3, 4, 4, 4, 5 ],
    b9Par: [ 4, 5, 4, 3, 4, 5, 3, 4, 4 ]
  },
  "thse-blue": {
    name: "Terry Hills (South/East) - Blue",
    f9Yds: [ 316, 521, 366, 134, 346, 486, 157, 403, 333 ],
    b9Yds: [ 341, 273, 120, 540, 162, 537, 182, 285, 504 ],
    f9Par: [ 4, 5, 4, 3, 4, 5, 3, 4, 4 ],
    b9Par: [ 4, 4, 3, 5, 3, 5, 3, 4, 5 ]
  },
  "thse-white": {
    name: "Terry Hills (South/East) - White",
    f9Yds: [ 306, 500, 335, 127, 339, 457, 137, 390, 318 ],
    b9Yds: [ 335, 261, 112, 534, 150, 526, 172, 265, 494 ],
    f9Par: [ 4, 5, 4, 3, 4, 5, 3, 4, 4 ],
    b9Par: [ 4, 4, 3, 5, 3, 5, 3, 4, 5 ]
  },
  "thse-gold": {
    name: "Terry Hills (South/East) - Gold",
    f9Yds: [ 296, 470, 288, 120, 280, 389, 120, 336, 303 ],
    b9Yds: [ 329, 248, 104, 509, 138, 472, 162, 256, 369 ],
    f9Par: [ 4, 5, 4, 3, 4, 5, 3, 4, 4 ],
    b9Par: [ 4, 4, 3, 5, 3, 5, 3, 4, 5 ]
  },
  "thse-red": {
    name: "Terry Hills (South/East) - Red",
    f9Yds: [ 286, 460, 283, 113, 275, 383, 112, 328, 267 ],
    b9Yds: [ 320, 243, 96, 505, 126, 467, 152, 247, 364 ],
    f9Par: [ 4, 5, 4, 3, 4, 5, 3, 4, 4 ],
    b9Par: [ 4, 4, 3, 5, 3, 5, 3, 4, 5 ]
  },
  "wbns-black": {
    name: "Willowbrook (North/South) - Black",
    f9Yds: [ 365, 202, 525, 162, 442, 383, 360, 363, 535 ],
    b9Yds: [ 467, 374, 163, 534, 382, 308, 164, 516, 144 ],
    f9Par: [ 4, 3, 5, 3, 4, 4, 4, 4, 5 ],
    b9Par: [ 5, 4, 3, 5, 4, 4, 3, 5, 3 ]
  },
  "wbns-green": {
    name: "Willowbrook (North/South) - Green",
    f9Yds: [ 350, 180, 491, 150, 427, 373, 348, 343, 521 ],
    b9Yds: [ 455, 358, 150, 523, 364, 304, 152, 505, 130 ],
    f9Par: [ 4, 3, 5, 3, 4, 4, 4, 4, 5 ],
    b9Par: [ 5, 4, 3, 5, 4, 4, 3, 5, 3 ]
  },
  "wbns-white": {
    name: "Willowbrook (North/South) - White",
    f9Yds: [ 330, 150, 480, 132, 406, 361, 336, 310, 493 ],
    b9Yds: [ 442, 350, 140, 482, 337, 294, 134, 457, 113 ],
    f9Par: [ 4, 3, 5, 3, 4, 4, 4, 4, 5 ],
    b9Par: [ 5, 4, 3, 5, 4, 4, 3, 5, 3 ]
  },
  "wbns-yellow": {
    name: "Willowbrook (North/South) - Yellow",
    f9Yds: [ 298, 140, 451, 108, 370, 321, 294, 283, 401 ],
    b9Yds: [ 376, 319, 118, 439, 272, 260, 106, 368, 95 ],
    f9Par: [ 4, 3, 5, 3, 4, 4, 4, 4, 5 ],
    b9Par: [ 5, 4, 3, 5, 4, 4, 3, 5, 3 ]
  },
  "wbnw-black": {
    name: "Willowbrook (North/West) - Black",
    f9Yds: [ 365, 202, 525, 162, 442, 383, 360, 363, 535 ],
    b9Yds: [ 526, 390, 380, 409, 368, 197, 164, 360, 394 ],
    f9Par: [ 4, 3, 5, 3, 4, 4, 4, 4, 5 ],
    b9Par: [ 5, 4, 4, 4, 4, 3, 3, 4, 4 ]
  },
  "wbnw-green": {
    name: "Willowbrook (North/West) - Green",
    f9Yds: [ 350, 180, 491, 150, 427, 373, 348, 343, 521 ],
    b9Yds: [ 516, 375, 360, 401, 338, 182, 150, 344, 388 ],
    f9Par: [ 4, 3, 5, 3, 4, 4, 4, 4, 5 ],
    b9Par: [ 5, 4, 4, 4, 4, 3, 3, 4, 4 ]
  },
  "wbnw-white": {
    name: "Willowbrook (North/West) - White",
    f9Yds: [ 330, 150, 480, 132, 406, 361, 336, 310, 493 ],
    b9Yds: [ 504, 320, 340, 353, 328, 167, 142, 333, 323 ],
    f9Par: [ 4, 3, 5, 3, 4, 4, 4, 4, 5 ],
    b9Par: [ 5, 4, 4, 4, 4, 3, 3, 4, 4 ]
  },
  "wbnw-yellow": {
    name: "Willowbrook (North/West) - Yellow",
    f9Yds: [ 298, 140, 451, 108, 370, 321, 294, 283, 401 ],
    b9Yds: [ 451, 278, 269, 322, 272, 136, 130, 275, 307 ],
    f9Par: [ 4, 3, 5, 3, 4, 4, 4, 4, 5 ],
    b9Par: [ 5, 4, 4, 4, 4, 3, 3, 4, 4 ]
  },
  "wbsw-black": {
    name: "Willowbrook (South/West) - Black",
    f9Yds: [ 467, 374, 163, 534, 382, 308, 164, 516, 144 ],
    b9Yds: [ 526, 390, 380, 409, 368, 197, 164, 360, 394 ],
    f9Par: [ 5, 4, 3, 5, 4, 4, 3, 5, 3 ],
    b9Par: [ 5, 4, 4, 4, 4, 3, 3, 4, 4 ]
  },
  "wbsw-green": {
    name: "Willowbrook (South/West) - Green",
    f9Yds: [ 455, 358, 150, 523, 364, 304, 152, 505, 130 ],
    b9Yds: [ 516, 375, 360, 401, 338, 182, 150, 344, 388 ],
    f9Par: [ 5, 4, 3, 5, 4, 4, 3, 5, 3 ],
    b9Par: [ 5, 4, 4, 4, 4, 3, 3, 4, 4 ]
  },
  "wbsw-white": {
    name: "Willowbrook (South/West) - White",
    f9Yds: [ 442, 350, 140, 482, 337, 294, 134, 457, 113 ],
    b9Yds: [ 504, 320, 340, 353, 328, 167, 142, 333, 323 ],
    f9Par: [ 5, 4, 3, 5, 4, 4, 3, 5, 3 ],
    b9Par: [ 5, 4, 4, 4, 4, 3, 3, 4, 4 ]
  },
  "wbsw-yellow": {
    name: "Willowbrook (South/West) - Yellow",
    f9Yds: [ 376, 319, 118, 439, 272, 260, 106, 368, 95 ],
    b9Yds: [ 451, 278, 269, 322, 272, 136, 130, 275, 307 ],
    f9Par: [ 5, 4, 3, 5, 4, 4, 3, 5, 3 ],
    b9Par: [ 5, 4, 4, 4, 4, 3, 3, 4, 4 ]
  }
};

const SESSIONS = [
  { id: "sun-f9", day: "sun", nine: "f9", label: "Sunday Front 9 (2v2 Best Ball)", startHole: 1, matchCount: 2, perSide: 2 },
  { id: "sun-b9", day: "sun", nine: "b9", label: "Sunday Back 9 (2v2 Shamble)", startHole: 10, matchCount: 2, perSide: 2 },
  { id: "mon-f9", day: "mon", nine: "f9", label: "Monday Front 9 (2v2 Scramble)", startHole: 1, matchCount: 2, perSide: 2 },
  { id: "mon-b9", day: "mon", nine: "b9", label: "Monday Back 9 (1v1 Singles)", startHole: 10, matchCount: 4, perSide: 1 }
];

let currentRoom = localStorage.getItem("golfRoomCode") || "";
let activeTab = "home";
let state = null;
let pollTimer = null;
let activeModal = null;
let isSaving = false;
let hasPendingSync = false;
let syncStatus = "synced";
const scoreSaveTimers = {};

function updateSyncBadge(status, label) {
  syncStatus = status;
  const badge = document.getElementById("display-room-code");
  if (!badge || !currentRoom) return;
  const text = label || (status === "saving" ? "Saving..." : status === "offline" ? "Offline (Queued)" : "Synced");
  badge.innerHTML = `ROOM: ${escapeHtml(currentRoom)} • ${escapeHtml(APP_VERSION)} <span class="sync-pill ${status}"><span class="sync-dot"></span>${text}</span>`;
}

// GPS & Leaflet Map State
let userPos = null;
let gpsWatchId = null;
let holeMap = null;
let playerMarker = null;
let targetMarker = null;
let targetLine = null;
let targetPos = null;
let targetBackPos = null;
let targetBackMarker = null;
let setupMap = null;
let activePinType = "f";

function defaultState() {
  const blank = () => Array(9).fill("");
  return {
    commissionerPin: "",
    teamA: "the Memorial Men",
    teamB: "Team Fungi's",
    sunCourse: "shs-white",
    monCourse: "hh-gold",
    playersA: [ "Bryan", "Gian", "Junke", "Nick" ],
    playersB: [ "Chris", "Rob", "Shaw", "Musto" ],
    greenPins: { ah: {}, dh: {}, go: {}, hh: {}, ir: {}, shs: {}, th: {}, thns: {}, thse: {}, wbns: {}, wbnw: {}, wbsw: {} },
    matches: {
      "sun-f9": [
        { aPlayers: [ 0, 1 ], bPlayers: [ 0, 1 ], scoresA: blank(), scoresB: blank() },
        { aPlayers: [ 2, 3 ], bPlayers: [ 2, 3 ], scoresA: blank(), scoresB: blank() }
      ],
      "sun-b9": [
        { aPlayers: [ 0, 2 ], bPlayers: [ 0, 2 ], scoresA: blank(), scoresB: blank() },
        { aPlayers: [ 1, 3 ], bPlayers: [ 1, 3 ], scoresA: blank(), scoresB: blank() }
      ],
      "mon-f9": [
        { aPlayers: [ 0, 3 ], bPlayers: [ 0, 3 ], scoresA: blank(), scoresB: blank() },
        { aPlayers: [ 1, 2 ], bPlayers: [ 1, 2 ], scoresA: blank(), scoresB: blank() }
      ],
      "mon-b9": [
        { aPlayers: [ 0 ], bPlayers: [ 0 ], scoresA: blank(), scoresB: blank() },
        { aPlayers: [ 1 ], bPlayers: [ 2 ], scoresA: blank(), scoresB: blank() },
        { aPlayers: [ 3 ], bPlayers: [ 1 ], scoresA: blank(), scoresB: blank() },
        { aPlayers: [ 2 ], bPlayers: [ 3 ], scoresA: blank(), scoresB: blank() }
      ]
    }
  };
}
function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function ensureGreenPins() {
  if (!state.greenPins) state.greenPins = { ah: {}, dh: {}, go: {}, hh: {}, ir: {}, shs: {}, th: {}, thns: {}, thse: {}, wbns: {}, wbnw: {}, wbsw: {} };
  [ "ah", "dh", "go", "hh", "ir", "shs", "th", "thns", "thse", "wbns", "wbnw", "wbsw" ].forEach(k => {
    if (!state.greenPins[k]) state.greenPins[k] = {};
  });
}

function getGreenPins(prefix, holeNum) {
  const hard = (HARDCODED_GREENS[prefix] && HARDCODED_GREENS[prefix][holeNum]) || {};
  const saved = (state.greenPins && state.greenPins[prefix] && state.greenPins[prefix][holeNum]) || {};
  const merged = { ...saved, ...hard };
  return (merged.f || merged.c || merged.b || merged.t || merged.zoom) ? merged : null;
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
      if (activeModal) {
        if (!targetPos && !targetBackPos && state) {
          const s = SESSIONS.find(x => x.id === activeModal.sessionId);
          const cKey = s.day === "sun" ? (state.sunCourse || "shs-white") : (state.monCourse || "hh-gold");
          const g = getGreenPins(cKey.split("-")[0], s.startHole + activeModal.holeIdx);
          const rg = g && (g.c || g.f || g.b);
          if (rg) {
            targetPos = { lat: (userPos.lat + rg[0]) / 2, lng: (userPos.lng + rg[1]) / 2 };
            targetBackPos = { lat: rg[0], lng: rg[1] };
          }
        }
        updateGpsOverlay();
      }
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

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopGpsTracking();
  } else if (activeModal) {
    startGpsTracking();
  }
});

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
        return { text, winner, ptsA, ptsB, projA: ptsA, projB: ptsB, diff, isDormie: false };
      }
    }
  }

  if (played === 0) {
    return { text: "NOT STARTED", winner: null, ptsA: 0, ptsB: 0, projA: 0, projB: 0, diff: 0, isDormie: false };
  }
  if (played === 9) {
    if (diff === 0) {
      return { text: "HALVED (AS)", winner: "TIE", ptsA: 0.5, ptsB: 0.5, projA: 0.5, projB: 0.5, diff: 0, isDormie: false };
    }
    const winner = diff > 0 ? "A" : "B";
    const ptsA = winner === "A" ? 1 : 0;
    const ptsB = winner === "B" ? 1 : 0;
    return { text: `${Math.abs(diff)} UP (FINAL)`, winner, ptsA, ptsB, projA: ptsA, projB: ptsB, diff, isDormie: false };
  }
  if (diff === 0) {
    return { text: `AS (Thru ${played})`, winner: null, ptsA: 0, ptsB: 0, projA: 0.5, projB: 0.5, diff: 0, isDormie: false };
  }
  const leader = diff > 0 ? "A" : "B";
  const isDormie = Math.abs(diff) === 9 - played;
  return {
    text: `${Math.abs(diff)} UP (Thru ${played})`,
    winner: leader,
    ptsA: 0,
    ptsB: 0,
    projA: leader === "A" ? 1 : 0,
    projB: leader === "B" ? 1 : 0,
    diff,
    isDormie
  };
}

function renderTugBarHtml(res) {
  const pct = Math.min(50, (Math.abs(res.diff || 0) / 5) * 50);
  const fillCls = res.diff > 0 ? "fill-a" : res.diff < 0 ? "fill-b" : "";
  return `
    <div class="match-tug-bar">
      <div class="match-tug-center"></div>
      ${fillCls ? `<div class="match-tug-fill ${fillCls}" style="width:${pct}%"></div>` : ""}
    </div>
  `;
}

async function fetchRoomData(code) {
  const url = `${SUPABASE_URL}/rest/v1/rooms?code=eq.${encodeURIComponent(code)}&select=data`;
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(await res.text());
  const rows = await res.json();
  return rows.length > 0 ? rows[0].data : null;
}

async function saveState() {
  if (!currentRoom || !state) return false;
  localStorage.setItem("golfBackup_" + currentRoom, JSON.stringify(state));
  updateSyncBadge("saving");
  try {
    const url = `${SUPABASE_URL}/rest/v1/rooms`;
    const res = await fetch(url, {
      method: "POST",
      headers: { ...HEADERS, "Prefer": "resolution=merge-duplicates" },
      body: JSON.stringify({ code: currentRoom, data: state })
    });
    if (!res.ok) throw new Error(await res.text());
    hasPendingSync = false;
    updateSyncBadge("synced");
    return true;
  } catch (err) {
    hasPendingSync = true;
    updateSyncBadge("offline");
    return false;
  }
}

const pendingPatches = {};

async function flushPendingPatches() {
  if (!currentRoom || !state || isSaving) return;
  const keys = Object.keys(pendingPatches);
  if (keys.length === 0) return;

  isSaving = true;
  updateSyncBadge("saving");
  try {
    const latest = await fetchRoomData(currentRoom);
    if (latest) {
      state = latest;
      ensureGreenPins();
    }
    for (const key of keys) {
      const { sessionId, mIdx, side, holeIdx, val } = pendingPatches[key];
      state.matches[sessionId][mIdx][side][holeIdx] = val;
      delete pendingPatches[key];
    }
    renderAll();
    const ok = await saveState();
    if (!ok) {
      hasPendingSync = true;
      updateSyncBadge("offline");
    }
  } catch (err) {
    hasPendingSync = true;
    updateSyncBadge("offline");
  } finally {
    isSaving = false;
    if (Object.keys(pendingPatches).length > 0 && navigator.onLine) {
      setTimeout(flushPendingPatches, 250);
    }
  }
}

function saveSingleScore(sessionId, mIdx, side, holeIdx, val) {
  const timerKey = `${sessionId}-${mIdx}-${side}-${holeIdx}`;
  clearTimeout(scoreSaveTimers[timerKey]);
  pendingPatches[timerKey] = { sessionId, mIdx, side, holeIdx, val };
  localStorage.setItem("golfBackup_" + currentRoom, JSON.stringify(state));
  updateSyncBadge("saving");

  scoreSaveTimers[timerKey] = setTimeout(() => {
    flushPendingPatches();
  }, 400);
}

async function clearHoleScore(sessionId, mIdx, holeIdx) {
  const keyA = `${sessionId}-${mIdx}-scoresA-${holeIdx}`;
  const keyB = `${sessionId}-${mIdx}-scoresB-${holeIdx}`;
  clearTimeout(scoreSaveTimers[keyA]);
  clearTimeout(scoreSaveTimers[keyB]);
  pendingPatches[keyA] = { sessionId, mIdx, side: "scoresA", holeIdx, val: "" };
  pendingPatches[keyB] = { sessionId, mIdx, side: "scoresB", holeIdx, val: "" };
  localStorage.setItem("golfBackup_" + currentRoom, JSON.stringify(state));
  await flushPendingPatches();
}

window.addEventListener("online", () => {
  if (hasPendingSync && currentRoom && state) {
    saveState();
  }
});

async function loadAppVersion() {
  try {
    const res = await fetch("./sw.js", { cache: "no-store" });
    const text = await res.text();
    const match = text.match(/CACHE_NAME\s*=\s*["']([^"']+)["']/);
    if (match) {
      APP_VERSION = match[1].replace(/^thememorial-/i, "");
      updateSyncBadge(syncStatus);
      const verEl = document.getElementById("setup-app-version");
      if (verEl) verEl.textContent = APP_VERSION;
    }
  } catch (e) {}
}

async function connectRoom(code) {
  currentRoom = code.trim().toUpperCase();
  if (!currentRoom) return;
  localStorage.setItem("golfRoomCode", currentRoom);

  document.getElementById("join-screen").classList.add("hidden");
  document.getElementById("app-screen").classList.remove("hidden");
  document.getElementById("display-room-code").textContent = `ROOM: ${currentRoom} • ${APP_VERSION}`;
  loadAppVersion();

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
    updateSyncBadge("synced");
    if (pollTimer) clearInterval(pollTimer);
    pollTimer = setInterval(async () => {
      if (
        activeTab === "setup" ||
        activeModal !== null ||
        isSaving ||
        document.activeElement.tagName === "INPUT"
      ) return;

      if (hasPendingSync) {
        await saveState();
        return;
      }

      try {
        const latest = await fetchRoomData(currentRoom);
        updateSyncBadge("synced");
        if (latest && JSON.stringify(latest) !== JSON.stringify(state)) {
          state = latest;
          ensureGreenPins();
          renderAll();
        }
      } catch (e) {
        updateSyncBadge("offline");
      }
    }, 3000);
  } catch (err) {
    updateSyncBadge("offline");
    const backup = localStorage.getItem("golfBackup_" + currentRoom);
    if (backup && !state) {
      state = JSON.parse(backup);
      ensureGreenPins();
      renderAll();
    }
  }
}

function renderAll() {
  if (!state) return;
  ensureGreenPins();
  let totalA = 0;
  let totalB = 0;
  let projTotalA = 0;
  let projTotalB = 0;
  let totalMatches = 0;

  SESSIONS.forEach(s => {
    state.matches[s.id].forEach(m => {
      totalMatches++;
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

  const homeEl = document.getElementById("home-container");
  const matchesEl = document.getElementById("matches-container");
  const setupEl = document.getElementById("setup-container");

  if (homeEl) homeEl.classList.add("hidden");
  matchesEl.classList.add("hidden");
  setupEl.classList.add("hidden");

  if (activeTab === "home" && homeEl) {
    homeEl.classList.remove("hidden");
    renderHome();
  } else if (activeTab === "setup") {
    setupEl.classList.remove("hidden");
    renderSetup();
  } else {
    matchesEl.classList.remove("hidden");
    renderMatches();
  }

  if (activeModal) {
    renderHoleModal();
  }
}

function openHoleModal(sessionId, mIdx, holeIdx = null) {
  const match = state.matches[sessionId][mIdx];
  const scoresA = match.scoresA || Array(9).fill("");
  const scoresB = match.scoresB || Array(9).fill("");

  let targetHole = 0;
  if (holeIdx !== null) {
    targetHole = holeIdx;
  } else {
    for (let i = 0; i < 9; i++) {
      if (scoresA[i] === "" || scoresB[i] === "") {
        targetHole = i;
        break;
      }
    }
  }

  activeModal = { sessionId, mIdx, holeIdx: targetHole };
  renderHoleModal();
}

function closeHoleModal() {
  activeModal = null;
  targetPos = null;
  targetBackPos = null;
  stopGpsTracking();
  if (holeMap) {
    try { holeMap.remove(); } catch (e) {}
    holeMap = null;
    playerMarker = null;
    targetMarker = null;
    targetBackMarker = null;
    targetLine = null;
  }
  const fsMap = document.getElementById("hole-map-wrap");
  if (fsMap && fsMap.parentElement === document.body) fsMap.remove();
  const fsCarry = document.getElementById("carry-bar");
  if (fsCarry && fsCarry.parentElement === document.body) fsCarry.remove();
  const existing = document.getElementById("hole-modal-overlay");
  if (existing) existing.remove();
}

function initHoleSatelliteMap(courseKey, holeNum, holePar) {
  if (typeof L === "undefined") return;
  startGpsTracking();

  const prefix = courseKey.split("-")[0];
  const green = getGreenPins(prefix, holeNum);
  const refGreen = green && (green.c || green.f || green.b);
  const focus = refGreen || COURSE_CENTERS[prefix] || [ 43.19623, -79.02281 ];
  const startZoom = (green && green.zoom)
    ? parseInt(green.zoom, 10)
    : (holePar === 3 ? 17 : 16);

  if (holeMap) {
    holeMap.remove();
    holeMap = null;
    playerMarker = null;
    targetMarker = null;
    targetBackMarker = null;
    targetLine = null;
  }

  const startOrigin = (green && green.t)
    ? { lat: green.t[0], lng: green.t[1] }
    : userPos;

  if (startOrigin && refGreen) {
    targetPos = {
      lat: (startOrigin.lat + refGreen[0]) / 2,
      lng: (startOrigin.lng + refGreen[1]) / 2
    };
    targetBackPos = {
      lat: refGreen[0],
      lng: refGreen[1]
    };
  } else {
    targetPos = null;
    targetBackPos = null;
  }

  holeMap = L.map("hole-satellite-map", {
    center: focus,
    zoom: startZoom,
    zoomControl: false,
    attributionControl: false,
    dragging: !L.Browser.touch,
    touchZoom: true
  });

  if (L.Browser.touch) {
    const mapContainer = holeMap.getContainer();
    let twoFingerPanLast = null;

    mapContainer.addEventListener("touchstart", (e) => {
      if (e.touches.length === 2) {
        twoFingerPanLast = {
          x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
          y: (e.touches[0].clientY + e.touches[1].clientY) / 2
        };
      } else {
        twoFingerPanLast = null;
      }
    }, { passive: true });

    mapContainer.addEventListener("touchmove", (e) => {
      if (e.touches.length === 2 && twoFingerPanLast) {
        const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        holeMap.panBy([ twoFingerPanLast.x - midX, twoFingerPanLast.y - midY ], { animate: false });
        twoFingerPanLast = { x: midX, y: midY };
      }
    }, { passive: true });

    mapContainer.addEventListener("touchend", () => {
      twoFingerPanLast = null;
    }, { passive: true });
  }

  if (green && green.t && refGreen && !green.zoom) {
    const padLat = 0.00082;
    const padLng = 0.00112;
    const minLat = Math.min(green.t[0], refGreen[0]) - padLat;
    const maxLat = Math.max(green.t[0], refGreen[0]) + padLat;
    const minLng = Math.min(green.t[1], refGreen[1]) - padLng;
    const maxLng = Math.max(green.t[1], refGreen[1]) + padLng;

    holeMap.fitBounds([ [ minLat, minLng ], [ maxLat, maxLng ] ], {
      maxZoom: 18,
      animate: false
    });
  }

  L.tileLayer(SAT_TILE_URL, { maxNativeZoom: 19, maxZoom: 20 }).addTo(holeMap);

  if (green) {
    if (green.f) L.circleMarker(green.f, { radius: 5, color: "#fff", weight: 1.5, fillColor: "#3b82f6", fillOpacity: 1 }).addTo(holeMap);
    if (green.c) L.circleMarker(green.c, { radius: 6, color: "#fff", weight: 2, fillColor: "#22c55e", fillOpacity: 1 }).addTo(holeMap);
    if (green.b) L.circleMarker(green.b, { radius: 5, color: "#fff", weight: 1.5, fillColor: "#ef4444", fillOpacity: 1 }).addTo(holeMap);
  }

  holeMap.on("click", (e) => {
    if (!targetPos || (targetPos && targetBackPos)) {
      targetPos = { lat: e.latlng.lat, lng: e.latlng.lng };
      targetBackPos = null;
      if (targetBackMarker) { targetBackMarker.remove(); targetBackMarker = null; }
    } else {
      targetBackPos = { lat: e.latlng.lat, lng: e.latlng.lng };
    }
    updateGpsOverlay(courseKey, holeNum);
  });

  updateGpsOverlay(courseKey, holeNum);
}

function clearCarryPins() {
  targetPos = null;
  targetBackPos = null;
  if (targetMarker) { targetMarker.remove(); targetMarker = null; }
  if (targetBackMarker) { targetBackMarker.remove(); targetBackMarker = null; }
  if (targetLine) { targetLine.remove(); targetLine = null; }
  const targetPill = document.getElementById("target-yardage-pill");
  if (targetPill) targetPill.textContent = "Tap front of hazard/green";
  const cBar = document.getElementById("carry-bar");
  if (cBar) cBar.classList.add("hidden");
}

function makeCarryPinIcon(num) {
  return L.divIcon({
    className: "",
    html: `<div class="carry-drag-pin pin-${num}">${num}</div>`,
    iconSize: [ 24, 24 ],
    iconAnchor: [ 12, 12 ]
  });
}

function updateGpsOverlay(courseKey, holeNum) {
  if (!activeModal || !state) return;
  const session = SESSIONS.find(s => s.id === activeModal.sessionId);
  const cKey = courseKey || (session.day === "sun" ? (state.sunCourse || "shs-white") : (state.monCourse || "hh-gold"));
  const hNum = holeNum || (session.startHole + activeModal.holeIdx);
  const prefix = cKey.split("-")[0];
  const green = getGreenPins(prefix, hNum);
  const targetPill = document.getElementById("target-yardage-pill");
  const statusEl = document.getElementById("gps-status-text");

  const refGreen = green && (green.c || green.f || green.b);
  let activeOrigin = null;
  let usingTeebox = false;

  if (userPos && refGreen) {
    const distToGreen = calcYards(userPos.lat, userPos.lng, refGreen[0], refGreen[1]);
    if (distToGreen > 1000 && green.t) {
      activeOrigin = { lat: green.t[0], lng: green.t[1] };
      usingTeebox = true;
    } else {
      activeOrigin = userPos;
    }
  } else if (userPos) {
    activeOrigin = userPos;
  } else if (green && green.t) {
    activeOrigin = { lat: green.t[0], lng: green.t[1] };
    usingTeebox = true;
  }

  if (statusEl) {
    if (usingTeebox) {
      statusEl.textContent = "Previewing from Tee Box (>1,000y away)";
    } else if (!userPos) {
      statusEl.textContent = green ? "Waiting for phone GPS..." : "Green not mapped yet • Waiting for GPS";
    } else {
      statusEl.textContent = green ? `GPS ±${userPos.acc} yds` : `GPS ±${userPos.acc} yds (Map green in Setup)`;
    }
  }

  if (holeMap && typeof L !== "undefined") {
    if (activeOrigin) {
      if (!playerMarker) {
        playerMarker = L.circleMarker([ activeOrigin.lat, activeOrigin.lng ], {
          radius: 7, color: "#ffffff", weight: 2, fillColor: usingTeebox ? "#8b5cf6" : "#2563eb", fillOpacity: 1
        }).addTo(holeMap);
      } else {
        playerMarker.setLatLng([ activeOrigin.lat, activeOrigin.lng ]);
        playerMarker.setStyle({ fillColor: usingTeebox ? "#8b5cf6" : "#2563eb" });
      }
    }

    if (targetPos) {
      if (!targetMarker) {
        targetMarker = L.marker([ targetPos.lat, targetPos.lng ], {
          draggable: true,
          icon: makeCarryPinIcon(1)
        }).addTo(holeMap);

        targetMarker.on("drag", (ev) => {
          const ll = ev.target.getLatLng();
          targetPos = { lat: ll.lat, lng: ll.lng };
          updateGpsOverlay(courseKey, holeNum);
        });
      } else {
        targetMarker.setLatLng([ targetPos.lat, targetPos.lng ]);
      }

      if (targetBackPos) {
        if (!targetBackMarker) {
          targetBackMarker = L.marker([ targetBackPos.lat, targetBackPos.lng ], {
            draggable: true,
            icon: makeCarryPinIcon(2)
          }).addTo(holeMap);

          targetBackMarker.on("drag", (ev) => {
            const ll = ev.target.getLatLng();
            targetBackPos = { lat: ll.lat, lng: ll.lng };
            updateGpsOverlay(courseKey, holeNum);
          });
        } else {
          targetBackMarker.setLatLng([ targetBackPos.lat, targetBackPos.lng ]);
        }
      }

      if (activeOrigin) {
        const linePts = targetBackPos
          ? [ [ activeOrigin.lat, activeOrigin.lng ], [ targetPos.lat, targetPos.lng ], [ targetBackPos.lat, targetBackPos.lng ] ]
          : [ [ activeOrigin.lat, activeOrigin.lng ], [ targetPos.lat, targetPos.lng ] ];

        if (!targetLine) {
          targetLine = L.polyline(linePts, { color: "#fbbf24", weight: 2.5, dashArray: "6, 6" }).addTo(holeMap);
        } else {
          targetLine.setLatLngs(linePts);
        }

        const frontYds = calcYards(activeOrigin.lat, activeOrigin.lng, targetPos.lat, targetPos.lng);
        if (targetBackPos && targetPill) {
          const backYds = calcYards(activeOrigin.lat, activeOrigin.lng, targetBackPos.lat, targetBackPos.lng);
          const depthYds = calcYards(targetPos.lat, targetPos.lng, targetBackPos.lat, targetBackPos.lng);
          targetPill.textContent = `Front: ${frontYds}y • Back: ${backYds}y (${depthYds}y) ✕`;
        } else if (targetPill) {
          const leftStr = refGreen ? ` (${calcYards(targetPos.lat, targetPos.lng, refGreen[0], refGreen[1])}y left)` : "";
          targetPill.textContent = `Front: ${frontYds}y${leftStr} • Tap back ✕`;
        }
      } else if (targetPill) {
        targetPill.textContent = targetBackPos
          ? `Depth: ${calcYards(targetPos.lat, targetPos.lng, targetBackPos.lat, targetBackPos.lng)}y • Waiting for GPS ✕`
          : "Front pinned • Tap back edge ✕";
      }
    }
  }

  const fEl = document.getElementById("gps-front");
  const cEl = document.getElementById("gps-center");
  const bEl = document.getElementById("gps-back");
  if (activeOrigin && green && fEl && cEl && bEl) {
    fEl.textContent = green.f ? calcYards(activeOrigin.lat, activeOrigin.lng, green.f[0], green.f[1]) + "y" : "--";
    cEl.textContent = green.c ? calcYards(activeOrigin.lat, activeOrigin.lng, green.c[0], green.c[1]) + "y" : "--";
    bEl.textContent = green.b ? calcYards(activeOrigin.lat, activeOrigin.lng, green.b[0], green.b[1]) + "y" : "--";
  }

  const carryBar = document.getElementById("carry-bar");
  const c1El = document.getElementById("gps-carry-1");
  const c2El = document.getElementById("gps-carry-2");
  const s2El = document.getElementById("gps-shot-2");
  if (carryBar && c1El && c2El && s2El) {
    if (targetPos && activeOrigin) {
      carryBar.classList.remove("hidden");
      const c1Yds = calcYards(activeOrigin.lat, activeOrigin.lng, targetPos.lat, targetPos.lng);
      c1El.textContent = c1Yds + "y";
      if (targetBackPos) {
        const c2Yds = calcYards(activeOrigin.lat, activeOrigin.lng, targetBackPos.lat, targetBackPos.lng);
        const shot2Yds = calcYards(targetPos.lat, targetPos.lng, targetBackPos.lat, targetBackPos.lng);
        c2El.textContent = c2Yds + "y";
        s2El.textContent = shot2Yds + "y";
      } else {
        c2El.textContent = "--";
        s2El.textContent = "--";
      }
    } else {
      carryBar.classList.add("hidden");
      c1El.textContent = "--";
      c2El.textContent = "--";
      s2El.textContent = "--";
    }
  }
}

function renderHoleModal() {
  if (!activeModal || !state) return;
  const fsMap = document.getElementById("hole-map-wrap");
  if (fsMap && fsMap.parentElement === document.body) fsMap.remove();
  const fsCarry = document.getElementById("carry-bar");
  if (fsCarry && fsCarry.parentElement === document.body) fsCarry.remove();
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

  const namesA = escapeHtml(match.aPlayers.map(i => state.playersA[i]).join(" & "));
  const namesB = escapeHtml(match.bPlayers.map(i => state.playersB[i]).join(" & "));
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
  otherMatches.forEach(({ om, idx }) => {
    const oScoresA = om.scoresA || Array(9).fill("");
    const oScoresB = om.scoresB || Array(9).fill("");
    const oRes = calcMatch(oScoresA, oScoresB);
    const oNamesA = escapeHtml(om.aPlayers.map(i => state.playersA[i]).join(" & "));
    const oNamesB = escapeHtml(om.bPlayers.map(i => state.playersB[i]).join(" & "));
    let oBadge = "status-badge";
    if (oRes.winner === "A") oBadge += " status-a";
    if (oRes.winner === "B") oBadge += " status-b";

    othersHtml += `
      <div class="other-match-row clickable" data-switch-match="${idx}" title="Tap to switch to this match">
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

        <div class="carry-bar hidden" id="carry-bar">
          <div>
            <div class="gps-cell-label">CARRY 1</div>
            <div class="gps-cell-val carry-val-1" id="gps-carry-1">--</div>
          </div>
          <div>
            <div class="gps-cell-label">CARRY 2</div>
            <div class="gps-cell-val carry-val-2" id="gps-carry-2">--</div>
          </div>
          <div>
            <div class="gps-cell-label">SHOT 2</div>
            <div class="gps-cell-val carry-val-3" id="gps-shot-2">--</div>
          </div>
          <button type="button" class="clear-carries-btn" id="clear-carries-btn">✕ Clear</button>
        </div>

        <div class="hole-map-wrap" id="hole-map-wrap">
          <div id="hole-satellite-map"></div>
          <div class="map-top-left-stack">
            <div class="target-yardage-pill" id="target-yardage-pill">Tap map to measure target</div>
            <div class="hole-info-pill" id="hole-info-pill">Hole: ${holeNum} • Par: ${holePar} • Yds: ${ydsList[holeIdx]}</div>
          </div>
          <div class="map-top-right-controls">
            <button type="button" class="map-fullscreen-btn" id="toggle-map-pan">✋ Pan</button>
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
            <button type="button" class="concede-btn concede-a" data-concede-side="scoresA">Concede Hole</button>
          </div>
          <div class="big-team-col">
            <label style="color:var(--team-b)">${namesB}</label>
            <div class="stepper-wrap">
              <button type="button" class="step-btn step-b" data-side="scoresB" data-delta="-1">−</button>
              <input type="text" inputmode="numeric" class="big-score-input inp-b" placeholder="-" value="${scoresB[holeIdx] ?? ""}" data-side="scoresB" />
              <button type="button" class="step-btn step-b" data-side="scoresB" data-delta="1">+</button>
            </div>
            <button type="button" class="concede-btn concede-b" data-concede-side="scoresB">Concede Hole</button>
          </div>
        </div>

        <button type="button" class="clear-hole-btn" id="clear-hole-btn" ${hasAnyScore ? "" : "disabled"}>Clear Hole ${holeNum}</button>

        <div class="hole-nav-btns">
          <button type="button" class="nav-hole-btn" id="prev-hole-btn" ${holeIdx === 0 ? "disabled" : ""}>← Prev Hole</button>
          <button type="button" class="nav-hole-btn next ${scoresA[holeIdx] !== "" && scoresB[holeIdx] !== "" && holeIdx < 8 ? "ready-next" : ""}" id="next-hole-btn" ${holeIdx === 8 ? "disabled" : ""}>Next Hole →</button>
        </div>
      </div>

      ${othersHtml}
    </div>
  `;

  overlay.querySelector("#close-hole-modal").addEventListener("click", closeHoleModal);

  const mapWrapEl = overlay.querySelector("#hole-map-wrap");
  const panBtn = overlay.querySelector("#toggle-map-pan");
  const fsBtn = overlay.querySelector("#toggle-map-fullscreen");

  panBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!holeMap) return;
    if (holeMap.dragging.enabled()) {
      holeMap.dragging.disable();
      panBtn.textContent = "✋ Pan";
      panBtn.classList.remove("active-pan");
    } else {
      holeMap.dragging.enable();
      panBtn.textContent = "📍 Pin";
      panBtn.classList.add("active-pan");
    }
  });
  const mapPlaceholder = document.createElement("div");
  mapPlaceholder.style.display = "none";
  mapWrapEl.parentNode.insertBefore(mapPlaceholder, mapWrapEl);

  const carryBarEl = overlay.querySelector("#carry-bar");
  const carryPlaceholder = document.createElement("div");
  carryPlaceholder.style.display = "none";
  carryBarEl.parentNode.insertBefore(carryPlaceholder, carryBarEl);

  overlay.querySelector("#clear-carries-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    clearCarryPins();
  });

  fsBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isFs = mapWrapEl.classList.toggle("is-fullscreen");
    fsBtn.textContent = isFs ? "✕ Exit" : "⛶ Full";
    carryBarEl.classList.toggle("is-fullscreen-bar", isFs);
    if (isFs) {
      document.body.appendChild(mapWrapEl);
      document.body.appendChild(carryBarEl);
    } else {
      if (mapPlaceholder.parentNode) mapPlaceholder.parentNode.insertBefore(mapWrapEl, mapPlaceholder);
      if (carryPlaceholder.parentNode) carryPlaceholder.parentNode.insertBefore(carryBarEl, carryPlaceholder);
    }
    if (holeMap) {
      setTimeout(() => {
        holeMap.invalidateSize();
        const pfx = courseKey.split("-")[0];
        const g = getGreenPins(pfx, holeNum);
        const rg = g && (g.c || g.f || g.b);
        if (g && g.t && rg && !g.zoom) {
          const padLat = 0.00082;
          const padLng = 0.00112;
          holeMap.fitBounds([
            [ Math.min(g.t[0], rg[0]) - padLat, Math.min(g.t[1], rg[1]) - padLng ],
            [ Math.max(g.t[0], rg[0]) + padLat, Math.max(g.t[1], rg[1]) + padLng ]
          ], { maxZoom: 18, animate: false });
        }
      }, 50);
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

    overlay.querySelectorAll("[data-switch-match]").forEach(row => {
    row.addEventListener("click", () => {
      activeModal.mIdx = parseInt(row.dataset.switchMatch, 10);
      renderHoleModal();
    });
  });

  overlay.querySelectorAll(".step-btn").forEach(btn => {
    btn.addEventListener("click", () => {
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
      saveSingleScore(sessionId, mIdx, side, holeIdx, nextVal);
    });
  });

  overlay.querySelectorAll(".concede-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const concedeSide = btn.dataset.concedeSide;
      const winSide = concedeSide === "scoresA" ? "scoresB" : "scoresA";
      state.matches[sessionId][mIdx][concedeSide][holeIdx] = "CON";
      if (parseHoleScore(state.matches[sessionId][mIdx][winSide][holeIdx]) === null) {
        state.matches[sessionId][mIdx][winSide][holeIdx] = holePar;
        saveSingleScore(sessionId, mIdx, winSide, holeIdx, holePar);
      }
      renderAll();
      saveSingleScore(sessionId, mIdx, concedeSide, holeIdx, "CON");
    });
  });

  overlay.querySelectorAll(".big-score-input").forEach(inp => {
    inp.addEventListener("change", (e) => {
      const side = e.target.dataset.side;
      const parsed = parseHoleScore(e.target.value);
      const val = parsed === null ? "" : parsed;
      state.matches[sessionId][mIdx][side][holeIdx] = val;
      renderAll();
      saveSingleScore(sessionId, mIdx, side, holeIdx, val);
    });
  });

    initHoleSatelliteMap(courseKey, holeNum, holePar);
}
function renderHome() {
  const container = document.getElementById("home-container");
  if (!container || !state) return;

  const statsA = state.playersA.map(name => ({ name, w: 0, l: 0, t: 0, pts: 0 }));
  const statsB = state.playersB.map(name => ({ name, w: 0, l: 0, t: 0, pts: 0 }));

  const formatCourseRow = (dayLabel, courseKey, targetTab) => {
    const c = COURSES[courseKey] || COURSES["shs-white"];
    const totalYds = c.f9Yds.reduce((a, b) => a + b, 0) + c.b9Yds.reduce((a, b) => a + b, 0);
    const totalPar = c.f9Par.reduce((a, b) => a + b, 0) + c.b9Par.reduce((a, b) => a + b, 0);
    const displayName = c.name.replace(" - ", " • ") + " Tees";
    return `
      <div class="course-summary-row" data-jump-tab="${targetTab}">
        <div class="course-summary-left">
          <span class="day-pill">${dayLabel}</span>
          <span class="course-summary-name">${escapeHtml(displayName)}</span>
        </div>
        <span class="course-summary-meta">${totalYds.toLocaleString()} yds • Par ${totalPar}</span>
      </div>
    `;
  };

  let officialA = 0;
  let officialB = 0;
  let totalMatches = 0;
  SESSIONS.forEach(s => {
    state.matches[s.id].forEach(m => {
      totalMatches++;
      const r = calcMatch(m.scoresA || Array(9).fill(""), m.scoresB || Array(9).fill(""));
      officialA += r.ptsA;
      officialB += r.ptsB;
    });
  });
  const winTarget = totalMatches / 2 + 0.5;
  let clinchBannerHtml = "";
  if (officialA >= winTarget) {
    clinchBannerHtml = `<div class="cup-clinch-banner clinch-a"><div class="cup-clinch-title">🏆 ${escapeHtml(state.teamA)} Win the Cup!</div><div class="cup-clinch-sub">Clinched ${officialA} – ${officialB} (First to ${winTarget} pts)</div></div>`;
  } else if (officialB >= winTarget) {
    clinchBannerHtml = `<div class="cup-clinch-banner clinch-b"><div class="cup-clinch-title">🏆 ${escapeHtml(state.teamB)} Win the Cup!</div><div class="cup-clinch-sub">Clinched ${officialB} – ${officialA} (First to ${winTarget} pts)</div></div>`;
  }

  let html = `
    ${clinchBannerHtml}
    <div class="card home-session-card">
      <div class="home-session-header">
        <span class="home-session-title">Tournament Schedule & Courses</span>
      </div>
      ${formatCourseRow("Sunday", state.sunCourse || "shs-white", "sun-f9")}
      ${formatCourseRow("Monday", state.monCourse || "hh-gold", "mon-f9")}
    </div>
  `;

  SESSIONS.forEach(session => {
    let sessPtsA = 0;
    let sessPtsB = 0;
    let rowsHtml = "";

    state.matches[session.id].forEach((match, mIdx) => {
      const scoresA = match.scoresA || Array(9).fill("");
      const scoresB = match.scoresB || Array(9).fill("");
      const res = calcMatch(scoresA, scoresB);

      sessPtsA += res.ptsA;
      sessPtsB += res.ptsB;

      // Tally official W-L-T & points for completed matches
      const isFinal = res.ptsA + res.ptsB === 1;
      if (isFinal) {
        match.aPlayers.forEach(pIdx => {
          if (!statsA[pIdx]) return;
          statsA[pIdx].pts += res.ptsA;
          if (res.winner === "A") statsA[pIdx].w++;
          else if (res.winner === "B") statsA[pIdx].l++;
          else statsA[pIdx].t++;
        });
        match.bPlayers.forEach(pIdx => {
          if (!statsB[pIdx]) return;
          statsB[pIdx].pts += res.ptsB;
          if (res.winner === "B") statsB[pIdx].w++;
          else if (res.winner === "A") statsB[pIdx].l++;
          else statsB[pIdx].t++;
        });
      }

      const namesA = escapeHtml(match.aPlayers.map(i => state.playersA[i]).join(" & "));
      const namesB = escapeHtml(match.bPlayers.map(i => state.playersB[i]).join(" & "));

      let badgeClass = "status-badge";
      if (res.winner === "A") badgeClass += " status-a";
      if (res.winner === "B") badgeClass += " status-b";

      const dormieHtml = res.isDormie ? `<span class="dormie-tag">DORMIE</span>` : "";
      rowsHtml += `
        <div class="home-match-row" data-session="${session.id}" data-match="${mIdx}" style="flex-direction:column; align-items:stretch;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
            <div class="home-match-names">
              <div style="color:var(--team-a)">${namesA}</div>
              <div style="color:var(--team-b)">${namesB}</div>
            </div>
            <div>${dormieHtml}<span class="${badgeClass}">${res.text}</span></div>
          </div>
          ${renderTugBarHtml(res)}
        </div>
      `;
    });

    html += `
      <div class="card home-session-card">
        <div class="home-session-header">
          <span class="home-session-title">${session.label}</span>
          <span class="home-session-pts">${sessPtsA} – ${sessPtsB}</span>
        </div>
        ${rowsHtml}
      </div>
    `;
  });

  const sortPlayers = (arr) => [...arr].sort((a, b) => b.pts - a.pts || b.w - a.w);
  const renderCol = (list, teamName, colorVar) => `
    <div class="record-team-col">
      <h4 style="color:${colorVar}">${escapeHtml(teamName)}</h4>
      ${sortPlayers(list).map(p => `
        <div class="record-player-row">
          <span class="record-player-name">${escapeHtml(p.name)}</span>
          <span class="record-player-stat">${p.w}-${p.l}-${p.t} (${p.pts})</span>
        </div>
      `).join("")}
    </div>
  `;

  html += `
    <div class="card home-session-card">
      <div class="home-session-header">
        <span class="home-session-title">Player Records (W-L-T)</span>
        <span class="home-session-pts">Official Pts</span>
      </div>
      <div class="records-grid">
        ${renderCol(statsA, state.teamA, "var(--team-a)")}
        ${renderCol(statsB, state.teamB, "var(--team-b)")}
      </div>
    </div>
  `;

  container.innerHTML = html;

  container.querySelectorAll(".home-match-row").forEach(row => {
    row.addEventListener("click", () => {
      const sId = row.dataset.session;
      const mIdx = parseInt(row.dataset.match, 10);
      activeTab = sId;
      document.querySelectorAll(".tab-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.tab === sId);
      });
      renderAll();
      openHoleModal(sId, mIdx);
    });
  });

  container.querySelectorAll(".course-summary-row").forEach(row => {
    row.addEventListener("click", () => {
      const targetTab = row.dataset.jumpTab;
      activeTab = targetTab;
      document.querySelectorAll(".tab-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.tab === targetTab);
      });
      renderAll();
    });
  });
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

    const namesA = escapeHtml(match.aPlayers.map(i => state.playersA[i]).join(" & "));
    const namesB = escapeHtml(match.bPlayers.map(i => state.playersB[i]).join(" & "));

    let badgeClass = "status-badge";
    if (res.winner === "A") badgeClass += " status-a";
    if (res.winner === "B") badgeClass += " status-b";

    const card = document.createElement("div");
    card.className = "card";
    const dormieHtml = res.isDormie ? `<span class="dormie-tag">DORMIE</span>` : "";
    card.innerHTML = `
      <div class="match-header" style="flex-wrap:wrap;">
        <div class="match-players clickable" title="Tap for GPS & single-hole scorecard">
          <div style="color:var(--team-a)">${namesA}</div>
          <div style="color:var(--team-b)">${namesB}</div>
        </div>
        <div>${dormieHtml}<span class="${badgeClass}">${res.text}</span></div>
        <div style="width:100%;">${renderTugBarHtml(res)}</div>
      </div>
      <div class="holes-grid" id="grid-${session.id}-${mIdx}"></div>
    `;

    card.querySelector(".match-players").addEventListener("click", () => {
      openHoleModal(session.id, mIdx);
    });

    const grid = card.querySelector(`#grid-${session.id}-${mIdx}`);
    for (let h = 0; h < 9; h++) {
      const holeNum = session.startHole + h;
      const outcome = compareHoleScores(scoresA[h], scoresB[h]);
      let winClass = "";
      if (outcome === 1) winClass = " won-a";
      else if (outcome === -1) winClass = " won-b";
      else if (outcome === 0) winClass = " tied";

      const box = document.createElement("div");
      box.className = "hole-box" + winClass;
      box.style.cursor = "pointer";
      box.innerHTML = `
        <div class="hole-num">H${holeNum} • P${parList[h]} • ${ydsList[h]}y</div>
        <div class="score-inputs">
          <input type="text" inputmode="numeric" class="inp-a" placeholder="-" value="${scoresA[h] ?? ""}" data-side="scoresA" data-hole="${h}" />
          <input type="text" inputmode="numeric" class="inp-b" placeholder="-" value="${scoresB[h] ?? ""}" data-side="scoresB" data-hole="${h}" />
        </div>
      `;

      box.addEventListener("click", (e) => {
        if (e.target.tagName !== "INPUT") {
          openHoleModal(session.id, mIdx, h);
        }
      });

      box.querySelectorAll("input").forEach(inp => {
        inp.addEventListener("change", (e) => {
          const side = e.target.dataset.side;
          const holeIdx = parseInt(e.target.dataset.hole, 10);
          const parsed = parseHoleScore(e.target.value);
          const val = parsed === null ? "" : parsed;
          state.matches[session.id][mIdx][side][holeIdx] = val;
          renderAll();
          saveSingleScore(session.id, mIdx, side, holeIdx, val);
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
  Object.keys(grouped).sort((a, b) => a.localeCompare(b)).forEach(cName => {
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
          setupMap.setView([ parts[0], parts[1] ], 18);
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
  const mapCourses = [
    { val: "ah",   label: "Arrowhead" },
    { val: "dh",   label: "Diamond Hawk" },
    { val: "go",   label: "Glen Oak" },
    { val: "hh",   label: "Harvest Hill" },
    { val: "ir",   label: "Links at Ivy Ridge" },
    { val: "shs",  label: "Seneca Hickory Stick" },
    { val: "th",   label: "Terry Hills (East/North)" },
    { val: "thns", label: "Terry Hills (North/South)" },
    { val: "thse", label: "Terry Hills (South/East)" },
    { val: "wbns", label: "Willowbrook (North/South)" },
    { val: "wbnw", label: "Willowbrook (North/West)" },
    { val: "wbsw", label: "Willowbrook (South/West)" }
  ].sort((a, b) => a.label.localeCompare(b.label));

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
    const pins = getGreenPins(prefix, hNum) || {};
    const hasPins = Boolean(pins.c || pins.f || pins.b);
    const center = (pins.c || pins.f || pins.b) || COURSE_CENTERS[prefix] || [ 43.19623, -79.02281 ];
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

    L.tileLayer(SAT_TILE_URL, { maxNativeZoom: 19, maxZoom: 20 }).addTo(setupMap);

    if (pins.f) L.circleMarker(pins.f, { radius: 6, color: "#fff", weight: 2, fillColor: "#3b82f6", fillOpacity: 1 }).addTo(setupMap);
    if (pins.c) L.circleMarker(pins.c, { radius: 7, color: "#fff", weight: 2, fillColor: "#22c55e", fillOpacity: 1 }).addTo(setupMap);
    if (pins.b) L.circleMarker(pins.b, { radius: 6, color: "#fff", weight: 2, fillColor: "#ef4444", fillOpacity: 1 }).addTo(setupMap);

    const updateStatus = (extra = "") => {
      const currentPins = (state.greenPins[prefix] && state.greenPins[prefix][hNum]) || {};
      const count = [ "f", "c", "b" ].filter(k => currentPins[k]).length;
      statusEl.textContent = `Hole ${hNum}: ${count}/3 pins • Zoom ${setupMap.getZoom()}${extra}`;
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
      state.greenPins[prefix][hNum][activePinType] = [
        Number(e.latlng.lat.toFixed(6)),
        Number(e.latlng.lng.toFixed(6))
      ];
      state.greenPins[prefix][hNum].zoom = setupMap.getZoom();

      const order = [ "f", "c", "b" ];
      const nextIdx = (order.indexOf(activePinType) + 1) % 3;
      activePinType = order[nextIdx];
      document.querySelectorAll(".pin-mode-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.pin === activePinType);
      });

      refreshSetupMap(true);
      statusEl.textContent = `Hole ${hNum}: Saving pin...`;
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

  const wipeAllBtn = document.getElementById("wipe-all-pins-btn");
  if (wipeAllBtn) {
    wipeAllBtn.onclick = async () => {
      if (!confirm("Wipe all custom saved green pins across every course?")) return;
      state.greenPins = {};
      ensureGreenPins();
      refreshSetupMap(false);
      await saveState();
      alert("All custom saved pins wiped!");
    };
  }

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

      [ "A", "B" ].forEach(side => {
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

  const saveBtn = document.getElementById("save-setup-btn");
  if (saveBtn && !document.getElementById("commissioner-pin-card")) {
    const pinCard = document.createElement("div");
    pinCard.id = "commissioner-pin-card";
    pinCard.className = "card";
    pinCard.innerHTML = `
      <h3 style="margin-top:0;">🔒 Commissioner Lock (Optional)</h3>
      <p style="font-size:12px; color:#64748b; margin-top:0;">Set a 4-digit PIN to prevent accidental changes to courses, rosters, or pairings. Leave blank to keep Setup open.</p>
      <input type="password" inputmode="numeric" maxlength="8" id="commissioner-pin-input" placeholder="Set Commissioner PIN (optional)" />
    `;
    saveBtn.parentNode.insertBefore(pinCard, saveBtn);
  }
  const pinInputEl = document.getElementById("commissioner-pin-input");
  if (pinInputEl) {
    pinInputEl.value = state.commissionerPin || "";
  }

  const saveBtn = document.getElementById("save-setup-btn");
  if (saveBtn && !document.getElementById("commissioner-pin-card")) {
    const pinCard = document.createElement("div");
    pinCard.id = "commissioner-pin-card";
    pinCard.className = "card";
    pinCard.innerHTML = `
      <h3 style="margin-top:0;">🔒 Commissioner Lock (Optional)</h3>
      <p style="font-size:12px; color:#64748b; margin-top:0;">Set a 4-digit PIN to prevent accidental changes to courses, rosters, or pairings. Leave blank to keep Setup open.</p>
      <input type="password" inputmode="numeric" maxlength="8" id="commissioner-pin-input" placeholder="Set Commissioner PIN (optional)" />
    `;
    saveBtn.parentNode.insertBefore(pinCard, saveBtn);
  }
  const pinInputEl = document.getElementById("commissioner-pin-input");
  if (pinInputEl) {
    pinInputEl.value = state.commissionerPin || "";
  }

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

function verifyCommissionerPin() {
  if (!state.commissionerPin) return true;
  if (sessionStorage.getItem("commUnlocked_" + currentRoom) === state.commissionerPin) return true;
  const entered = prompt("Enter Commissioner PIN to modify Setup:");
  if (entered === state.commissionerPin) {
    sessionStorage.setItem("commUnlocked_" + currentRoom, entered);
    return true;
  }
  if (entered !== null) alert("Incorrect Commissioner PIN.");
  return false;
}

document.getElementById("save-setup-btn").addEventListener("click", async () => {
  if (!verifyCommissionerPin()) return;

  const pinInput = document.getElementById("commissioner-pin-input");
  if (pinInput) {
    const newPin = pinInput.value.trim();
    state.commissionerPin = newPin;
    if (newPin) {
      sessionStorage.setItem("commUnlocked_" + currentRoom, newPin);
    } else {
      sessionStorage.removeItem("commUnlocked_" + currentRoom);
    }
  }

  state.sunCourse = document.getElementById("sun-tee-select").value;
  state.monCourse = document.getElementById("mon-tee-select").value;
  state.teamA = document.getElementById("teamA-name").value || "the Memorial Men";
  state.teamB = document.getElementById("teamB-name").value || "Team Fungi's";
  state.playersA = [ 0, 1, 2, 3 ].map(i => document.getElementById("pA" + i).value || "Player A" + (i + 1));
  state.playersB = [ 0, 1, 2, 3 ].map(i => document.getElementById("pB" + i).value || "Player B" + (i + 1));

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
