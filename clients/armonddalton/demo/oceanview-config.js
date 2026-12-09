/* Oceanview Marine Company audit simulation page (marina.html): the only settings you may want to change.
 * charles.tokenEndpoint: URL that returns { token } for a live Charles Ward avatar (same shape as Seger's).
 *                        Empty = still portrait with scripted answers from demo/oceanview.js, no network needed.
 *                        Set to "/api/charles-nv2-token" once Charles's agent exists: Talk then starts the live
 *                        avatar in #ov-mount (chips and typed questions go to him); a 404/503 falls back to the script.
 * charles.sdkUrl:        the live player, pinned at 1.5.0 (2.x changed init; do not use @latest).
 * charles.introVideo:    mp4 URL of Charles's welcome film for the hero card (muted loop, sound button).
 *                        Empty = the hero card shows the poster (assets/ov-charles-intro-poster.jpg). Now: the Seedance 2.5 film
 *                        (approved GATE 3, 12-08): dock, showroom, aerial, office; Seedance's own lip-synced dialogue + music.
 * charles.stageVideo:    mp4 URL of Charles's office take (straight on, talking) for the avatar stage (Harrison setup,
 *                        Michael 12-08): loops muted; the MUTED icon replays it from 0:00 with sound and captions.
 *                        Empty = the still portrait and no icon. Scene cuts belong only in introVideo (the hero).
 * charles.stageCaptions: optional [[start, end, "text"], ...] seconds for that take (from its STT). Empty = the welcome
 *                        script's sentences spread over the take's length.
 * charles.voice:         true = read the scripted answers aloud with the browser's built-in voice. Off since 12-08
 *                        (it is not Charles's voice; Harrison's stage has none).
 * faculty.code:          the access code the Faculty Support button asks for. */
window.AD_DEMO = window.AD_DEMO || {};
window.AD_DEMO.charles = { tokenEndpoint: "", introVideo: "assets/ov-charles-intro.mp4", stageVideo: "assets/ov-charles-stage.mp4",
  stageCaptions: [ /* from the office take's measured speech (12-08) */
    [0.79, 1.72, "Welcome to the team."],
    [2.56, 3.44, "I'm Charles Ward,"],
    [3.83, 7.25, "engagement partner at Lilts Berger and Associates, CPAs."],
    [8.46, 10.95, "You're joining us as a first-year staff auditor"],
    [10.95, 14.32, "on the audit of Oceanview Marine Company's financial statements."],
    [15.19, 17.02, "You're picking up where Bill Cullen left off."],
    [17.63, 19.32, "He's been pulled onto other engagements."],
    [20.31, 22.91, "Tap the Talk to Charles button if you have any questions."] ],
  poster: "assets/ov-charles.jpg", voice: false,
  sdkUrl: "https://cdn.jsdelivr.net/npm/@touchcastllc/napster-companion-api@1.5.0/lib/index.standalone.js" };
window.AD_DEMO.faculty = { code: "faculty2026", name: "Ellen", face: "assets/ov-faculty.jpg" };
