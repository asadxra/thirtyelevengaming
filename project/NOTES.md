# Faceless trading podcast — decisions so far

- Narrator: a young woman (scripts written from her perspective, she/her).
- Format: long-form podcast-style videos, cut into 3–5 Shorts each. Fully anonymous.
- Voice: own ElevenLabs clone "Erika 2", model eleven_v4. Current direction: [warm, natural storytelling] (keep it SHORT: long instructions get read aloud by eleven_v4). Always check takes for repeated lines.

- Visual style: Podcast studio, colour variant **Midnight Blue** (navy bg, ice-blue waveform, light-blue highlight words).
- Episode 1: "The Beginning" — the day I was introduced to investing. Script: user gives notes, Claude writes full story.
- Approved test: hook-test-blue.mp4
- Background: Idea 2 "Midnight blue desk" room, without mug and plants (project/backgrounds/cat-rooms-clean.html). Latest preview: hook-test-room2-calm.mp4

Rendering: `node project/hook-scene/rec.js scene-blue.html` (from the hook-scene folder, frames to f/), then ffmpeg with voice delayed 1.6s.

## Update: current look (hook-test-final-look.mp4)
- Background: neon purple trading desk (project/hook-scene/neonroom.js), black cat on chair seen from behind, two dark empty monitors (no candlesticks).
- Waveform: style 1 "Clean bars", fitted inside the centre window pane (project/hook-scene/waves.js).
- Voice: calm biography take (project/voice/hook-calm-biography.mp3).
- Render: STYLE=1 OUT=<folder> node project/hook-scene/waves-render.js (run from the hook-scene folder).

## Studio dashboard
- Artifact: https://claude.ai/artifact/YNaw91hUDqtPXqsUDYEbiV (source: project/studio/index.html)
- Data lives in the artifact db: project/main (story, script, quality, wallpaper), scenes, renderRequests, wallpaperRequests.
- "Render my video": read latest renderRequests doc, render with project/hook-scene (neon desk, clean bars), 60 FPS, 1080p or 4K.
- "Sync my voices": for each scene doc with needsSync true or (takes[] and no audio); get a fresh URL with creative_get_flow_run_status(flowId, sessionIds or the session id in the take URL path), download takes[0] (ElevenLabs content_url), convert to audio-only .mp4 with ffmpeg (mp3 uploads are refused), upload to the artifact asset store (Artifact publish asset:true), then ArtifactData update scenes/<id> {audio: <asset url>}. The page's per-scene player plays it.
- Music: playlist in artifact db collection `music` ({name, order, url (asset or null), dur}); settings musicVol (default 20), musicFade (default 6 s), musicOn in project/main. For render: play the playlist in order under all scenes, loop if short, fade out over the last musicFade seconds of the last scene. Songs with url null live only in the user's browser: ask her to send them.
- Automation: scheduled task "Sync Cat Desk Studio voices" (trig_01YLHzviAZjzWTmP598Bw8o1) runs hourly at :44 in this session and syncs waiting voices to their own scene.
- Scriptwriter: story input may be Dutch, English or mixed; the script is always written in English.
