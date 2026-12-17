// REVISED 2ND FLOOR (PDF plan) — measured in feet, same origin and axes as the floors below
// (north-west corner of the plot, X → right, Z → down).
// Scale on the drawing (1166 px wide render): ≈21.1 px per foot; x 4.4 ft ↔ 296 px, z 13.5 ft ↔ 692 px.
// Heights are relative to this floor, which sits on the first floor's roof slab (21.8 ft above the ground floor).

const OUT = 0.6, IN = 0.4, RAIL = 3.5, PARAPET = 3.5;

export const PLAN2 = {
  id: "rsf",
  name: "Revised second floor",
  height: 10,
  elevation: 21.8, // first floor 11 ft + 10 ft ceiling + 0.8 ft roof slab
  map: "/plans/revised-second.jpg",
  mapPoint: (x, z) => ({ px: (296 + (x - 4.4) * 21.1 - 190) / 740, py: (692 + (z - 13.5) * 21.1 - 440) / 850 }),

  lights: [[10.5, 15.2], [23.5, 15.2], [10.6, 26], [20.1, 25.5], [27.3, 24.5], [27.2, 31.5], [21.3, 8.3], [10.5, 32.5]],

  walls: [
    // corridor ↔ open terrace: French door + long window without curtain
    [4.4, 13.5, 16.3, 13.5, OUT, [
      { at: 2.1, w: 3.0, type: "door", leaves: 2, glass: true, swing: -1, name: "French door (terrace)" },
      { at: 7.75, w: 8.0, type: "window", sill: 1.2 },
    ]],
    [16.3, 13.5, 29.8, 13.5, IN], // party area ↔ staircase
    // west: corridor (window by the sky window) + suite
    [4.4, 13.5, 4.4, 20.4, OUT, [{ at: 3.45, w: 3, type: "window" }]],
    [4.4, 20.4, 4.4, 35.6, OUT],
    // east outer wall: bathroom ventilator
    [29.8, 13.5, 29.8, 35.6, OUT, [{ at: 8.6, w: 1.4, type: "vent" }]],
    // suite south wall: glass doors to the balcony, bay window with seating
    [4.4, 35.6, 29.8, 35.6, OUT, [
      { at: 6.6, w: 7, type: "fold", panels: 4, glass: true, swing: 1, name: "Balcony door" },
      { at: 18.55, w: 2.4, type: "window", sill: 1.9 },
    ]],
    // suite north wall with its door from the corridor
    [4.4, 20.4, 29.8, 20.4, IN, [{ at: 3.4, w: 2.6, type: "door", swing: 1, name: "Suite door" }]],
    // bathroom
    [24.9, 20.4, 24.9, 29.4, IN],
    [24.9, 29.4, 29.8, 29.4, IN, [{ at: 3.1, w: 2.2, type: "door", hinge: "end", swing: 1, name: "Bathroom door" }]],
    [27.6, 23.0, 29.8, 23.0, 0.1, [{ at: 1.1, w: 2.2, type: "glass" }], { height: 7 }],

    // party area: glass to the north and east, door from the veranda, door to the spiral-stair terrace
    [16.3, 3.4, 16.3, 13.5, OUT, [{ at: 8.4, w: 2.4, type: "door", swing: -1, name: "Party area door" }]],
    [16.3, 3.4, 26.2, 3.4, OUT, [{ at: 4.95, w: 9.4, type: "glass" }]],
    [26.2, 3.4, 26.2, 13.5, OUT, [{ at: 3.0, w: 4.8, type: "glass" }, { at: 7.9, w: 2.4, type: "door", glass: true, swing: 1, name: "Terrace door" }]],

    // parapets round the open terraces
    [4.4, 3.4, 16.3, 3.4, 0.5, [], { height: PARAPET }],
    [4.4, 3.4, 4.4, 13.5, 0.5, [], { height: PARAPET }],
    [26.2, 3.4, 29.8, 3.4, 0.5, [], { height: PARAPET }],
    [29.8, 3.4, 29.8, 13.5, 0.5, [], { height: PARAPET }],
    // glass railings: stair opening, balcony
    [18.5, 17.0, 28.6, 17.0, 0.08, [{ at: 5.05, w: 10.1, type: "glass" }], { height: RAIL }],
    [18.5, 17.0, 18.5, 20.4, 0.08, [{ at: 1.7, w: 3.4, type: "glass" }], { height: RAIL }],
    [0.5, 39.6, 17.0, 39.6, 0.08, [{ at: 8.25, w: 16.5, type: "glass" }], { height: RAIL }],
    [0.5, 27.0, 0.5, 39.6, 0.08, [{ at: 6.3, w: 12.6, type: "glass" }], { height: RAIL }],
    [17.0, 35.6, 17.0, 39.6, 0.08, [{ at: 2.0, w: 4.0, type: "glass" }], { height: RAIL }],
    [0.5, 27.0, 4.4, 27.0, 0.08, [{ at: 1.95, w: 3.9, type: "glass" }], { height: RAIL }],
  ],

  spots: [
    { id: "s-corridor", floor: 2, face: "the French door and long window", room: "Corridor", x: 11.5, z: 16.0, heading: 0 },
    { id: "s-stairs", floor: 2, face: "along the corridor", room: "Stair landing", x: 27.6, z: 15.2, heading: 270 },
    { id: "s-party", floor: 2, face: "the sofas", room: "Party area", x: 22.0, z: 11.2, heading: 0 },
    { id: "s-veranda", floor: 2, face: "the plants", room: "Veranda", x: 14.0, z: 11.6, heading: 0 },
    { id: "s-laundry", floor: 2, face: "the washing machine", room: "Laundry terrace", x: 8.5, z: 10.5, heading: 0 },
    { id: "s-spiral", floor: 2, face: "the spiral stairs", room: "Spiral-stair terrace", x: 28.0, z: 5.6, heading: 180 },
    { id: "s-bedroom", floor: 2, face: "the bed", room: "Master suite", x: 20.1, z: 32.0, heading: 0 },
    { id: "s-sitting", floor: 2, face: "the TV wall", room: "Sitting area (mat + sofa)", x: 13.8, z: 31.0, heading: 300 },
    { id: "s-dressing", floor: 2, face: "the walk-in wardrobe", room: "Dressing", x: 27.2, z: 31.0, heading: 180 },
    { id: "s-bath", floor: 2, face: "the WC and shower", room: "Bathroom", x: 26.6, z: 27.6, heading: 0 },
    { id: "s-balcony", floor: 2, face: "the balcony doors", room: "Balcony", x: 11.0, z: 38.2, heading: 0 },
  ],

  build(k) {
    const { M, B, C, floor, ceiling, plant, H } = k;

    // ---------- structure: new slab where the floor below has no roof, roof slab over the rooms ----------
    [[6.6, 17.7, 11.9, 27.0], [4.1, 20.3, 6.6, 27.0], [17.6, 17.0, 18.5, 20.4], [0.2, 35.9, 17.3, 39.9]].forEach(([x0, z0, x1, z1]) =>
      B(M.accent, (x0 + x1) / 2, (z0 + z1) / 2, x1 - x0, z1 - z0, -0.8, -0.02));
    [[4.1, 13.5, 30.1, 20.4], [4.1, 20.4, 30.1, 35.9], [16.0, 3.1, 26.5, 13.5]].forEach(([x0, z0, x1, z1]) =>
      B(M.accent, (x0 + x1) / 2, (z0 + z1) / 2, x1 - x0, z1 - z0, H, H + 0.8));

    // ---------- floors & ceilings ----------
    floor(M.marble, 4.4, 13.5, 29.8, 17.0, 0.01, 5); // corridor + landing walkway
    floor(M.marble, 6.6, 17.0, 18.5, 20.4, 0.01, 5);
    floor(M.marble, 4.4, 17.0, 6.6, 17.7, 0.01, 5);
    B(M.glass, 5.5, 19.0, 2.2, 2.6, -0.3, 0.02); B(M.frame, 5.5, 17.7, 2.3, 0.12, -0.3, 0.03); B(M.frame, 5.5, 20.3, 2.3, 0.12, -0.3, 0.03); // sky window (walk-on glass)
    floor(M.marble, 4.4, 20.3, 6.6, 20.4, 0.01, 5);
    floor(M.oak, 4.4, 20.4, 24.9, 35.6, 0.02, 3);
    floor(M.oak, 24.9, 29.4, 29.8, 35.6, 0.02, 3);
    floor(M.tile, 24.9, 20.4, 29.8, 29.4, 0.03, 2);
    floor(M.oak, 16.3, 3.4, 26.2, 13.5, 0.02, 3);
    floor(M.paver, 4.4, 3.4, 16.3, 13.5, 0.02, 2);
    floor(M.paver, 26.2, 3.4, 29.8, 13.5, 0.02, 2);
    floor(M.paver, 0.5, 35.6, 17.0, 39.6, 0.02, 2);
    floor(M.paver, 0.5, 27.0, 4.4, 35.6, 0.02, 2);
    ceiling(4.4, 13.5, 29.8, 20.4);
    ceiling(4.4, 20.4, 29.8, 35.6);
    ceiling(16.3, 3.4, 26.2, 13.5);
    B(M.glow, 16.6, 13.9, 23, 0.1, H - 0.6, H - 0.55);
    B(M.glow, 12, 20.9, 15, 0.1, H - 0.6, H - 0.55);

    B(M.accent, 2.3, 15.9, 3.4, 4.7, -1, H + 1); // lift duct

    // ---------- laundry terrace (open to the sky) ----------
    B(M.white, 6.15, 4.55, 2.3, 1.5, 0, 2.9); B(M.black, 6.15, 5.32, 1.2, 0.05, 0.9, 2.1);
    [8.2, 10.7].forEach((x) => [3.9, 4.8].forEach((z) => B(M.steel, x, z, 0.08, 0.08, 0, 3.6)));
    [4.0, 4.3, 4.6, 4.8].forEach((z) => B(M.steel, 9.45, z, 2.6, 0.04, 3.55, 3.6));
    B(M.blue, 8.9, 4.3, 0.9, 0.03, 1.9, 3.55); B(M.linen, 9.9, 4.6, 1.1, 0.03, 1.6, 3.55); B(M.olive, 10.4, 4.0, 0.7, 0.03, 2.3, 3.55);

    // ---------- veranda / balcony with plants ----------
    B(M.stone, 14.1, 3.95, 4.2, 1.0, 0, 1.4); [12.8, 14.1, 15.4].forEach((x) => plant(x, 3.95, 1.0, 1.4));
    [5.4, 9.1].forEach((z) => { C(M.olive, 14.3, z, 0.9, 0.9, 1.4); B(M.olive, 14.3, z + (z < 7 ? -0.7 : 0.7), 1.6, 0.25, 1.4, 2.9); C(M.black, 14.3, z, 0.1, 0, 0.9); });
    B(M.teak, 13.9, 7.2, 1.2, 1.6, 1.4, 1.5); B(M.teak, 13.9, 7.2, 0.15, 0.15, 0, 1.4);

    // ---------- party area ----------
    B(M.rug, 21.0, 7.8, 7.5, 5.5, 0.03, 0.05);
    B(M.sofa, 22.1, 4.9, 6.2, 2.0, 0, 1.3); B(M.sofa, 22.1, 3.95, 6.2, 0.5, 1.3, 2.6);
    B(M.sofa, 17.9, 8.35, 2.0, 4.5, 0, 1.3); B(M.sofa, 16.95, 8.35, 0.5, 4.5, 1.3, 2.6);
    B(M.linen, 20.5, 4.35, 1.4, 0.4, 1.3, 2.4); B(M.blue, 23.6, 4.35, 1.4, 0.4, 1.3, 2.4); B(M.blue, 17.4, 7.2, 0.4, 1.4, 1.3, 2.4);
    B(M.walnut, 22.1, 8.3, 3.0, 2.2, 0, 1.25); B(M.glass, 22.1, 8.3, 3.4, 2.6, 1.25, 1.32);
    B(M.walnut, 17.9, 4.4, 1.5, 1.5, 0, 1.7); C(M.brass, 17.9, 4.4, 0.1, 1.7, 2.6); C(M.linen, 17.9, 4.4, 0.45, 2.6, 3.3);
    // bar counter with stools and back-lit shelf
    B(M.walnut, 22.55, 12.8, 6.5, 1.1, 0, 3.4); B(M.granite, 22.55, 12.7, 6.8, 1.5, 3.4, 3.55); B(M.glow, 22.55, 12.22, 6.3, 0.05, 0.3, 0.35);
    [20.4, 22.55, 24.7].forEach((x) => { C(M.brass, x, 11.3, 0.06, 0, 2.6); C(M.black, x, 11.3, 0.6, 2.6, 2.8); });
    [20.4, 22.55, 24.7].forEach((x) => { B(M.brass, x, 12.6, 0.03, 0.03, 7.6, H); B(M.glow, x, 12.6, 0.5, 0.5, 7.3, 7.6); });
    plant(25.4, 4.2, 0.9, 0);

    // ---------- spiral stairs (MS structure) up to the roof ----------
    C(M.black, 28.05, 10.6, 0.15, 0, H + 1);
    for (let i = 0; i < 16; i++) {
      const a = i * 0.42, y = 0.65 * (i + 1);
      B(M.black, 28.05 + Math.cos(a) * 0.85, 10.6 - Math.sin(a) * 0.85, 1.6, 0.6, y - 0.1, y, a);
    }
    plant(27.2, 4.2, 0.8, 0);

    // ---------- master suite ----------
    B(M.lacquer, 5.2, 22.4, 1.0, 2.4, 0, 7.5); // storage
    B(M.walnut, 5.0, 25.75, 0.9, 4.3, 0, 1.4); B(M.walnut, 4.8, 25.75, 0.15, 4.6, 1.4, 8.5); B(M.black, 4.92, 25.75, 0.08, 3.8, 3.6, 5.8); // TV wall
    B(M.walnut, 5.75, 31.6, 1.9, 7.2, 0, 2.9); B(M.granite, 5.75, 31.6, 2.0, 7.3, 2.9, 3.05); // multipurpose platform
    B(M.black, 5.6, 29.0, 1.0, 1.0, 3.05, 4.3); B(M.steel, 5.95, 29.0, 0.3, 0.6, 3.4, 3.7); // coffee machine
    B(M.walnut, 5.2, 33.5, 0.3, 3.0, 5.0, 5.1); B(M.walnut, 5.2, 33.5, 0.3, 3.0, 6.4, 6.5); // open shelves
    B(M.rug, 10.55, 26.0, 4.6, 6.1, 0.02, 0.04); B(M.sage, 10.55, 26.0, 1.3, 4.6, 0.04, 0.08); // mat
    B(M.sofa, 14.05, 25.95, 2.0, 5.9, 0, 1.3); B(M.sofa, 15.0, 25.95, 0.5, 5.9, 1.3, 2.6);
    B(M.linen, 14.6, 24.5, 0.4, 1.4, 1.3, 2.4); B(M.olive, 14.6, 27.4, 0.4, 1.4, 1.3, 2.4);
    // bed (headboard on the north wall) with side tables and lamps
    B(M.walnut, 20.1, 25.4, 5.9, 7.2, 0, 1.2); B(M.linen, 20.1, 25.6, 5.6, 6.6, 1.2, 2.0); B(M.olive, 20.1, 27.6, 5.95, 2.6, 2.0, 2.12);
    B(M.walnut, 20.1, 20.8, 6.8, 0.35, 0, 4.6); B(M.linen, 18.8, 21.7, 2, 0.6, 2, 2.9); B(M.linen, 21.4, 21.7, 2, 0.6, 2, 2.9);
    [16.2, 23.9].forEach((x) => { B(M.walnut, x, 22.1, 1.4, 1.4, 0, 1.8); C(M.linen, x, 22.1, 0.5, 2.5, 3.3); C(M.brass, x, 22.1, 0.25, 1.8, 2.5); });
    B(M.rug, 20.1, 30.6, 7, 3.2, 0.03, 0.05);
    // wardrobes, walk-in wardrobe, bay window seat
    B(M.lacquer, 18.5, 34.45, 5.8, 1.5, 0, 8);
    B(M.lacquer, 27.15, 34.45, 4.9, 1.5, 0, 8);
    B(M.walnut, 23.05, 34.95, 3.3, 1.2, 0, 1.6); B(M.linen, 23.05, 34.95, 3.1, 1.0, 1.6, 1.9); B(M.blue, 22.3, 35.3, 1.0, 0.3, 1.9, 2.7);
    C(M.olive, 27.0, 31.6, 0.9, 0, 1.4); B(M.glass, 29.45, 31.4, 0.05, 2.6, 1.0, 7.0); // ottoman + mirror

    // ---------- bathroom ----------
    B(M.tile, 27.35, 20.65, 4.9, 0.06, 0, 7.5); B(M.tile, 29.55, 24.9, 0.06, 9, 0, 7.5); B(M.tile, 25.15, 24.9, 0.06, 9, 0, 7.5);
    B(M.white, 27.9, 21.5, 1.4, 1.5, 0, 1.4); B(M.white, 27.9, 20.95, 1.2, 0.5, 1.4, 2.7);
    B(M.walnut, 25.75, 25.6, 1.3, 2.4, 1.9, 2.7); B(M.white, 25.75, 25.6, 1.0, 1.6, 2.7, 3.0); B(M.glass, 25.2, 25.6, 0.05, 2.2, 3.6, 6.2);
    C(M.steel, 28.9, 24.6, 0.35, 7.0, 7.05); C(M.steel, 29.5, 24.6, 0.05, 4, 7);

    // ---------- balcony ----------
    B(M.stone, 1.4, 31.0, 1.0, 7, 0, 1.6); [28.5, 31, 33.5].forEach((z) => plant(1.4, z, 0.8, 1.6));
    [[8.5, 37.8], [12.5, 37.8]].forEach(([x, z]) => { B(M.teak, x, z, 1.8, 1.8, 0, 1.4); B(M.linen, x, z, 1.6, 1.6, 1.4, 1.7); B(M.teak, x, z + 0.85, 1.8, 0.15, 1.4, 3.0); });
    C(M.walnut, 10.5, 37.8, 0.8, 1.6, 1.7); C(M.brass, 10.5, 37.8, 0.08, 0, 1.6);
    plant(15.8, 38.6, 0.9, 0);
  },
};
