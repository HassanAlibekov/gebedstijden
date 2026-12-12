// Voeg hier zelf steden of rekenmethodes toe.
// Stad: [breedtegraad, lengtegraad]
const STEDEN = {
  "België": {
    "Aalst": [50.938, 4.039], "Antwerpen": [51.219, 4.402], "Brugge": [51.209, 3.225], "Brussel": [50.847, 4.352],
    "Charleroi": [50.411, 4.445], "Genk": [50.965, 5.501], "Gent": [51.054, 3.725], "Hasselt": [50.931, 5.338],
    "Kortrijk": [50.828, 3.265], "Leuven": [50.880, 4.701], "Luik": [50.633, 5.568], "Mechelen": [51.026, 4.478],
    "Bergen": [50.454, 3.952], "Namen": [50.467, 4.867], "Oostende": [51.230, 2.920], "Roeselare": [50.946, 3.123],
    "Sint-Niklaas": [51.165, 4.139], "Turnhout": [51.323, 4.948]
  },
  "Frankrijk": { "Rijsel": [50.633, 3.058], "Parijs": [48.857, 2.352] },
  "Nederland": { "Amsterdam": [52.373, 4.892], "Den Haag": [52.078, 4.288], "Eindhoven": [51.441, 5.470], "Rotterdam": [51.924, 4.478], "Utrecht": [52.091, 5.122] }
};

// "api" zijn de instellingen voor https://aladhan.com/prayer-times-api
const METHODES = {
  rijsel: {
    naam: "Kalender van Rijsel (12°)",
    // 12° met de marges van de kalender die moskee Atakwa in Kortrijk toont (december 2026).
    // tune = minuten voor: imsak,fajr,shuruq,dhuhr,asr,maghrib,zonsondergang,isha,middernacht
    // latitudeAdjustmentMethod 1: de API kort de zomernacht dan niet in bij 12°.
    // Laat "0 min" staan: met "null" geeft de API dan een foute Maghrib.
    api: { method: 99, methodSettings: "12,0 min,12", tune: "0,-5,0,6,0,3,0,5,0", latitudeAdjustmentMethod: 1 }
  },
  mwl: { naam: "Muslim World League (18°/17°)", api: { method: 3 } },
  diyanet: { naam: "Diyanet, Turkije (18°/17°)", api: { method: 13 } },
  marokko: { naam: "Marokko (19°/17°)", api: { method: 21 } },
  isna: { naam: "ISNA (15°)", api: { method: 2 } },
  egypte: { naam: "Egypte (19,5°/17,5°)", api: { method: 5 } }
};

const STANDAARD = { stad: "Kortrijk", methode: "rijsel" };
