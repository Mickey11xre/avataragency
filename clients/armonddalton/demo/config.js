/* Armond Dalton concept demo: the only file you edit to plug in the live agents.
 * Leave a value empty ("") and that part of the demo runs in its built-in scripted mode, with no network needed.
 */
window.AD_DEMO = {

  /* Home page concierge (small talk-or-type Lisa).
   * endpoint: the Grok-backed demo endpoint once it is deployed, for example "/api/ad-demo-lisa".
   *           Empty = Lisa answers from the public-website knowledge base built into demo/concierge.js
   *           and speaks with the browser's voice.
   * code:     the demo access code the endpoint expects (sent as the X-Demo-Code header). */
  lisa: {
    endpoint: "/api/ad-demo-lisa",
    code: "ad-029ee44a5f06",
    name: "Lisa",
    face: "assets/lisa-288.webp"
  },

  /* Our Team page: Seger, the Office Therapist (large live avatar).
   * tokenEndpoint: the URL that returns { token } for Seger's live agent, in the same shape as the other
   *                stages ("/api/seger-nv2-token"). Empty = scripted mode: Seger's photo with captions.
   * introVideo:    optional intro clip (mp4): loops muted on the stage until the live video has a real frame;
   *                the sound icon replays it with sound.
   * introCaptions: the clip's captions, [[startSeconds, endSeconds, "text"], ...].
   * poster:        the still shown on the stage. */
  seger: {
    captions: false,   /* 12-09: no subtitles over Seger (they lagged his voice); status lines still show */
    tokenEndpoint: "/api/seger-nv2-token",
    introVideo: "assets/seger-intro.mp4",
    introCaptions: [
      [0.50, 1.35, "Hello."],
      [1.35, 4.60, "I'm Seger Leverett, Office Therapist here at Armond Dalton."],
      [4.60, 5.70, "Yes, I'm a dog."],
      [5.70, 8.20, "No, that has never once come up in a session."],
      [8.20, 9.35, "Have a seat."],
      [9.35, 11.00, "Tell me where it hurts."],
      [11.00, 13.15, "Is it the accounts receivable?"],
      [13.15, 15.60, "When you're ready, press Talk to Seger."],
      [15.60, 17.40, "I'll be right here."]
    ],
    poster: "assets/seger-stage.jpg",
    sdkUrl: "https://cdn.jsdelivr.net/npm/@touchcastllc/napster-companion-api@1.5.0/lib/index.standalone.js"
  }
};
