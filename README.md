# AI Agent Studio Cloud — Android-only deployment starter

This is a **working-source starter**, not a verified production video or autonomous AI-agent implementation. It renders a pitched MapLibre map with a glowing route using Chromium screenshots and FFmpeg in GitHub Actions. The scene is **2.5D**, not terrain-elevation 3D. No voice-over or LLM agent is connected yet. The default OSM raster tiles are not satellite imagery. Esri satellite mode is opt-in and requires verifying usage rights and rate limits before automated use.

## Install without a computer

1. On Android, open https://github.com/new in your browser and create a **private** repository, e.g. `ai-agent-studio-cloud`.
2. Upload the **contents** of this ZIP to the repository root, preserving `.github/workflows/render.yml`. GitHub mobile web may hide dotfolders: if needed, use the GitHub web editor at `github.dev` or upload files individually using the web UI. A ZIP uploaded as a single file will **not** run.
3. Open **Actions** > **Render Map Demo** > **Run workflow**. You may need to enable Actions in repository settings.
4. Wait for the workflow to finish. Open its run, scroll to **Artifacts**, and download `map-video-and-report` on Android.
5. To change the topic/title/camera: edit `config/video.json` on GitHub, commit, then run workflow again. Editing the config also triggers a run automatically.

## Customize

- `config/video.json`: title, subtitle, frame size, duration, camera keyframe endpoints.
- `web/index.html`: MapLibre rendering, route line, titles, visual theme.
- `scripts/render.mjs`: browser frame capture and FFmpeg encoding.
- `.github/workflows/render.yml`: cloud rendering job.

### Important limitations

- This project is a reproducible cloud-rendering foundation, **not** a complete AI-agent studio. It does not yet research topics, synthesize Vietnamese narration, generate scripts, retrieve licensed assets, or auto-judge video quality.
- Default `mapStyle: "osm"` uses OpenStreetMap tiles. OpenStreetMap's public tile service has usage policies and is not intended for bulk automated rendering. Use a licensed provider or self-hosted tiles for production. Changing `mapStyle` to `"esri"` requests satellite imagery, but you must first check and comply with Esri's terms and attribution requirements.
- This is a tilted flat map (2.5D), not actual terrain displacement. A true 3D terrain renderer requires a DEM source and extra implementation.
- Rendering 180 screenshots may take several minutes; external tiles or CDN can fail. For a first run, use 15 seconds at 12 FPS as configured.
- GitHub Actions has quotas and eligibility rules. Check current free minutes for your account and repository. Private repository minutes may be limited; no guarantee of perpetual free rendering.
- GitHub mobile browser is the trigger. This chat cannot trigger your GitHub workflow without an authenticated integration or a custom endpoint.
- Do not paste GitHub personal access tokens or other secrets into ChatGPT messages.

## Next implementation milestones

1. Licensed satellite imagery + terrain DEM + border GeoJSON and accurate geographic routes.
2. Vietnamese narration (local TTS or provider), forced alignment, captions, sound design.
3. Structured scene JSON, reusable Remotion components, agent orchestrator with an LLM endpoint.
4. Visual QA using contact sheets, frame checks and audio checks, then automatic retry.
5. Secure authenticated workflow trigger to enable one-command operation from a phone.
