import chitthi from "@/assets/memories/chitthi.asset.json";
import fiveMoreMinutes from "@/assets/memories/five-more-minutes.asset.json";
import laughPoster from "@/assets/memories/laugh-poster.asset.json";
import laugh from "@/assets/memories/laugh.asset.json";
import penMoustache from "@/assets/memories/pen-moustache.asset.json";
import plushie318 from "@/assets/memories/plushie-318.asset.json";
import sareeTerrace from "@/assets/memories/saree-terrace.asset.json";
import sleepySmile from "@/assets/memories/sleepy-smile.asset.json";
import aarti from "@/assets/story/aarti.asset.json";
import assiGhat from "@/assets/story/assi-ghat.asset.json";
import banaras from "@/assets/story/banaras.asset.json";
import boatSunrise from "@/assets/story/boat-sunrise.asset.json";
import carnival from "@/assets/story/carnival.asset.json";
import countryside from "@/assets/story/countryside.asset.json";
import evilEyeBracelet from "@/assets/story/evil-eye-bracelet.asset.json";
import ghats from "@/assets/story/ghats.asset.json";
import guidePortrait from "@/assets/story/himanshu.asset.json";
import travellerPortrait from "@/assets/story/payal.asset.json";
import station from "@/assets/story/station.asset.json";
import sunset from "@/assets/story/sunset.asset.json";
import train from "@/assets/story/train.asset.json";

// Everything the page says lives here, so names and wording change in one place.
const guide = "Himanshu";
const traveller = "Payal";
const year = "2027";

export const people = {
  guide: { name: guide, portrait: guidePortrait.url },
  traveller: { name: traveller, portrait: travellerPortrait.url },
};

export const ticket = {
  train: "Banaras Express",
  from: "Prayagraj",
  fromCode: "PRYJ",
  to: "Varanasi",
  toCode: "BSB",
  passenger: traveller,
  journey: "Beautiful Little Moments",
  year,
  coach: "S-27",
  seat: "01",
};

export const story = {
  station: {
    image: station.url,
    alt: `Illustrated Prayagraj Junction platform in morning light, ${guide} waving beside a blue train`,
    eyebrow: `Prayagraj Junction · 1st January, ${year}`,
    title: "A Little Journey to Banaras",
    greeting: `Hey ${traveller}! I have a little journey planned for you.`,
    question: "Shall we begin?",
    button: "Start Journey",
    tip: "Tip: turn your sound on — the journey has a little music.",
  },
  train: {
    image: train.url,
    alt: `${guide} and ${traveller} sitting by the train window as he points at the countryside`,
    landscape: countryside.url,
    landscapeAlt:
      "Countryside with mustard fields, a village, an iron bridge over the river and children by the bank",
    eyebrow: "Somewhere between Prayagraj and Banaras",
    text: "Some journeys are special because of the little moments along the way.",
    guideLine: `“${traveller}, dekho — woh bridge, aur neeche nadi!”`,
    windowLabel: "The view from window seat 01",
  },
  carnival: {
    image: carnival.url,
    alt: `A glowing village mela with a Ferris wheel as ${guide} gifts ${traveller} a teddy bear`,
    eyebrow: "A little detour",
    title: "The colourful mela",
    moments: [
      "A giant swing, flying a little closer to the sky",
      "Wandering through every toy shop, twice",
      "One very serious teddy-bear selection committee",
      "And a soft little teddy, just for you",
    ],
  },
  gift: {
    image: evilEyeBracelet.url,
    alt: "A blue evil-eye bracelet on a thin gold chain, resting on the cushion of an open jewellery box",
    prompt: "There is one more little thing…",
    button: "Open the box",
    message:
      "Remember this little blue eye? The previous one got lost, but I thought you deserved another little reminder of protection, positivity and good wishes. 🧿",
    caption: "Nazar na lage.",
  },
  scrapbook: {
    eyebrow: "Memory scrapbook",
    title: "Little moments, beautiful memories.",
    subtitle: "Some smiles are worth keeping forever.",
    video: {
      src: laugh.url,
      poster: laughPoster.url,
      label: `A short video of ${traveller} laughing at the camera`,
      eyebrow: "My favourite five seconds",
      title: "This laugh, on loop.",
      lines: [
        "Paanch second ka video, aur main ise sau baar dekh chuka hoon.",
        "Baal sambhalte hue, camera ko dekh kar woh hansi — bas, din ban jaata hai.",
        "Whenever a day feels heavy, this is where I come back to.",
      ],
      caption: "play it again, please",
    },
    // The scrapbook shows four to six frames. To swap a photo, upload the new one and
    // change its line here; the caption is the handwritten line under the frame.
    // Kept aside, not shown: book-archway, plushie-hug and afternoon-nap in src/assets/memories.
    photos: [
      {
        src: penMoustache.url,
        alt: `${traveller} on a video call balancing a pen on her lip like a moustache`,
        caption: "very serious study session",
      },
      {
        src: sleepySmile.url,
        alt: `${traveller} on a video call, smiling sleepily with her cheek on her hand`,
        caption: "‘main so nahi rahi’ wali smile",
      },
      {
        src: fiveMoreMinutes.url,
        alt: `${traveller} half awake on a video call, holding her soft toy`,
        caption: "paanch minute aur, pakka",
      },
      {
        src: plushie318.url,
        alt: `${traveller} asleep on a video call, hugging a pink soft toy`,
        caption: "sote hue chhoti bacchi",
      },
      {
        src: sareeTerrace.url,
        alt: `${traveller} in a pink saree on a terrace, hair blowing in the wind`,
        caption: "hawa, saree aur woh smile",
      },
      {
        src: chitthi.url,
        alt: `A prayer letter handwritten 108 times in red ink, signed from ${traveller}`,
        caption: "108 baar likha, har line mein dua",
      },
    ],
    more: {
      eyebrow: "Favourite memories",
      text: "There are many more where these came from — every silly photo and every little video, all kept safe in one place.",
      button: "Click Here",
      note: "Opens Google Drive",
      url: "https://drive.google.com/drive/folders/1qQctzsmetFcGWvj-vWzNzTpoEbpYlDvr?usp=sharing",
    },
  },
  banaras: {
    image: banaras.url,
    alt: `${guide} guiding ${traveller} through a Banaras lane with temples, marigold garlands and flower stalls`,
    eyebrow: "Varanasi Junction — we’ve arrived",
    lines: ["Welcome to Banaras! A city", "where every street has a story."],
  },
  assi: {
    image: assiGhat.url,
    alt: `${guide} and ${traveller} in winter shawls on the steps of Assi Ghat, holding kulhads of chai as priests perform the morning Aarti by the Ganga`,
    eyebrow: "Subah-e-Banaras · Assi Ghat",
    lines: ["A winter morning that begins", "with Aarti, soft sunlight and chai."],
    guideLine: `“Thand lag rahi hai na, ${traveller}? Yeh lo — garam chai, kulhad wali.”`,
  },
  boat: {
    image: boatSunrise.url,
    alt: `${guide} pointing out a flock of black-headed gulls to ${traveller} from a wooden boat on the foggy Ganga at sunrise, with the ghats of Banaras behind them`,
    eyebrow: "Sunrise on the Ganga",
    lines: ["Light fog, golden water", "and a sky full of wings."],
    guideLine: `“${traveller}, woh dekho — black-headed gulls! Yeh har sardi mein bahut door se udkar Banaras aate hain, aur garmi aate hi laut jaate hain.”`,
  },
  ghats: {
    image: ghats.url,
    alt: `${guide} and ${traveller} sitting in a wooden boat on the Ganga in front of the ghats of Varanasi`,
    eyebrow: "Dashashwamedh to Assi",
    lines: ["Some places make you smile,", "some make you feel peaceful.", "And some become memories."],
  },
  aarti: {
    image: aarti.url,
    alt: `Evening Ganga Aarti with priests holding brass lamps as ${guide} and ${traveller} watch from the steps`,
    eyebrow: "Ganga Aarti",
    lines: [
      "May this new year bring you happiness that stays, peace your heart deserves and countless reasons to smile.",
    ],
  },
  sunset: {
    image: sunset.url,
    alt: `${guide} and ${traveller} sitting next to each other on the ghat steps, talking as the sun sets over the Ganga`,
    eyebrow: "Sunset at the ghat",
    lines: ["Finally, a little pause", "from all the exploring…"],
    aside: "Bas yun hi, Ganga ke kinaare, ek khoobsurat si shaam.",
    dialogue: [
      { speaker: "guide" as const, text: `Waise ${traveller}, Banaras kaisa laga? 😊` },
      { speaker: "traveller" as const, text: "Bahut sundar!" },
      {
        speaker: "guide" as const,
        text: "Toh phir, iss saal bhi dher saari khushiyan milti rahein tumhe. ❤️",
      },
    ],
    closing:
      "Sometimes, the most beautiful moments are simply about sitting somewhere peaceful, having endless conversations and enjoying the little things.",
  },
  wish: {
    heading: `Happy New Year ${year}, ${traveller}! ❤️`,
    opening:
      "Ek naya saal, kuch naye sapne, dher saari khushiyan aur bahut saari beautiful memories…",
    paragraphs: [
      "I hope this year brings you everything that makes your heart happy.",
      "Keep smiling, keep growing and never lose that beautiful little spark of yours.",
      "May your days be filled with happiness, your heart with peace and your life with countless beautiful surprises.",
      "Wishing you a year as beautiful as the little moments that make life special.",
    ],
    signoff: `Happy New Year, ${traveller}! ✨`,
    from: `— ${guide}`,
    diyaPrompt: "Close your eyes, make a wish, and tap the diya.",
    diyaAfter: "Your wish is floating down the Ganga. It will find its way. ✨",
    image: sunset.url,
    replay: "Replay the journey",
    footer: `Made with love, for ${traveller} · ${year}`,
  },
};
