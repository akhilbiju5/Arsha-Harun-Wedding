import { couplePhoto, invitationCard } from "./assets.js";

// ─────────────────────────────────────────────────────────────
//  EDIT YOUR WEDDING DETAILS HERE — this is the only file you
//  need to change (plus the photos/QR in src/assets).
// ─────────────────────────────────────────────────────────────

// The year is a WORKING ASSUMPTION (2026). Change it here once confirmed,
// then set yearConfirmed to true to hide the draft note in the footer.
const year = 2026;
const yearConfirmed = false;

const weddingDetails = {
  brideName: "Arsha ",
  groomName: "Harun ",
  couplePhoto, // from src/assets/couple-photo.*

  year,
  yearConfirmed,

  events: {
    sangeeth: {
      title: "Sangeeth Night",
      date: `${year}-12-26`, // YYYY-MM-DD
      time: "18:30", // 24-hour HH:MM
    },
    wedding: {
      title: "Wedding Ceremony",
      date: `${year}-12-28`,
      muhurthamStart: "11:15",
      muhurthamEnd: "12:15",
    },
      reception: {
      title: "Reception",
      date: `${year}-12-27`,
      start: "16:00", // 4:00 PM
      end: "21:00",   // 9:00 PM
    },
  },

  // Countdown target = start of the muhurtham window, in the zone below.
  timeZone: "Asia/Kolkata",
  utcOffset: "+05:30", // Asia/Kolkata has no daylight saving

  venueName: "Bride’s Residence",
  venueAddressLines: ["Koothali, Perambra", "Kozhikode, Kerala"],
  venueMapQuery: "Koothali, Perambra, Kozhikode, Kerala", // used for the map and buttons
  venueMapsUrl: "https://www.google.com/maps/place/11%C2%B034'45.3%22N+75%C2%B046'24.9%22E/@11.5870236,75.759724,14.1z/data=!4m4!3m3!8m2!3d11.5792456!4d75.7735901?hl=en-GB&entry=ttu&g_ep=EgoyMDI2MTIwMS4wIKXMDSoASAFQAw%3D%3D", // optional: paste the exact Google Maps share link here

    invitationCard, // from src/assets/invitation-card.*

  families: {
    bride: {
      title: "Bride’s Family",
      names: "Mr. Vinod & Mrs. Bindu Vinod",
      addressLines: ["Arsha (H)", "Koothali, Perambra"],
      phone: "7907757188",
    },
    groom: {
      title: "Groom’s Family",
      names: "Mr. Haridas & Mrs. Nisha Haridas",
      addressLines: ["Sreehari Bhavan", "Vazhakkal, Thillenkery"],
      // phone: "94473 71836",
    },
    complimentsFrom: "Ananya",
  },
};


export default weddingDetails;
