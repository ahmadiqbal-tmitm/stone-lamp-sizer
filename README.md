# Stone lamp sizer

A small website for sizing stone wall lamps and stone casings for switches, sockets and a speaker, live at [lamps.everyness.studio](https://lamps.everyness.studio). Pick one of 25 lamps, 11 switch casings (each in 2, 3 and 4 gang), 11 socket casings (each single and double) or 9 speaker casings, type the height, width and depth you want, and it works out every piece to cut, the weight, the stone to buy and the cost.

> **Not tested yet.** These are design drawings. None of the lamps has been built, and the hook pockets, angled edges and bulb limits are estimates. Make a full-size test in card or MDF before you cut stone. Use LED bulbs only and have an electrician do the wiring.

## What it does

- Lets you change height, width and depth separately, or keep the proportions. Edge angles are worked out again for the new shape. Slab thickness, hook pockets and keyholes stay the same size, and the pieces around them adjust so the joints still meet.
- Lets you pick the stone for each lamp, or for each colour in a mixed lamp, from a list with small pictures. The lit picture is painted with that stone, with the veins running round the corners.
- Saves a cut file (DXF) for a CNC or waterjet machine, in real mm at the size you set, with outlines, holes, pockets, grooves and angled edges on separate layers.
- Has a category list for wall lamps, switch casings, socket casings and speaker casings. Every category now has designs.
- Switch casings are one piece of stone that hides the switch's own metal plate, so only the metal toggle knobs come through. Pick 2, 3 or 4 gang and one of 7 knob colours, and compare all 7 on the stone you chose. The knobs are drawn from Don Marco's S1 range: the plate sizes (86 x 90 and 146 x 90 mm) come from its data sheets, and the knob positions and lengths are measured from photos, so buy one and measure it first.
- Socket casings cover complete switched sockets, with one 80 mm round hole for each. In both cases the stone is only a cover, and an electrician does the electrical part.
- Shows a cutting drawing with sizes in mm, at page size or true size, a side view of every angled edge, and how the pieces meet.
- Shows how each lamp and speaker casing goes on the wall and lifts off again without tools. [HANGING.md](HANGING.md) explains the methods and which design uses which.
- Joins corners at an angle, with an unfolded layout so the veins can run round them.
- Shows the bulb, holder and hook bar behind the stone from the front, side, above and below, and warns when the bulb is too close.
- Adds up stone in square metres and square feet, with an extra for waste.
- Works out the cost from your own price per square metre.
- Keeps a shopping list of the styles you choose. Your numbers are saved in your own browser and sent nowhere.

## Run it

There is nothing to install or build. Download the files and open `public/index.html`, or put the `public` folder on any web host.

For Cloudflare, `wrangler.jsonc` holds the settings. Change or remove its `routes` line first, because it points to our own address.

## Updates

This repo is the master copy. Every change is made here first, on the `main` branch. Cloudflare then puts it on [lamps.everyness.studio](https://lamps.everyness.studio) by itself, usually within a minute. Nothing is uploaded to Cloudflare by hand. To undo a change, revert its commit.

## Files

| File | What it holds |
|---|---|
| `public/index.html` | The page: layout, drawings and controls |
| `public/calc.js` | The sums: sizes, weight and stone. It uses no page code, so you can reuse it elsewhere |
| `public/fit.js` | Where the light sits behind the stone, with typical bulb sizes |
| `public/lamps.js` | The 25 lamps and all their pieces |
| `public/switches.js` | The switch casings, in the same layout as the lamps |
| `public/sockets.js` | The socket casings, in the same layout as `lamps.js` |
| `public/speakers.js` | The speaker casings: a stone rim and back for a flat, square speakerphone that slips in, with its corner microphones left open and cloth over its face. The wall casings hang on a hidden plate, and the cable slot is open to the edge |
| `public/sw/` | The light and shade of each casing, and the knobs and screws |
| `public/art.js` | Each lamp picture as shapes, ready to be painted with any stone |
| `public/stones.js` | The list of stones and their edge colours |
| `public/stones/` | A repeating texture for each stone, 900 mm across, and its small picture |
| `public/img/` | A small picture of each lamp for the strip at the top |

The stone names follow the onyx range on [glaze.ae](https://glaze.ae/en/products/onyx), plus Lumix, the Crystallo types and Fascination from its [quartzite range](https://glaze.ae/en/products/quartzite). The textures are drawn from scratch to look like each type. They are not Glaze's photos, and this project is not connected to Glaze.

## Add or change a lamp

Each lamp in `public/lamps.js` lists its original height `H`, width `W`, depth `D` and `pieces`, all in mm.

- A point written `[x, y]` scales with the lamp.
- A point written `[x, y, fx, fy]` keeps the part `fx, fy` at a fixed size. Use this for slab thickness, pockets and keyholes.
- `ax` says which lamp size each side of the piece follows: `x` width, `y` height, `z` depth. It is `xy` if missing.
- `arc` keeps rounded tops round when only the height changes.
- Angled pieces use `p3` in place of `out`: their corners in space, `[x, y, z]`. The flat shape and the joint angles are worked out from these.
- `q` is how many of that piece to cut, `t` is its thickness and `s` is its stone.
- `base` is the stone one lamp needs at its original size, in square mm.
- `net` says how the outside unfolds, so matching pieces can be cut side by side.
- `fit` places the light plate and bulbs.
- `need` sets when the "too small for the light" warning shows, for each of the three sizes.
