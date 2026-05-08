import { Regulation } from "../types.js";

interface LetterInput {
  passengerName: string;
  passengerAddress?: string;
  passengerEmail?: string;
  flightNumber?: string;
  flightDate: string;
  origin: string;
  destination: string;
  airlineName: string;
  airlineAddress?: string;
  delayMinutes?: number;
  situation: string;
  compensationPerPerson: number;
  compensationCurrency: string;
  passengers: number;
  regulation: Regulation;
  reasonGiven?: string;
  dutyOfCareCosts?: number;
  includeSmallClaims?: boolean;
}

function formatMoney(amount: number, currency: string): string {
  const symbols: Record<string, string> = { EUR: "€", GBP: "£", CAD: "CAD $", USD: "$" };
  return `${symbols[currency] ?? currency}${amount.toLocaleString()}`;
}

function formatDelay(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h > 0 ? `${h} hour${h !== 1 ? "s" : ""} ` : ""}${m > 0 ? `${m} minutes` : ""}`.trim();
}

function eu261Letter(input: LetterInput): string {
  const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const totalCompensation = input.compensationPerPerson * input.passengers;
  const totalClaim = totalCompensation + (input.dutyOfCareCosts ?? 0);
  const regulation = input.regulation === "UK261" ? "UK Regulation (EC) 261/2004 (as retained in UK law)" : "EU Regulation 261/2004";
  const article7 = input.regulation === "UK261" ? "Article 7 of UK261" : "Article 7 of EU Regulation 261/2004";

  return `${today}

Customer Relations Department
${input.airlineName}
${input.airlineAddress ?? "[Airline address — check airline website]"}

RE: Formal Claim for Compensation — ${input.regulation} — Flight ${input.flightNumber ?? "[Flight Number]"}, ${input.flightDate}

Dear Sir or Madam,

I am writing to formally request compensation under ${regulation} for the disruption to my flight detailed below.

FLIGHT DETAILS
  Flight number:       ${input.flightNumber ?? "[Flight Number]"}
  Date:                ${input.flightDate}
  Route:               ${input.origin} → ${input.destination}
  Disruption:          ${input.situation}${input.delayMinutes ? ` — delay of ${formatDelay(input.delayMinutes)} at final destination` : ""}
  Passengers affected: ${input.passengers}
${input.reasonGiven ? `  Reason given:       ${input.reasonGiven}` : ""}

COMPENSATION CLAIMED
Under ${article7}, I am entitled to fixed compensation based on the distance of my flight:

  Compensation per passenger: ${formatMoney(input.compensationPerPerson, input.compensationCurrency)}
  Number of passengers:       ${input.passengers}
  Compensation subtotal:      ${formatMoney(totalCompensation, input.compensationCurrency)}
${input.dutyOfCareCosts ? `  Duty of care costs (Article 9 expenses): ${formatMoney(input.dutyOfCareCosts, input.compensationCurrency)}\n  TOTAL CLAIMED:              ${formatMoney(totalClaim, input.compensationCurrency)}` : `  TOTAL CLAIMED:              ${formatMoney(totalClaim, input.compensationCurrency)}`}

${input.reasonGiven?.toLowerCase().includes("weather") || input.reasonGiven?.toLowerCase().includes("atc") || input.reasonGiven?.toLowerCase().includes("strike")
  ? `I note that ${input.airlineName} may seek to rely on "extraordinary circumstances" under Article 5(3). I would ask that you provide documentary evidence demonstrating both the extraordinary nature of the circumstances and that all reasonable measures were taken to avoid the disruption, as required by the Court of Justice of the European Union in Wallentin-Hermann v Alitalia (C-549/07).`
  : `I do not accept that the disruption was caused by extraordinary circumstances. ${input.reasonGiven ? `"${input.reasonGiven}" ` : ""}Technical and operational issues are within the airline's control and do not exempt it from the compensation obligation established in Sturgeon v Condor (C-402/07).`}

I request payment within 14 days of this letter by bank transfer. Please contact me at the details below to arrange payment.

If I do not receive a satisfactory response within 14 days, I reserve the right to escalate this matter to the relevant national enforcement body and, if necessary, pursue the claim through the courts without further notice.

Yours faithfully,

${input.passengerName}
${input.passengerEmail ? `Email: ${input.passengerEmail}` : ""}
${input.passengerAddress ? `Address: ${input.passengerAddress}` : ""}

---
ENCLOSURES
  • Copy of booking confirmation
  • Boarding pass(es)
  • Evidence of delay/cancellation
${input.dutyOfCareCosts ? "  • Receipts for meals, refreshments, and accommodation expenses" : ""}`;
}

function apprLetter(input: LetterInput): string {
  const today = new Date().toLocaleDateString("en-CA", { day: "numeric", month: "long", year: "numeric" });
  const total = input.compensationPerPerson * input.passengers;

  return `${today}

Customer Relations Department
${input.airlineName}
${input.airlineAddress ?? "[Airline address]"}

RE: Formal Claim Under the Air Passenger Protection Regulations (APPR) — Flight ${input.flightNumber ?? "[Flight Number]"}, ${input.flightDate}

Dear Sir or Madam,

I am writing to formally request compensation under Canada's Air Passenger Protection Regulations (SOR/2019-150) for the disruption to my flight described below.

FLIGHT DETAILS
  Flight number:       ${input.flightNumber ?? "[Flight Number]"}
  Date:                ${input.flightDate}
  Route:               ${input.origin} → ${input.destination}
  Disruption:          ${input.situation}${input.delayMinutes ? ` — delay of ${formatDelay(input.delayMinutes)}` : ""}
  Passengers affected: ${input.passengers}

COMPENSATION CLAIMED
Under the APPR, I am entitled to the following compensation:

  Per passenger: ${formatMoney(input.compensationPerPerson, input.compensationCurrency)}
  Passengers:    ${input.passengers}
  TOTAL:         ${formatMoney(total, input.compensationCurrency)}

I request payment within 30 days. If I do not receive a satisfactory response, I will file a complaint with the Canadian Transportation Agency (CTA) at https://www.otc-cta.gc.ca/eng/air-travel-complaints.

Yours faithfully,

${input.passengerName}
${input.passengerEmail ? `Email: ${input.passengerEmail}` : ""}
${input.passengerAddress ? `Address: ${input.passengerAddress}` : ""}`;
}

function usDotLetter(input: LetterInput): string {
  const today = new Date().toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });
  const total = input.compensationPerPerson * input.passengers;

  return `${today}

Customer Relations Department
${input.airlineName}
${input.airlineAddress ?? "[Airline address]"}

RE: Denied Boarding Compensation Claim — Flight ${input.flightNumber ?? "[Flight Number]"}, ${input.flightDate}

Dear Sir or Madam,

I am writing to formally request compensation for involuntary denied boarding under 14 CFR Part 250, as enforced by the U.S. Department of Transportation.

FLIGHT DETAILS
  Flight number:  ${input.flightNumber ?? "[Flight Number]"}
  Date:           ${input.flightDate}
  Route:          ${input.origin} → ${input.destination}
  Passengers:     ${input.passengers}

COMPENSATION CLAIMED
Under 14 CFR § 250.5, passengers who are involuntarily bumped are entitled to denied boarding compensation. Based on the delay to my arrival at the final destination:

  Per passenger: ${formatMoney(input.compensationPerPerson, input.compensationCurrency)}
  Passengers:    ${input.passengers}
  TOTAL:         ${formatMoney(total, input.compensationCurrency)}

Please note that under DOT regulations, this compensation must be paid on the day of the denied boarding, or by check/voucher if the passenger prefers. I am entitled to receive this as cash or check, not as travel vouchers, unless I voluntarily accept an alternative.

If I do not receive a satisfactory response within 14 days, I will file a complaint with the U.S. Department of Transportation at https://www.transportation.gov/airconsumer/file-consumer-complaint.

Yours faithfully,

${input.passengerName}
${input.passengerEmail ? `Email: ${input.passengerEmail}` : ""}
${input.passengerAddress ? `Address: ${input.passengerAddress}` : ""}`;
}

export function buildDraftLetterTool() {
  return {
    definition: {
      name: "draft_claim_letter",
      description: "Draft a formal compensation claim letter ready to send to the airline. Cites the correct regulation and case law. Also generates a 'letter before action' for small claims court if needed.",
      inputSchema: {
        type: "object",
        properties: {
          passengerName: { type: "string", description: "Full name of the lead passenger" },
          passengerAddress: { type: "string", description: "Postal address (optional)" },
          passengerEmail: { type: "string", description: "Email address" },
          flightNumber: { type: "string", description: "Flight number e.g. FR1234" },
          flightDate: { type: "string", description: "Flight date YYYY-MM-DD" },
          origin: { type: "string", description: "Departure airport IATA code" },
          destination: { type: "string", description: "Final destination IATA code" },
          airlineName: { type: "string", description: "Full airline name e.g. Ryanair" },
          airlineAddress: { type: "string", description: "Airline postal address (optional, check airline website)" },
          delayMinutes: { type: "number", description: "Delay in minutes at final destination" },
          situation: { type: "string", enum: ["delay", "cancellation", "denied_boarding", "missed_connection"] },
          compensationPerPerson: { type: "number", description: "Compensation amount per person from assess_claim" },
          compensationCurrency: { type: "string", description: "Currency e.g. EUR, GBP, CAD, USD" },
          passengers: { type: "number", description: "Number of passengers" },
          regulation: { type: "string", enum: ["EU261", "UK261", "APPR", "US_DOT"], description: "Regulation from assess_claim result" },
          reasonGiven: { type: "string", description: "Reason given by the airline" },
          dutyOfCareCosts: { type: "number", description: "Amount spent on meals/hotel not provided by the airline (include in claim)" },
          includeSmallClaims: { type: "boolean", description: "Set true to also generate a letter before action for small claims court" },
        },
        required: ["passengerName", "flightDate", "origin", "destination", "airlineName", "situation", "compensationPerPerson", "compensationCurrency", "passengers", "regulation"],
      },
    },
    handler: async (args: Record<string, unknown>) => {
      const input = args as unknown as LetterInput;
      let letter: string;

      switch (input.regulation) {
        case "EU261":
        case "UK261":
          letter = eu261Letter(input);
          break;
        case "APPR":
          letter = apprLetter(input);
          break;
        case "US_DOT":
          letter = usDotLetter(input);
          break;
        default:
          letter = eu261Letter(input);
      }

      const output: string[] = [letter];

      if (input.includeSmallClaims) {
        output.push("\n\n" + "━".repeat(46));
        output.push("LETTER BEFORE ACTION (Small Claims Court)");
        output.push("━".repeat(46));
        output.push("");
        output.push("Use this only if the airline rejects your claim or does not respond.");
        output.push("");
        output.push(`${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}`);
        output.push("");
        output.push(`${input.airlineName}`);
        output.push(`${input.airlineAddress ?? "[Airline registered address]"}`);
        output.push("");
        output.push(`RE: Letter Before Action — Compensation Claim — Flight ${input.flightNumber ?? "[Flight]"}, ${input.flightDate}`);
        output.push("");
        output.push(`Dear Sir or Madam,`);
        output.push("");
        output.push(`I refer to my previous correspondence regarding the above flight. As ${input.airlineName} has failed to settle my claim of ${formatMoney(input.compensationPerPerson * input.passengers, input.compensationCurrency)} within a reasonable time, I hereby give notice that I intend to issue proceedings in the small claims court unless payment is received within 14 days of this letter.`);
        output.push("");
        output.push(`Please be aware that court costs, interest, and any additional expenses incurred as a result of this action will be added to the claim amount.`);
        output.push("");
        output.push(`This letter is sent in accordance with the Pre-Action Protocol.`);
        output.push("");
        output.push(`Yours faithfully,`);
        output.push("");
        output.push(`${input.passengerName}`);
        output.push(input.passengerEmail ? `Email: ${input.passengerEmail}` : "");
      }

      return { content: [{ type: "text", text: output.join("\n") }] };
    },
  };
}
