/* Santa holiday greeting (/santa/): settings for his stage, read by santa-stage.js.
 * introVideo: the recorded greeting. It loops silently; the sound button replays it with sound. Empty = the still shows.
 * tokenEndpoint: the live conversation (functions/api/santa-nv2-token.js). His opening line lives there, as text. */
window.SANTA_CFG = {
  captions: false,
  tokenEndpoint: "/api/santa-nv2-token",
  introVideo: "assets/santa-intro.mp4?v=1",
  introCaptions: [
    [0.40, 1.80, "Ho, ho, ho!"],
    [1.95, 3.90, "Merry Christmas!"],
    [4.05, 7.20, "Santa here, straight from the North Pole."],
    [7.45, 11.60, "My friends at AvatarAgency asked me for a little favor,"],
    [11.70, 13.50, "and I was happy to help."],
    [13.70, 17.00, "Click Talk to Santa, and let's chat."]
  ],
  poster: "assets/santa-poster.jpg?v=2",
  sdkUrl: "https://cdn.jsdelivr.net/npm/@touchcastllc/napster-companion-api@1.5.0/lib/index.standalone.js"
};
