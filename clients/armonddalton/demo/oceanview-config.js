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
 * charles.captions:      false = no subtitles over the stage (Michael and Stephanie, 12-09: they lagged the voice).
 *                        Status lines such as "Connecting to Charles" still show. true = subtitles back on.
 * faculty.code:          the access code the Faculty Support button asks for (12345 for the demo, 12-09).
 * faculty.hello:         the one line Lisa says when Faculty Support opens (Michael's final wording, 12-09).
 * faculty.lineOnly:      true = she says only that line: no question buttons, no typing box.
 * faculty.endpoint/voiceCode: speak the line in Lisa's own voice (same endpoint as the home page concierge);
 *                        if it fails, the browser's voice reads it. */
window.AD_DEMO = window.AD_DEMO || {};
window.AD_DEMO.charles = { tokenEndpoint: "/api/charles-nv2-token", introVideo: "assets/ov-charles-intro.mp4", stageVideo: "assets/ov-charles-stage-v3.mp4",
  stageCaptions: [ /* v3 (12-10): STANDARD-framing office take = the live twin's reference, with take A's "auditor"
                      spliced over "auditator" (CHARLES_NV2/SPLICE). Times = measured speech of the web loop. */
    [0.79, 1.72, "Welcome to the team."],
    [2.56, 3.44, "I'm Charles Ward,"],
    [3.83, 7.25, "engagement partner at Lilts Berger and Associates, CPAs."],
    [8.46, 10.78, "You're joining us as a first-year staff auditor"],
    [11.22, 14.32, "on the audit of Oceanview Marine Company's financial statements."],
    [15.19, 17.02, "You're picking up where Bill Cullen left off."],
    [17.63, 19.32, "He's been pulled onto other engagements."],
    [20.31, 22.91, "Tap the Talk to Charles button if you have any questions."] ],
  poster: "assets/ov-charles.jpg", voice: false, captions: false,
  sdkUrl: "https://cdn.jsdelivr.net/npm/@touchcastllc/napster-companion-api@1.5.0/lib/index.standalone.js" };
window.AD_DEMO.faculty = { code: "12345", name: "Lisa", face: "assets/lisa-288.webp", lineOnly: true,
  endpoint: "/api/ad-demo-lisa", voiceCode: "ad-029ee44a5f06",
  typed: "In this concept demo I give the welcome above. The full version would answer from Armond Dalton's instructor materials and help with grading, with you reviewing every suggested grade.",
  hello: "Faculty, I'm here to assist you with any questions you have that have to do with the case itself. Maybe you need some help finding work papers, or do you need help with grading? We know grading the workpapers can be time consuming. I can help." };
