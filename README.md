# Exercise 10: Programmatic video with Remotion

One video template makes a welcome video for every guest, without After Effects. Tyler Pe Benito, 101430261.

- `src/Welcome.tsx` is the template (1920x1080, 30 fps, 5 seconds)
- `names.json` is the guest list (32 made-up names)
- `render.mjs` renders one video per name
- `out/` has the 32 finished videos

## Run it

    npm install
    node render.mjs

To change the guests, edit `names.json` and run it again. Long names shrink to fit the screen.

To preview the template, run `npx remotion studio src/index.ts`.
