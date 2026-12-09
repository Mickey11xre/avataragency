/* Oceanview Marine Company audit simulation page (marina.html): the only settings you may want to change.
 * charles.tokenEndpoint: URL that returns { token } for a live Charles Ward avatar (same shape as Seger's).
 *                        Empty = still portrait with scripted answers from demo/oceanview.js, no network needed.
 *                        Set to "/api/charles-nv2-token" once Charles's agent exists: Talk then starts the live
 *                        avatar in #ov-mount (chips and typed questions go to him); a 404/503 falls back to the script.
 * charles.sdkUrl:        the live player, pinned at 1.5.0 (2.x changed init; do not use @latest).
 * charles.introVideo:    mp4 URL of Charles's welcome film for the hero card (muted loop, sound button).
 *                        Empty = the hero card shows the poster (assets/ov-charles-film-poster.jpg). Now: the stills placeholder film.
 * charles.stageVideo:    mp4 URL of Charles's office take (straight on, talking) for the avatar stage (Harrison setup,
 *                        Michael 12-08): loops muted; the MUTED icon replays it from 0:00 with sound and captions.
 *                        Empty = the still portrait and no icon. Scene cuts belong only in introVideo (the hero).
 * charles.stageCaptions: optional [[start, end, "text"], ...] seconds for that take (from its STT). Empty = the welcome
 *                        script's sentences spread over the take's length.
 * charles.voice:         true = read the scripted answers aloud with the browser's built-in voice. Off since 12-08
 *                        (it is not Charles's voice; Harrison's stage has none).
 * faculty.code:          the access code the Faculty Support button asks for. */
window.AD_DEMO = window.AD_DEMO || {};
window.AD_DEMO.charles = { tokenEndpoint: "", introVideo: "assets/ov-charles-film-stills.mp4", stageVideo: "", stageCaptions: [], poster: "assets/ov-charles.jpg", voice: false,
  sdkUrl: "https://cdn.jsdelivr.net/npm/@touchcastllc/napster-companion-api@1.5.0/lib/index.standalone.js" };
window.AD_DEMO.faculty = { code: "faculty2026", name: "Ellen", face: "assets/ov-faculty.jpg" };
