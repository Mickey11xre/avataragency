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

  /* Our Team page: Seger, the Office Therapist (large Napster MV2 avatar).
   * tokenEndpoint: the URL that returns { token } for Seger's Napster agent, in the same shape as the other
   *                stages (for example "/api/seger-token"). Empty = scripted mode: Seger's photo with captions.
   * introVideo:    optional muted idle/intro clip (mp4) shown on the stage before and during connect.
   * poster:        the still shown on the stage. */
  seger: {
    tokenEndpoint: "",
    introVideo: "",
    poster: "assets/seger-stage.jpg",
    sdkUrl: "https://cdn.jsdelivr.net/npm/@touchcastllc/napster-companion-api@1.5.0/lib/index.standalone.js"
  }
};
