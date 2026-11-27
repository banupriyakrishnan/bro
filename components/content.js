// All the words and settings for the card live here — edit freely.

export const FRIEND_NAME = "Santhosh";
export const WHATSAPP_NUMBER = "918056862946"; // country code + number
export const WHATSAPP_DISPLAY = "+91 80568 62946";
export const WHATSAPP_MESSAGE =
  "Hey nanba! 💛 I just read your card... it really touched my heart 🤗";

// Animated emoji GIFs (Google Noto Animated Emoji). Each falls back to the plain emoji.
const noto = (code) => `https://fonts.gstatic.com/s/e/notoemoji/latest/${code}/512.gif`;
export const GIFS = {
  hug: { src: noto("1fac2"), alt: "🫂" },
  hugFace: { src: noto("1f917"), alt: "🤗" },
  handshake: { src: noto("1f91d"), alt: "🤝" },
  heart: { src: noto("1f496"), alt: "💖" },
  heartHands: { src: noto("1faf6"), alt: "🫶" },
  pray: { src: noto("1f64f"), alt: "🙏" },
  peacock: { src: noto("1f99a"), alt: "🦚" },
  sparkles: { src: noto("2728"), alt: "✨" },
  star: { src: noto("1f31f"), alt: "🌟" },
  rocket: { src: noto("1f680"), alt: "🚀" },
  rainbow: { src: noto("1f308"), alt: "🌈" },
  party: { src: noto("1f973"), alt: "🥳" },
  popper: { src: noto("1f389"), alt: "🎉" },
  fire: { src: noto("1f525"), alt: "🔥" },
  muscle: { src: noto("1f4aa"), alt: "💪" },
};

export const HARD_TIME_QUOTES = [
  {
    text: "When my whole world went quiet, you were the one voice that kept saying, “I'm here, da.”",
    by: "Me, to you",
  },
  {
    text: "Walking with a friend in the dark is better than walking alone in the light.",
    by: "Helen Keller",
  },
  {
    text: "You didn't fix all my problems. You just never let me face them alone — and that changed everything.",
    by: "Me, forever grateful",
  },
  {
    text: "A real friend walks in when the rest of the world walks out.",
    by: "Walter Winchell",
  },
];

export const FUTURE_WISHES = [
  { icon: "rocket", text: "May every door you knock on open wide." },
  { icon: "star", text: "May your hard work shine brighter than any star." },
  { icon: "rainbow", text: "May your days be full of colour, peace & laughter." },
  { icon: "muscle", text: "May you never have to fight a battle alone — like you made sure I didn't." },
];
