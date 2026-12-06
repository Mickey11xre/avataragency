/* Oceanview Marine Company audit simulation page (marina.html): the only settings you may want to change.
 * charles.tokenEndpoint: URL that returns { token } for a live Charles Ward avatar (same shape as Seger's).
 *                        Empty = still portrait with scripted answers from demo/oceanview.js, no network needed.
 *                        The live player mounts into #ov-mount; wiring it is a follow-up step.
 * charles.voice:         true = read answers aloud with the browser's built-in voice while sound is on.
 * faculty.code:          the access code the Faculty Support button asks for. */
window.AD_DEMO = window.AD_DEMO || {};
window.AD_DEMO.charles = { tokenEndpoint: "", poster: "assets/ov-charles.jpg", voice: true };
window.AD_DEMO.faculty = { code: "faculty2026", name: "Ellen", face: "assets/ov-faculty.jpg" };
