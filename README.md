# Stone lamp sizer

A small website for sizing stone wall lamps, live at [lamps.everyness.studio](https://lamps.everyness.studio). Pick one of 22 styles, type the height you want, and it works out every piece to cut, the weight, the stone to buy and the cost.

> **Not tested yet.** These are design drawings. None of the lamps has been built, and the hook pockets, angled edges and bulb limits are estimates. Make a full-size test in card or MDF before you cut stone. Use LED bulbs only and have an electrician do the wiring.

## What it does

- Resizes each lamp from its height. Slab thickness, hook pockets and keyholes stay the same size, and the pieces around them adjust so the joints still meet.
- Shows a cutting drawing with sizes in mm, at page size or true size.
- Adds up stone in square metres and square feet, with an extra for waste.
- Works out the cost from your own price per square foot.
- Keeps a shopping list of the styles you choose. Your numbers are saved in your own browser and sent nowhere.

## Run it

There is nothing to install or build. Download the files and open `public/index.html`, or put the `public` folder on any web host.

For Cloudflare, `wrangler.jsonc` holds the settings. Change or remove its `routes` line first, because it points to our own address.

## Files

| File | What it holds |
|---|---|
| `public/index.html` | The page: layout, drawings and controls |
| `public/calc.js` | The sums: sizes, weight and stone. It uses no page code, so you can reuse it elsewhere |
| `public/lamps.js` | The 22 lamps and all their pieces |
| `public/img/` | A picture of each lamp |

## Add or change a lamp

Each lamp in `public/lamps.js` lists its original height `H`, width `W`, depth `D` and `pieces`, all in mm.

- A point written `[x, y]` scales with the lamp.
- A point written `[x, y, fx, fy]` keeps the part `fx, fy` at a fixed size. Use this for slab thickness, pockets and keyholes.
- `q` is how many of that piece to cut, `t` is its thickness and `s` is its stone.
- `base` is the stone one lamp needs at its original height, in square mm.
- `need` sets when the "too small for the light" warning shows.
