// REVISED 1ST FLOOR (PDF plan) — measured in feet, same origin and axes as the ground floor
// (north-west corner of the plot, X → right, Z → down), so it stacks exactly on top of it.
// Scale on the drawing (1166 px wide render): ≈21.55 px per foot; x 4.4 ft ↔ 278 px, z 3.4 ft ↔ 464 px.
// Everything here is relative to the first-floor level; the floor sits `elevation` feet above the ground floor.

import { PLAN2 } from "./revisedSecond";

const OUT = 0.6, IN = 0.4, RAIL = 3.5;

export const PLAN1 = {
  id: "rff",
  name: "Revised first floor",
  height: 10,
  elevation: 11, // 10 ft ceiling + 1 ft slab
  map: "/plans/revised-first.jpg",
  mapPoint: (x, z) => ({ px: (278 + (x - 4.4) * 21.55 - 170) / 760, py: (464 + (z - 3.4) * 21.55 - 340) / 940 }),

  // warm ceiling lights (feet, plan coordinates)
  lights: [[10.5, 7.5], [11.6, 12], [14, 22], [20.8, 8.5], [27.9, 8.5], [8.5, 31], [22.5, 30.5], [25.4, 22.4], [18.6, 23.2], [8.5, 37.5]],

  walls: [
    // north: bay window with sunrise view (breakfast counter) + linear kitchen window
    [4.4, 3.4, 29.8, 3.4, OUT, [
      { at: 8.3, w: 5.9, type: "window", sill: 3.4 },
      { at: 17.35, w: 4.7, type: "window", sill: 3.6 },
      { at: 23.6, w: 2.6, type: "window", sill: 4 },
    ]],
    // west of the dining hall
    [4.4, 3.4, 4.4, 27.0, OUT, [{ at: 5.6, w: 2.8, type: "window" }, { at: 15.65, w: 2.5, type: "window" }]],
    // east outer wall: bathroom ventilator
    [29.8, 3.4, 29.8, 35.6, OUT, [{ at: 19.3, w: 1.6, type: "vent" }]],
    // bedroom south wall with window
    [16.0, 35.6, 29.8, 35.6, OUT, [{ at: 6.65, w: 3, type: "window" }]],
    // bedroom lounge → balcony: folding glass doors
    [0.8, 35.6, 16.0, 35.6, OUT, [{ at: 7.6, w: 9, type: "fold", panels: 6, glass: true, swing: 1, name: "Balcony door" }]],
    // bedroom lounge west wall
    [0.8, 27.0, 0.8, 35.6, OUT],
    // bedroom lounge north wall (door from the dining hall)
    [0.8, 27.0, 16.0, 27.0, IN, [{ at: 13.3, w: 2.8, type: "door", swing: 1, name: "Lounge door" }]],

    // bedroom block: entry from the dining hall into the dressing area
    [16.0, 20.4, 16.0, 35.6, IN, [{ at: 3.6, w: 2.6, type: "door", swing: 1, name: "Bedroom door" }]],
    [16.0, 20.4, 29.8, 20.4, IN],
    // bathroom
    [21.1, 20.4, 21.1, 25.3, IN, [{ at: 2.4, w: 2.2, type: "door", hinge: "end", swing: 1, name: "Bathroom door" }]],
    [21.1, 25.3, 29.8, 25.3, IN],
    [22.6, 23.6, 25.9, 23.6, 0.1, [{ at: 1.65, w: 3.3, type: "glass" }], { height: 7 }],

    // kitchen: open to the dining hall, door to the utility
    [16.0, 3.4, 16.0, 13.5, IN, [{ at: 6.3, w: 3, type: "open" }]],
    [26.0, 3.4, 26.0, 13.5, IN, [{ at: 8.6, w: 2.6, type: "door", swing: 1, name: "Utility door" }]],
    [16.0, 13.5, 29.8, 13.5, IN],
    // pooja room
    [9.1, 3.4, 9.1, 7.8, IN],
    [4.4, 7.8, 9.1, 7.8, IN, [{ at: 2.35, w: 2.7, type: "door", leaves: 2, swing: 1, name: "Pooja room door" }]],

    // glass railings: staircase opening, slab cut-out, balcony
    [18.5, 17.0, 29.8, 17.0, 0.08, [{ at: 5.65, w: 11.3, type: "glass" }], { height: RAIL }],
    [4.4, 17.7, 11.9, 17.7, 0.08, [{ at: 3.75, w: 7.5, type: "glass" }], { height: RAIL }],
    [11.9, 17.7, 11.9, 27.0, 0.08, [{ at: 4.65, w: 9.3, type: "glass" }], { height: RAIL }],
    [0.8, 39.4, 16.0, 39.4, 0.08, [{ at: 7.6, w: 15.2, type: "glass" }], { height: RAIL }],
    [0.8, 35.6, 0.8, 39.4, 0.08, [{ at: 1.9, w: 3.8, type: "glass" }], { height: RAIL }],
    [16.0, 35.6, 16.0, 39.4, 0.08, [{ at: 1.9, w: 3.8, type: "glass" }], { height: RAIL }],
  ],

  // standing spots (feet; heading 0 = up the drawing, 90 = right)
  spots: [
    { id: "f-dining", floor: 1, face: "the bay window (breakfast counter)", room: "Dining hall", x: 12.6, z: 16.0, heading: 0 },
    { id: "f-pooja", floor: 1, face: "the pooja room doors", room: "Pooja room", x: 7.6, z: 13.2, heading: 0 },
    { id: "f-kitchen", floor: 1, face: "the sink and the window", room: "Kitchen", x: 20.6, z: 9.4, heading: 0 },
    { id: "f-utility", floor: 1, face: "the washing machine", room: "Utility (laundry)", x: 27.9, z: 10.5, heading: 0 },
    { id: "f-stairs", floor: 1, face: "the staircase", room: "Staircase landing", x: 17.2, z: 15.3, heading: 90 },
    { id: "f-bedroom", floor: 1, face: "the bed (east wall)", room: "Bedroom", x: 19.6, z: 30.2, heading: 90 },
    { id: "f-bath", floor: 1, face: "the WC wall", room: "Bathroom", x: 23.2, z: 22.2, heading: 90 },
    { id: "f-lounge", floor: 1, face: "the balcony doors", room: "Bedroom lounge", x: 9.0, z: 29.6, heading: 180 },
    { id: "f-balcony", floor: 1, face: "the glass doors to the lounge", room: "Balcony", x: 8.4, z: 38.4, heading: 0 },
  ],

  build(k) {
    const { M, B, C, S, floor, ceiling, plant, H } = k;

    // ---------- slab (floor structure) and roof slab ----------
    const slabs = [[4.1, 3.1, 30.1, 13.5], [4.1, 13.5, 18.5, 17.7], [18.5, 17.0, 30.1, 20.4], [11.9, 17.7, 18.5, 27.0], [18.5, 20.4, 30.1, 27.0], [0.5, 27.0, 30.1, 35.9]];
    slabs.forEach(([x0, z0, x1, z1]) => B(M.accent, (x0 + x1) / 2, (z0 + z1) / 2, x1 - x0, z1 - z0, -1, -0.02));
    B(M.accent, 8.25, 37.65, 15.5, 3.9, -0.8, -0.02); // balcony slab
    const roofs = [[4.1, 3.1, 30.1, 13.5], [4.1, 13.5, 30.1, 17.0], [4.1, 17.0, 17.7, 17.7], [11.9, 17.7, 17.7, 27.0], [17.7, 20.4, 30.1, 27.0], [0.5, 27.0, 30.1, 35.9]];
    roofs.forEach(([x0, z0, x1, z1]) => { B(M.accent, (x0 + x1) / 2, (z0 + z1) / 2, x1 - x0, z1 - z0, H, H + 0.8); });
    B(M.accent, 11.0, 17.15, 13.8, 0.3, H, H + 0.8); // keep the stair band edge tidy

    // ---------- floors & ceilings ----------
    floor(M.marble, 4.4, 3.4, 16.0, 13.5, 0.01, 5);
    floor(M.marble, 4.4, 13.5, 18.5, 17.7, 0.01, 5);
    floor(M.marble, 11.9, 17.7, 16.0, 27.0, 0.01, 5);
    floor(M.marble, 16.0, 17.0, 29.8, 20.4, 0.01, 5);
    floor(M.tile, 16.0, 3.4, 26.0, 13.5, 0.02, 2);
    floor(M.tile, 26.0, 3.4, 29.8, 13.5, 0.02, 2);
    floor(M.tile, 21.1, 20.4, 29.8, 25.3, 0.03, 2);
    floor(M.oak, 16.0, 20.4, 21.1, 35.6, 0.02, 3);
    floor(M.oak, 21.1, 25.3, 29.8, 35.6, 0.02, 3);
    floor(M.marble, 0.8, 27.0, 16.0, 35.6, 0.01, 5);
    floor(M.paver, 0.8, 35.6, 16.0, 39.4, 0.02, 2);
    ceiling(4.4, 3.4, 29.8, 13.5);
    ceiling(4.4, 13.5, 29.8, 17.0);
    ceiling(4.4, 17.0, 17.7, 17.7);
    ceiling(11.9, 17.7, 17.7, 27.0);
    ceiling(17.7, 20.4, 29.8, 35.6);
    ceiling(0.8, 27.0, 17.7, 35.6);
    B(M.glow, 10.5, 3.9, 11, 0.1, H - 0.6, H - 0.55); // cove light over the bay window
    B(M.glow, 8.4, 27.4, 14, 0.1, H - 0.6, H - 0.55);

    // lift duct continues up
    B(M.accent, 2.3, 15.9, 3.4, 4.7, -1, H + 1);

    // ---------- pooja room ----------
    B(M.walnut, 6.75, 3.85, 3.9, 0.12, 0, 8); // back panel
    B(M.teak, 6.75, 4.3, 3.2, 1.0, 0, 3.0); B(M.lacquer, 6.75, 4.3, 3.0, 0.9, 3.0, 3.15);
    B(M.teak, 6.75, 4.05, 2.4, 0.6, 3.15, 5.6); B(M.teak, 6.75, 4.05, 2.8, 0.7, 5.6, 5.8); // mandir
    C(M.brass, 6.0, 4.5, 0.12, 3.15, 3.5); C(M.brass, 7.5, 4.5, 0.12, 3.15, 3.5);
    S(M.glow, 6.0, 3.6, 4.5, 0.08); S(M.glow, 7.5, 3.6, 4.5, 0.08);
    B(M.glow, 6.75, 3.95, 2.2, 0.05, 5.4, 5.5);
    B(M.rug, 6.75, 6.2, 2.8, 2, 0.02, 0.05);

    // ---------- dining hall + breakfast counter at the bay window ----------
    B(M.walnut, 12.7, 4.25, 5.6, 1.3, 0, 3.2); B(M.granite, 12.7, 4.35, 5.9, 1.7, 3.2, 3.35);
    [10.8, 12.7, 14.6].forEach((x) => { C(M.brass, x, 5.6, 0.06, 0, 2.6); C(M.olive, x, 5.6, 0.6, 2.6, 2.85); });
    B(M.rug, 11.6, 11.7, 8, 5.6, 0.02, 0.04);
    B(M.walnut, 11.6, 11.7, 5.4, 3, 2.35, 2.5);
    [[9.4, 10.5], [13.8, 10.5], [9.4, 12.9], [13.8, 12.9]].forEach(([x, z]) => B(M.walnut, x, z, 0.25, 0.25, 0, 2.35));
    const chair = (x, z, bz, bx = 0) => {
      B(M.walnut, x, z, 1.3, 1.3, 1.3, 1.45); B(M.linen, x, z, 1.2, 1.2, 1.45, 1.65);
      if (bx) B(M.walnut, x + bx, z, 0.12, 1.3, 1.45, 3.1); else B(M.walnut, x, z + bz, 1.3, 0.12, 1.45, 3.1);
      [[-0.55, -0.55], [0.55, -0.55], [-0.55, 0.55], [0.55, 0.55]].forEach(([dx, dz]) => B(M.walnut, x + dx, z + dz, 0.1, 0.1, 0, 1.3));
    };
    chair(10.1, 9.6, -0.6); chair(13.1, 9.6, -0.6); chair(10.1, 13.8, 0.6); chair(13.1, 13.8, 0.6);
    chair(8.3, 11.7, 0, -0.6); chair(14.9, 11.7, 0, 0.6);
    B(M.brass, 11.6, 11.7, 3.6, 0.3, 7.3, 7.45); B(M.glow, 11.6, 11.7, 3.4, 0.2, 7.25, 7.3); // pendant
    [10.2, 13.0].forEach((x) => B(M.brass, x, 11.7, 0.03, 0.03, 7.45, H));
    B(M.accent, 5.65, 12.65, 1.1, 2.7, 0, H); // designer column
    plant(15.2, 4.6, 0.9, 0);

    // ---------- kitchen ----------
    B(M.lacquer, 20.05, 4.45, 8.1, 2.0, 0.3, 2.9); B(M.walnut, 20.05, 4.6, 8.1, 1.7, 0, 0.3);
    B(M.granite, 20.05, 4.45, 8.1, 2.1, 2.9, 3.05);
    B(M.lacquer, 25.0, 6.6, 1.8, 2.4, 0.3, 2.9); B(M.granite, 25.0, 6.6, 1.9, 2.5, 2.9, 3.05);
    B(M.lacquer, 25.0, 4.45, 1.8, 2.0, 0.3, 2.9); B(M.granite, 25.0, 4.45, 1.9, 2.1, 2.9, 3.05);
    B(M.steel, 18.9, 4.5, 1.8, 1.3, 2.95, 3.07); C(M.steel, 18.9, 3.9, 0.05, 3.05, 4.0); // sink + tap
    B(M.black, 22.9, 4.5, 2.2, 1.5, 3.05, 3.08); // hob
    [[22.4, 4.1], [23.4, 4.1], [22.4, 4.9], [23.4, 4.9]].forEach(([x, z]) => C(M.steel, x, z, 0.22, 3.08, 3.12));
    B(M.steel, 22.9, 4.05, 2.4, 1.6, 6.2, 6.6); B(M.steel, 22.9, 3.85, 1.0, 0.8, 6.6, H); // chimney
    B(M.walnut, 17.6, 3.95, 3.1, 1.1, 5.2, 7.8); B(M.walnut, 25.0, 3.95, 1.8, 1.1, 5.2, 7.8); // upper cabinets
    B(M.glow, 17.6, 4.55, 3.0, 0.05, 5.15, 5.2);
    B(M.steel, 17.5, 12.3, 2.6, 2.2, 0, 6.0); B(M.black, 17.5, 11.18, 0.05, 0.05, 2, 5); // refrigerator
    B(M.teak, 21.7, 13.2, 5, 0.5, 0, 7.5); // tall pantry along the stair wall

    // ---------- utility (laundry) ----------
    B(M.white, 28.4, 4.6, 2.2, 2.2, 0, 2.9); B(M.black, 28.4, 5.72, 1.2, 0.05, 0.9, 2.1);
    B(M.sage, 26.9, 4.5, 1.6, 2.0, 0, 2.8); B(M.granite, 26.9, 4.5, 1.7, 2.1, 2.8, 2.95); B(M.steel, 26.9, 4.5, 1.1, 1.2, 2.95, 3.0);
    [8.0, 8.6, 9.2, 9.8].forEach((z) => B(M.steel, 27.9, z, 3.2, 0.06, 8.4, 8.46)); // ceiling pulley
    B(M.steel, 27.9, 8.9, 0.06, 2.4, 8.46, H);
    B(M.blue, 27.2, 8.6, 1.0, 0.04, 6.6, 8.4); B(M.linen, 28.5, 9.2, 1.2, 0.04, 6.2, 8.4); B(M.olive, 27.6, 9.8, 0.9, 0.04, 6.9, 8.4);

    // ---------- staircase (up to the terrace) ----------
    for (let i = 0; i < 17; i++) B(M.oak, 18.85 + i * 0.66, 18.7, 0.66, 3.1, 0.635 * (i + 1) - 0.3, 0.635 * (i + 1)); // up to the second floor
    B(M.glass, 23.95, 17.15, 11.0, 0.06, 0.6, H);

    // ---------- dressing + bedroom ----------
    B(M.lacquer, 18.6, 21.3, 4.6, 1.4, 0, 8); B(M.glass, 18.6, 22.02, 1.6, 0.04, 1, 7); // wardrobe + mirror
    B(M.walnut, 26.4, 29.3, 6.4, 5.8, 0, 1.2); B(M.linen, 26.5, 29.3, 6.0, 5.6, 1.2, 2.0); B(M.olive, 24.6, 29.3, 2.6, 5.9, 2.0, 2.12);
    B(M.walnut, 29.45, 29.3, 0.35, 6.8, 0, 4.6); B(M.linen, 28.7, 28.0, 0.6, 2, 2, 2.9); B(M.linen, 28.7, 30.6, 0.6, 2, 2, 2.9);
    [25.9, 32.7].forEach((z) => { B(M.walnut, 29.0, z, 1.4, 1.4, 0, 1.8); C(M.linen, 29.0, z, 0.5, 2.5, 3.3); C(M.brass, 29.0, z, 0.25, 1.8, 2.5); });
    B(M.rug, 23.3, 29.3, 4.5, 7.5, 0.03, 0.05);
    B(M.walnut, 16.65, 29.3, 0.9, 6, 0, 1.6); B(M.black, 16.25, 29.3, 0.1, 4.6, 3.4, 6.0); // TV unit opposite the bed
    B(M.lacquer, 19.0, 35.1, 4.6, 0.9, 0, 2.6); // chest of drawers

    // ---------- bathroom ----------
    B(M.tile, 25.45, 20.65, 8.6, 0.06, 0, 7.5); B(M.tile, 29.55, 22.85, 0.06, 4.4, 0, 7.5); B(M.tile, 25.45, 25.05, 8.6, 0.06, 0, 7.5);
    B(M.walnut, 24.4, 21.1, 2.6, 1.3, 1.9, 2.7); B(M.white, 24.4, 21.1, 1.6, 1.0, 2.7, 3.0); B(M.glass, 24.4, 20.72, 2.4, 0.05, 3.6, 6.2);
    B(M.white, 28.9, 22.6, 1.5, 1.4, 0, 1.4); B(M.white, 29.35, 22.6, 0.5, 1.2, 1.4, 2.7);
    C(M.steel, 24.0, 24.5, 0.35, 7.0, 7.05); C(M.steel, 24.0, 24.9, 0.05, 4, 7);

    // ---------- bedroom lounge ----------
    B(M.rug, 9.0, 31.4, 7, 5, 0.02, 0.04);
    B(M.sofa, 9.5, 28.6, 5.8, 2.0, 0, 1.3); B(M.sofa, 9.5, 27.75, 5.8, 0.5, 1.3, 2.6);
    B(M.sofa, 6.4, 28.6, 0.5, 2.0, 1.3, 2.0); B(M.sofa, 12.6, 28.6, 0.5, 2.0, 1.3, 2.0);
    B(M.linen, 8.0, 28.15, 1.4, 0.4, 1.3, 2.4); B(M.blue, 11.0, 28.15, 1.4, 0.4, 1.3, 2.4);
    B(M.walnut, 5.2, 28.6, 1.5, 1.3, 0, 1.7); C(M.brass, 5.2, 28.6, 0.12, 1.7, 2.6); C(M.linen, 5.2, 28.6, 0.45, 2.6, 3.4);
    C(M.walnut, 9.5, 31.2, 1.2, 1.15, 1.3); C(M.walnut, 9.5, 31.2, 0.35, 0, 1.15);
    B(M.walnut, 1.75, 27.7, 1.5, 2.6, 2.4, 2.55); B(M.walnut, 1.75, 26.55, 1.4, 0.1, 0, 2.4); B(M.walnut, 1.75, 28.85, 1.4, 0.1, 0, 2.4); // study table
    C(M.black, 3.0, 27.7, 0.6, 1.4, 1.55); C(M.steel, 3.0, 27.7, 0.06, 0, 1.4); B(M.black, 3.45, 27.7, 0.1, 1.1, 1.55, 3.2); // chair
    B(M.lacquer, 1.75, 31.8, 1.6, 5.6, 0, 8); // wardrobe / clothing place
    plant(14.8, 34.6, 0.9, 0);

    // ---------- balcony ----------
    B(M.stone, 1.6, 37.5, 1.0, 3.4, 0, 1.6); plant(1.6, 36.6, 0.8, 1.6); plant(1.6, 38.4, 0.8, 1.6);
    [[6.6, 37.6], [10.4, 37.6]].forEach(([x, z]) => { B(M.teak, x, z, 1.8, 1.8, 0, 1.4); B(M.linen, x, z, 1.6, 1.6, 1.4, 1.7); B(M.teak, x, z + 0.85, 1.8, 0.15, 1.4, 3.0); });
    C(M.walnut, 8.5, 37.6, 0.8, 1.6, 1.7); C(M.brass, 8.5, 37.6, 0.08, 0, 1.6);
  },
};

// the second floor stacks on top of this one
PLAN1.upper = PLAN2;
