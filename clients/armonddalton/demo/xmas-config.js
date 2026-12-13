/* Christmas greeting page (xmas.html): settings for Seger's stage. Separate from config.js, so the Our Team page is
 * never affected. Read by demo/seger-stage.js, the same stage code the Our Team page runs.
 * tokenEndpoint: ?page=xmas makes the live Seger open with the holiday line (functions/api/seger-nv2-token.js).
 * introVideo:    the festive greeting clip. It loops silently; the sound button replays it with sound. */
window.AD_DEMO = {
  seger: {
    captions: false,
    tokenEndpoint: "/api/seger-nv2-token?page=xmas",
    introVideo: "assets/xmas/seger-xmas.mp4?v=2",
    introCaptions: [],
    poster: "assets/xmas/seger-xmas-poster.jpg?v=2",
    sdkUrl: "https://cdn.jsdelivr.net/npm/@touchcastllc/napster-companion-api@1.5.0/lib/index.standalone.js"
  }
};
