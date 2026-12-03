import tally from "./assets/tally.png";
import zoho from "./assets/zoho.png";
import sap from "./assets/sap.svg";
import quickbooks from "./assets/quickbook.svg";
import freshworks from "./assets/freshworks.svg";
import razorpay from "./assets/razorpay.svg";
import indiamart from "./assets/indiamart.png";
import whatsapp from "./assets/whatsapp.svg";

// Bounds describe the visible artwork, excluding padding in the source files.
// Render every mark at the same visible height without stretching its proportions.
export const integrationLogos = [
  { name: "Tally", logo: tally, source: [2484, 1142], bounds: [205, 158, 2071, 827] },
  { name: "Zoho", logo: zoho, source: [2500, 1194], bounds: [167, 140, 2172, 935] },
  { name: "SAP", logo: sap, source: [743.36707, 368.43945], bounds: [0, 0, 743.36707, 368.43945] },
  { name: "QuickBooks", logo: quickbooks, source: [269.65, 69], bounds: [0, 0, 269.65, 69] },
  { name: "Freshworks", logo: freshworks, source: [652, 652], bounds: [20, 260, 612, 124] },
  { name: "Razorpay", logo: razorpay, source: [1896, 401], bounds: [0, 0, 1896, 401] },
  { name: "IndiaMART", logo: indiamart, source: [2000, 1284], bounds: [0, 0, 2000, 1284] },
  { name: "WhatsApp", logo: whatsapp, source: [175.216, 175.552], bounds: [0, 0, 175.216, 175.552] },
];
