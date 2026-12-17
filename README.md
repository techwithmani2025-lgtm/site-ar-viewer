# Site AR Viewer

Private web app to show the finished design of each room over the live camera at a construction site.
Works in the browser on iPad, Android and iPhone (needs HTTPS for camera and motion).

## Phase 1 – Room Lens prototype (this version)

- `/lens`: live back camera with the finished design layered on top
- Gyroscope tracking: the design turns with the tablet (with jitter smoothing)
- **Lock**: face the reference wall and lock the design onto it; **⟲/⟳** and drag to fine-tune
- **Now ↔ Finished** slider (transparency) and **Split** view (drag the divider)
- **Zoom** slider to match the camera's field of view
- **Design ▾**: load your own 360° render (2:1 equirectangular JPG, up to the GPU limit, e.g. 8K) or use the demo living room
- Demo room is a detailed PBR scene baked once into a 2K-per-face 360° cube, so it stays smooth on phones
- No motion sensor (desktop): drag to look around

## Run locally

```bash
npm install
npm run dev
```

Camera and motion sensors only work over HTTPS (or localhost), so test on a phone or tablet via the Vercel deployment.

## Next phases

2. Dashboard: login, projects → floors → rooms → spots, uploads (Supabase)
3. QR stickers per standing spot + in-app scanning
4. Full site flow, offline caching
5. Share page, branding

## Ground floor plan (revised)

`lib/plans/revisedGround.js` models the revised ground floor (walls, doors, windows, furniture) in feet from the drawing.
In the lens: **Design ▾ → Ground floor plan** or **Rooms** → tap the room you're standing in (numbered spots on the plan).
The house is built in 3D once and each room's 360° view is baked from its standing spot (`lib/houseBake.js`).

## First floor (revised)

`lib/plans/revisedFirst.js` models the revised first floor (dining hall with bay-window breakfast counter, pooja room,
kitchen, utility, staircase to the terrace, dressing + bedroom + bathroom, bedroom lounge and balcony).
It uses the same feet coordinates as the ground floor and is lifted 11 ft (10 ft ceiling + 1 ft slab) on top of it.
The ground-floor staircase is now one straight flight that arrives beside the dining hall.
In the lens: **Rooms** → **First floor** tab.

## Second floor (revised)

`lib/plans/revisedSecond.js` models the revised second floor (corridor with walk-on sky window, party area with bar
counter, veranda, laundry terrace, spiral-stair terrace, master suite with mat + sofa, bed, dressing, walk-in wardrobe,
bathroom, balcony). It sits on the first floor's roof slab, 21.8 ft above the ground floor.
In the lens: **Rooms** → **Second floor** tab.
