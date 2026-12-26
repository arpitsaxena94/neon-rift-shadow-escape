# Neon Rift: Shadow Escape

A mobile-first neon maze arcade game built with vanilla HTML, CSS and JavaScript.

## Play locally
Open `index.html` in a browser. For PWA/service-worker testing, serve the folder over HTTP:

```powershell
npx http-server . -p 8080
```

Then open `http://localhost:8080`.

## Controls
- WASD / Arrow keys: move
- Space / Pulse button: stun nearby sentry bots
- Touch D-pad: mobile movement

## Deploy
Static site. Publish the repository root on Render Static Sites. No build command; publish directory `.`.

## Notes
This is the first playable prototype. The maze layout, enemy AI and level progression are intentionally small and easy to extend.
