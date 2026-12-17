/* =====================================================================
   SHILPI ❤ HARSHIT — INVITE SETTINGS
   Sirf yeh file badlein. GitHub par is file ko kholkar ✏️ (edit) karein,
   badlav karke "Commit changes" dabayein. 1–2 minute mein site update.
   ===================================================================== */
window.INVITE = {
  // 'light' = halke rang (ivory/gold)   |   'dark' = raat wala (maroon/gold)
  theme: 'light',

  // Google Sheet ka Apps Script "Web app URL" yahan paste karein (google-sheet-setup guide dekhein)
  // Example: 'https://script.google.com/macros/s/AKfycb..../exec'
  sheetUrl: 'https://script.google.com/macros/s/AKfycby12DFyf307exS-ePkHia-aILxbn-0XsHaPeqIS8GFpGwhtitmKYydRqRDn_WisR5cgnA/exec',

  // Coordinator ka WhatsApp number (country code ke saath, bina + ke). Example: '919876543210'
  // Khali chhodenge to "WhatsApp par bhi bhejein" button nahi dikhega.
  whatsapp: '',

  // Nazdeeki station / bus stop ke naam (guest inmein se chun lega). Khali = guest khud likhega.
  // Example: ['जयपुर जंक्शन', 'गांधीनगर जयपुर', 'दुर्गापुरा']
  stations: [],

  // Guest kin tareekhon mein aa / ja sakte hain (YYYY-MM-DD)
  arrivalDates: ['2027-01-27', '2027-01-28', '2027-01-29', '2027-01-30'],
  departureDates: ['2027-01-30', '2027-01-31', '2027-02-01'],

  // Venue ka Google Maps link (Maps mein venue kholkar "Share" → "Copy link")
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Terapanth+Bhawan+Dholiya+Nora',

  // Countdown kis samay tak (Baraat / Reception)
  countdownTo: '2027-01-30T19:00:00+05:30',

  // Photo gallery: put photos in assets/gallery/ named 1.jpg, 2.jpg, 3.jpg ... (they load automatically).
  // Or list the file names here, e.g. ['haldi.jpg', 'engagement.jpg']
  gallery: []
};
