/* =========================================================
   WEDDING DETAILS
   Every name, date, time, photo and address on the page comes
   from this object. Edit here — no need to touch the HTML.
   ========================================================= */
const WEDDING = {
  family: "Padala",

  groom: { name: "Krishna Reddy", short: "Krishna", parents: "", photo: "images/groom.jpg" },
  bride: { name: "Satya",         short: "Satya",   parents: "", photo: "images/bride.jpg" },
  // parents example: "Son of Sri ______ & Smt. ______"

  displayDate: "2026-12-30",                   // date shown in the top section
  muhurtham:   "2026-12-31T03:52:00+05:30",    // countdown target (IST)
  muhurthamNote: "Muhurtham in the early hours of <b>Thursday, 31st December 2026 at 3:52 AM</b>",
  tagline: "KRISHNA REDDY WEDS SATYA",

  heroPhoto: "images/couple.jpg",    // arch-framed photo beside the names
  bandPhoto: "images/garland.jpg",   // full-width "Save the Date" photo
  // Un-edited photos are in images/original/ if you prefer them.

  events: [
    {
      name: "Reception", te: "విందు", icon: "glass",
      start: "2026-12-30T19:00:00+05:30", hours: 3,          // used for "Add to Calendar"
      date: "Wednesday, 30th December 2026",
      time: "7:00 PM onwards",
      sub: "",
      place: "Sri Sai Baba Kalyana Mandapamu, Balabhadrapuram"
    },
    {
      name: "Muhurtham", te: "శుభ ముహూర్తం", icon: "ring",
      start: "2026-12-31T03:52:00+05:30", hours: 2,
      date: "Thursday, 31st December 2026",
      time: "3:52 AM",
      sub: "Early hours, following Wednesday night",
      place: "Sri Sai Baba Kalyana Mandapamu, Balabhadrapuram"
    }
  ],

  venue: {
    name: "Sri Sai Baba Kalyana Mandapamu",
    address: "Balabhadrapuram, Biccavolu Mandal, East Godavari District, Andhra Pradesh",
    mapQuery: "Sri Sai Baba Kalyana Mandapam, Balabhadrapuram, Andhra Pradesh"
    // Tip: replace mapQuery with the exact place name shown on Google Maps.
  },

  // "Our Moments" gallery. layout: "tall" (2 rows), "wide" (2 columns) or "square".
  // Add, remove or reorder freely; captions appear on hover and in the full-screen view.
  gallery: [
    { src: "images/moment-1.jpg", layout: "tall",   caption: "" },
    { src: "images/moment-2.jpg", layout: "tall",   caption: "" },
    { src: "images/moment-3.jpg", layout: "tall",   caption: "" },
    { src: "images/moment-4.jpg", layout: "wide",   caption: "" },
    { src: "images/moment-5.jpg", layout: "square", caption: "" }
  ],

  // Add a WhatsApp number (country code + number, e.g. "919876543210")
  // to show the RSVP form. Leave "" to hide the RSVP section.
  rsvp: { whatsapp: "" },

  music: ""   // optional background song, e.g. "music/song.mp3"
};
