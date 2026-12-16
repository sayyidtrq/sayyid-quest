# Sayyid Quest

An autobiographical, DS-style pixel-art RPG about my journey as a software engineer. Work in progress.

```sh
npm install
npm run dev      # http://localhost:5173 — arrows/WASD to walk, Shift to run
npm test         # Playwright smoke test (first time: npx playwright install chromium)
npm run build    # dist/ for itch.io
npm run art      # regenerate placeholder art in public/assets/
```

Maps live in `public/maps/*.tmj` and open in [Tiled](https://www.mapeditor.org/).
Design, story and stack notes: [`docs/`](docs/).
