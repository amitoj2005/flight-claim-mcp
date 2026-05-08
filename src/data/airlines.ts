export interface AirlineInfo {
  name: string;
  country: string;
  claimPortal?: string;
  claimEmail?: string;
  responseTime: string;
  notes?: string;
}

export const AIRLINES: Record<string, AirlineInfo> = {
  // European carriers
  FR: { name: "Ryanair", country: "IE", claimPortal: "https://www.ryanair.com/ie/en/useful-info/help-centre", responseTime: "4–8 weeks", notes: "Frequently rejects first-time claims and offers vouchers instead of cash. You are legally entitled to cash. If rejected or ignored after 8 weeks, escalate to the Irish Aviation Authority." },
  U2: { name: "easyJet", country: "GB", claimPortal: "https://www.easyjet.com/en/help/refunds-and-disruption", responseTime: "4–6 weeks", notes: "Submit via their online disruption form. UK CAA is the enforcement body for UK departures." },
  BA: { name: "British Airways", country: "GB", claimPortal: "https://www.britishairways.com/travel/customercomplaints/public/en_gb", responseTime: "4–8 weeks" },
  LH: { name: "Lufthansa", country: "DE", claimPortal: "https://www.lufthansa.com/de/en/feedback-and-complaints", responseTime: "4–8 weeks" },
  AF: { name: "Air France", country: "FR", claimPortal: "https://customer.airfrance.com", responseTime: "6–8 weeks" },
  KL: { name: "KLM", country: "NL", claimPortal: "https://www.klm.com/information/legal/eu-regulation-261-2004", responseTime: "4–6 weeks" },
  W6: { name: "Wizz Air", country: "HU", claimPortal: "https://wizzair.com/en-gb/information-and-services/customer-support", responseTime: "6–10 weeks", notes: "High rejection rate. Pushes WIZZ credit instead of cash — you are entitled to cash by law. Escalate to the Hungarian Transport Authority if rejected." },
  VY: { name: "Vueling", country: "ES", claimPortal: "https://www.vueling.com/en/we-are-vueling/contact-us", responseTime: "4–8 weeks" },
  IB: { name: "Iberia", country: "ES", claimPortal: "https://www.iberia.com/gb/contact-us/complaints/", responseTime: "4–8 weeks" },
  DY: { name: "Norwegian Air Shuttle", country: "NO", claimPortal: "https://www.norwegian.com/en/customer-service/", responseTime: "4–8 weeks" },
  TK: { name: "Turkish Airlines", country: "TR", claimPortal: "https://www.turkishairlines.com/en-us/any-questions/contact-us/", responseTime: "6–10 weeks", notes: "EU261 applies only for departures from EU airports. Turkish Airlines is not an EU carrier." },
  LX: { name: "Swiss International Air Lines", country: "CH", claimPortal: "https://www.swiss.com/us/en/help-and-contact/contact-us", responseTime: "4–8 weeks", notes: "Switzerland is not in the EU but applies EU261 from Swiss airports by bilateral agreement." },
  OS: { name: "Austrian Airlines", country: "AT", claimPortal: "https://www.austrian.com/us/en/contact-complaints", responseTime: "4–6 weeks" },
  SN: { name: "Brussels Airlines", country: "BE", claimPortal: "https://www.brusselsairlines.com/be/en/faq", responseTime: "4–6 weeks" },
  AY: { name: "Finnair", country: "FI", claimPortal: "https://www.finnair.com/int/gb/info/finnair-customer-care", responseTime: "4–6 weeks" },
  SK: { name: "SAS Scandinavian Airlines", country: "SE", claimPortal: "https://www.flysas.com/en/us/faq/", responseTime: "4–8 weeks" },
  EI: { name: "Aer Lingus", country: "IE", claimPortal: "https://www.aerlingus.com/help/contact-us/", responseTime: "4–6 weeks" },
  TP: { name: "TAP Air Portugal", country: "PT", claimPortal: "https://www.flytap.com/en-us/contact-us", responseTime: "6–10 weeks" },
  AZ: { name: "ITA Airways", country: "IT", claimPortal: "https://www.itaairways.com/en/contact-us.html", responseTime: "6–10 weeks" },
  LS: { name: "Jet2", country: "GB", claimPortal: "https://www.jet2.com/contact-us", responseTime: "4–6 weeks" },
  BY: { name: "TUI Airways", country: "GB", claimPortal: "https://www.tui.co.uk/destinations/help-and-contact/complaints/", responseTime: "4–8 weeks" },
  // Middle East (not EU carriers, EU261 only from EU airports)
  EK: { name: "Emirates", country: "AE", claimPortal: "https://www.emirates.com/english/help/feedback/", responseTime: "4–6 weeks", notes: "EU261 applies only for departures from EU/EEA airports. Not applicable from Dubai." },
  QR: { name: "Qatar Airways", country: "QA", claimPortal: "https://www.qatarairways.com/en/help/feedback.html", responseTime: "4–8 weeks", notes: "EU261 applies only for departures from EU/EEA airports. Not applicable from Doha." },
  EY: { name: "Etihad Airways", country: "AE", claimPortal: "https://www.etihad.com/en-us/help/complaints", responseTime: "4–8 weeks", notes: "EU261 applies only for departures from EU/EEA airports. Not applicable from Abu Dhabi." },
  // US carriers
  UA: { name: "United Airlines", country: "US", claimPortal: "https://www.united.com/en/us/customercare", responseTime: "4–6 weeks" },
  DL: { name: "Delta Air Lines", country: "US", claimPortal: "https://www.delta.com/us/en/need-help/overview", responseTime: "4–6 weeks" },
  AA: { name: "American Airlines", country: "US", claimPortal: "https://www.aa.com/contact/forms?topic=DELAYED_CANCELLED_FLIGHTS", responseTime: "4–6 weeks" },
  WN: { name: "Southwest Airlines", country: "US", claimPortal: "https://www.southwest.com/flight/customer-service/", responseTime: "2–4 weeks" },
  B6: { name: "JetBlue Airways", country: "US", claimPortal: "https://www.jetblue.com/contact-us", responseTime: "2–4 weeks" },
  AS: { name: "Alaska Airlines", country: "US", claimPortal: "https://www.alaskaair.com/content/customer-service/", responseTime: "2–4 weeks" },
  F9: { name: "Frontier Airlines", country: "US", claimPortal: "https://www.flyfrontier.com/customer-service/", responseTime: "4–6 weeks" },
  NK: { name: "Spirit Airlines", country: "US", claimPortal: "https://www.spirit.com/contact-us", responseTime: "4–8 weeks" },
  // Canadian carriers
  AC: { name: "Air Canada", country: "CA", claimPortal: "https://www.aircanada.com/ca/en/aco/home/service-and-support/disruptions-and-delays.html", responseTime: "4–6 weeks" },
  WS: { name: "WestJet", country: "CA", claimPortal: "https://www.westjet.com/en-ca/passenger-protect", responseTime: "4–6 weeks" },
  PD: { name: "Porter Airlines", country: "CA", claimPortal: "https://www.flyporter.com/en-ca/contact", responseTime: "4–6 weeks" },
};

export function lookupAirline(code: string): AirlineInfo | undefined {
  return AIRLINES[code.toUpperCase()];
}

// EU/EEA countries for regulation applicability
export const EU_EEA_COUNTRIES = new Set([
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR",
  "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK",
  "SI", "ES", "SE", "IS", "NO", "LI",
]);
