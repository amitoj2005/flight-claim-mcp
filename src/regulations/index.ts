import { ClaimInput, CompensationResult, Regulation } from "../types.js";
import { AIRLINES, EU_EEA_COUNTRIES, lookupAirline } from "../data/airlines.js";
import { AIRPORTS, distanceBetween } from "../data/airports.js";
import { getEnforcementBody } from "../data/enforcement.js";

// Reasons that DO qualify as extraordinary circumstances (no cash compensation)
const EXTRAORDINARY_KEYWORDS = [
  "weather", "storm", "hurricane", "tornado", "fog", "snow", "ice", "wind",
  "atc", "air traffic control", "strike", "security", "political", "bird strike",
  "medical emergency on board", "terrorism", "government", "war",
];

// Reasons that do NOT qualify (airline's fault)
const NOT_EXTRAORDINARY_KEYWORDS = [
  "technical", "mechanical", "maintenance", "crew", "staff", "aircraft",
  "late aircraft", "operational", "it", "system",
];

function classifyExtraordinary(reason?: string): { isExtraordinary: boolean; note: string } {
  if (!reason) {
    return { isExtraordinary: false, note: "No reason provided — the burden of proof for extraordinary circumstances lies with the airline." };
  }
  const lower = reason.toLowerCase();
  if (NOT_EXTRAORDINARY_KEYWORDS.some(k => lower.includes(k))) {
    return { isExtraordinary: false, note: `"${reason}" does not qualify as extraordinary circumstances — technical/mechanical issues and crew problems are the airline's responsibility under the regulation.` };
  }
  if (EXTRAORDINARY_KEYWORDS.some(k => lower.includes(k))) {
    return { isExtraordinary: true, note: `"${reason}" may qualify as extraordinary circumstances. The airline must still prove they took all reasonable measures. Duty of care (meals/hotel) still applies regardless.` };
  }
  return { isExtraordinary: false, note: `The reason given ("${reason}") is not clearly extraordinary. The airline must prove it was unavoidable — if they cannot, compensation is owed.` };
}

function determineRegulation(input: ClaimInput): { regulation: Regulation; reason: string; enforcementCountry: string } {
  const originAirport = AIRPORTS[input.origin.toUpperCase()];
  const airlineInfo = lookupAirline(input.airline) ?? AIRLINES[input.airline.toUpperCase()];
  const airlineCountry = airlineInfo?.country ?? "";
  const originCountry = originAirport?.country ?? "";

  // EU/EEA departure → EU261 (any airline)
  if (EU_EEA_COUNTRIES.has(originCountry)) {
    return { regulation: "EU261", reason: `${input.origin} is in an EU/EEA country — EU261 applies to all airlines departing from EU/EEA airports.`, enforcementCountry: originCountry };
  }
  // UK departure → UK261 (any airline)
  if (originCountry === "GB") {
    return { regulation: "UK261", reason: `${input.origin} is a UK airport — UK261 applies to all airlines departing from UK airports.`, enforcementCountry: "GB" };
  }
  // EU/EEA carrier from non-EU airport → EU261
  if (EU_EEA_COUNTRIES.has(airlineCountry)) {
    return { regulation: "EU261", reason: `${airlineInfo?.name ?? input.airline} is an EU/EEA carrier — EU261 applies to their flights even when departing from outside the EU.`, enforcementCountry: airlineCountry };
  }
  // UK carrier from non-EU, non-UK airport → UK261
  if (airlineCountry === "GB") {
    return { regulation: "UK261", reason: `${airlineInfo?.name ?? input.airline} is a UK carrier — UK261 applies to their flights even when departing from outside the UK.`, enforcementCountry: "GB" };
  }
  // Canadian departure → APPR
  if (originCountry === "CA") {
    return { regulation: "APPR", reason: `${input.origin} is a Canadian airport — APPR (Air Passenger Protection Regulations) applies.`, enforcementCountry: "CA" };
  }
  // US context
  if (originCountry === "US" || airlineCountry === "US") {
    return { regulation: "US_DOT", reason: `US DOT rules apply — note that the US has limited delay compensation but strong denied boarding (bumping) protections and 2024 refund rules for cancellations.`, enforcementCountry: "US" };
  }
  return { regulation: "NONE", reason: "No applicable regulation identified based on the information provided. Please verify the origin country and airline.", enforcementCountry: "" };
}

function assessEU261(input: ClaimInput, distanceKm: number | null): Partial<CompensationResult> {
  const delay = input.delayMinutes ?? 0;
  const { isExtraordinary, note } = classifyExtraordinary(input.reasonGiven);

  if (isExtraordinary) {
    return {
      applicable: true,
      cashPerPerson: 0,
      cashTotal: 0,
      extraordinaryCircumstances: true,
      extraordinaryReason: note,
      dutyOfCare: delay >= 120,
      dutyOfCareDetails: delay >= 120 ? "Even with extraordinary circumstances, the airline must provide meals, refreshments, and hotel if an overnight stay is required (Article 9)." : undefined,
    };
  }

  if (delay < 180 && input.situation === "delay") {
    return {
      applicable: false,
      inapplicableReason: `Delay of ${delay} minutes is under the 3-hour (180 min) threshold required for EU261 cash compensation.`,
      cashPerPerson: 0,
      cashTotal: 0,
      extraordinaryCircumstances: false,
      dutyOfCare: delay >= 120,
    };
  }

  // Compensation by distance
  let perPerson = 0;
  let distanceBand = "";
  if (distanceKm !== null) {
    if (distanceKm <= 1500) { perPerson = 250; distanceBand = `≤1,500 km (${distanceKm} km) → €250/person`; }
    else if (distanceKm <= 3500) { perPerson = 400; distanceBand = `1,500–3,500 km (${distanceKm} km) → €400/person`; }
    else { perPerson = 600; distanceBand = `>3,500 km (${distanceKm} km) → €600/person`; }
  } else {
    perPerson = 600; // default to maximum if distance unknown
    distanceBand = "Distance unknown — using maximum band. Please verify.";
  }

  // Cancellation with short notice: same amounts
  // Missed connection: treated as delay at final destination

  return {
    applicable: true,
    cashPerPerson: perPerson,
    cashTotal: perPerson * input.passengers,
    extraordinaryCircumstances: false,
    extraordinaryReason: note,
    distanceKm: distanceKm ?? undefined,
    dutyOfCare: delay >= 120 || input.situation === "cancellation",
    dutyOfCareDetails: `Article 9 entitles you to meals and refreshments proportional to the wait. Hotel accommodation and transport if an overnight stay was required. If the airline did not provide this, claim the costs with receipts. Distance band: ${distanceBand}`,
  };
}

function assessUK261(input: ClaimInput, distanceKm: number | null): Partial<CompensationResult> {
  const result = assessEU261(input, distanceKm);
  // UK261 uses GBP at roughly equivalent amounts
  const gbpAmounts: Record<number, number> = { 250: 220, 400: 350, 600: 520 };
  if (result.cashPerPerson && gbpAmounts[result.cashPerPerson]) {
    result.cashPerPerson = gbpAmounts[result.cashPerPerson];
    result.cashTotal = result.cashPerPerson * input.passengers;
  }
  result.cashCurrency = "GBP";
  return result;
}

function assessAPPR(input: ClaimInput): Partial<CompensationResult> {
  const delay = input.delayMinutes ?? 0;
  const { isExtraordinary, note } = classifyExtraordinary(input.reasonGiven);

  if (isExtraordinary) {
    return { applicable: true, cashPerPerson: 0, cashTotal: 0, extraordinaryCircumstances: true, extraordinaryReason: note, dutyOfCare: delay >= 180 };
  }

  // APPR: large vs small carrier distinction — default to large carrier thresholds
  let perPerson = 0;
  if (input.situation === "denied_boarding") {
    perPerson = delay < 120 ? 900 : delay < 360 ? 1800 : 2400;
  } else {
    if (delay < 180) return { applicable: false, inapplicableReason: `Delay of ${delay} min is under the 3-hour APPR threshold.`, cashPerPerson: 0, cashTotal: 0, extraordinaryCircumstances: false, dutyOfCare: false };
    if (delay < 360) perPerson = 400;
    else if (delay < 540) perPerson = 700;
    else perPerson = 1000;
  }

  return {
    applicable: true,
    cashPerPerson: perPerson,
    cashTotal: perPerson * input.passengers,
    extraordinaryCircumstances: false,
    extraordinaryReason: note,
    dutyOfCare: delay >= 180,
    dutyOfCareDetails: "APPR requires airlines to provide meals after 3 hours, and hotel accommodation if an overnight delay is required.",
  };
}

function assessUSDOT(input: ClaimInput): Partial<CompensationResult> {
  const delay = input.delayMinutes ?? 0;
  const ticketPrice = input.ticketPricePerPerson ?? 0;

  if (input.situation === "denied_boarding") {
    // Involuntary bumping is where US rules are strong
    let multiplier = 0;
    let maxAmount = 0;
    const isInternational = AIRPORTS[input.origin]?.country !== "US" || AIRPORTS[input.destination]?.country !== "US";
    const shortThreshold = isInternational ? 240 : 120;

    if (delay < 60) {
      return { applicable: false, inapplicableReason: "US DOT: delays under 1 hour after being bumped — no compensation owed.", cashPerPerson: 0, cashTotal: 0, extraordinaryCircumstances: false, dutyOfCare: false };
    } else if (delay < shortThreshold) {
      multiplier = 2; maxAmount = 775;
    } else {
      multiplier = 4; maxAmount = 1550;
    }
    const perPerson = ticketPrice > 0 ? Math.min(ticketPrice * multiplier, maxAmount) : maxAmount;
    return {
      applicable: true,
      cashPerPerson: perPerson,
      cashTotal: perPerson * input.passengers,
      extraordinaryCircumstances: false,
      dutyOfCare: false,
      dutyOfCareDetails: "US airlines have no legal duty-of-care obligation for meals/hotels. Check the DOT Airline Customer Service Dashboard for your airline's voluntary commitments: https://www.transportation.gov/airconsumer/airline-customer-service-dashboard",
    };
  }

  if (input.situation === "cancellation") {
    const domesticDelay = delay >= 180;
    const intlDelay = delay >= 360;
    const qualifies = domesticDelay || intlDelay;
    if (!qualifies) {
      return { applicable: false, inapplicableReason: "US DOT 2024 rules: cancellation or significant delay required (3h+ domestic, 6h+ international) for a mandatory refund.", cashPerPerson: 0, cashTotal: 0, extraordinaryCircumstances: false, dutyOfCare: false };
    }
    return {
      applicable: true,
      cashPerPerson: ticketPrice,
      cashTotal: ticketPrice * input.passengers,
      extraordinaryCircumstances: false,
      dutyOfCare: false,
      dutyOfCareDetails: "Under 2024 DOT rules you are entitled to a full refund of your ticket. This is a refund of what you paid — not additional cash compensation. Voluntary airline commitments (meals, hotel) vary — check the DOT dashboard.",
    };
  }

  // Pure delays — no US cash compensation
  return {
    applicable: false,
    inapplicableReason: "The US has no mandatory cash compensation for flight delays (unlike EU261). You may be entitled to a refund if the delay is significant (3h+ domestic) under 2024 DOT rules and you choose not to travel. For denied boarding, please re-run with situation: denied_boarding.",
    cashPerPerson: 0,
    cashTotal: 0,
    extraordinaryCircumstances: false,
    dutyOfCare: false,
  };
}

export function assessClaim(input: ClaimInput): CompensationResult {
  const airlineInfo = lookupAirline(input.airline);
  const airlineName = airlineInfo?.name ?? input.airline;
  const distanceKm = distanceBetween(input.origin, input.destination);
  const { regulation, reason, enforcementCountry } = determineRegulation(input);
  const enforcementBody = getEnforcementBody(enforcementCountry);

  const required: Partial<CompensationResult> = {
    regulation,
    regulationReason: reason,
    cashCurrency: regulation === "UK261" ? "GBP" : regulation === "APPR" ? "CAD" : regulation === "US_DOT" ? "USD" : "EUR",
    airline: airlineName,
    airlinePortal: airlineInfo?.claimPortal,
    airlineNotes: airlineInfo?.notes,
    responseTime: airlineInfo?.responseTime,
    enforcementBody: enforcementBody ? `${enforcementBody.name} — ${enforcementBody.complaintUrl}` : undefined,
    enforcementUrl: enforcementBody?.complaintUrl,
    claimDeadline: regulation === "US_DOT" ? "Varies by state (typically 2–4 years)" : regulation === "APPR" ? "1 year from the incident" : "6 years (England/Wales), 5 years (Scotland), varies by EU country — file as soon as possible",
    requiredDocs: [
      "Booking confirmation / e-ticket",
      "Boarding passes for all passengers",
      "Proof of delay or cancellation (arrival/departure board screenshot, or use get_flight_status)",
      "Passport or ID for each passenger",
      "Bank details for payment",
    ],
    delayMinutes: input.delayMinutes ?? 0,
    distanceKm: distanceKm ?? undefined,
  };

  if (input.situation === "denied_boarding" || input.situation === "cancellation" || input.situation === "missed_connection") {
    required.requiredDocs?.push("Written statement from airline about the reason for disruption");
  }
  if (input.situation === "missed_connection") {
    required.requiredDocs?.push("Boarding passes for all flight segments (including the missed connection)");
  }

  let assessed: Partial<CompensationResult>;
  switch (regulation) {
    case "EU261": assessed = assessEU261(input, distanceKm); break;
    case "UK261": assessed = assessUK261(input, distanceKm); break;
    case "APPR": assessed = assessAPPR(input); break;
    case "US_DOT": assessed = assessUSDOT(input); break;
    default:
      assessed = { applicable: false, inapplicableReason: reason, cashPerPerson: 0, cashTotal: 0, extraordinaryCircumstances: false, dutyOfCare: false };
  }

  return { ...required, ...assessed } as CompensationResult;
}
