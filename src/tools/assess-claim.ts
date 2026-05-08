import { ClaimInput, CompensationResult } from "../types.js";
import { assessClaim } from "../regulations/index.js";

function formatMoney(amount: number, currency: string): string {
  const symbols: Record<string, string> = { EUR: "€", GBP: "£", CAD: "CAD $", USD: "$" };
  return `${symbols[currency] ?? currency}${amount.toLocaleString()}`;
}

function formatAssessment(result: CompensationResult, input: ClaimInput): string {
  const lines: string[] = [];
  const sep = "━".repeat(46);

  lines.push(sep);
  lines.push("FLIGHT COMPENSATION ASSESSMENT");
  lines.push(sep);
  lines.push("");

  const airlineName = result.airline;
  const flightRef = input.flightNumber ? `${input.flightNumber} · ` : "";
  lines.push(`Flight:   ${flightRef}${airlineName}`);
  lines.push(`Route:    ${input.origin} → ${input.destination}${input.connectingAirport ? ` (via ${input.connectingAirport})` : ""}`);
  lines.push(`Date:     ${input.flightDate}`);
  lines.push(`Situation: ${input.situation.replace("_", " ")}`);
  if (result.delayMinutes > 0) {
    const h = Math.floor(result.delayMinutes / 60);
    const m = result.delayMinutes % 60;
    lines.push(`Delay:    ${h > 0 ? `${h}h ` : ""}${m > 0 ? `${m}m` : ""}`.trim());
  }
  lines.push("");

  lines.push(`REGULATION: ${result.regulation}`);
  lines.push(result.regulationReason);
  lines.push("");

  if (!result.applicable) {
    lines.push("RESULT: Not eligible for cash compensation");
    lines.push(result.inapplicableReason ?? "");
  } else if (result.extraordinaryCircumstances) {
    lines.push("RESULT: Extraordinary circumstances claimed — no cash compensation");
    lines.push(result.extraordinaryReason ?? "");
    lines.push("");
    lines.push("Note: The airline must prove extraordinary circumstances. If you believe");
    lines.push("the claim is unjustified, you can still escalate to the enforcement body.");
  } else {
    lines.push("CASH COMPENSATION");
    lines.push(`  Per person:  ${formatMoney(result.cashPerPerson, result.cashCurrency)}`);
    lines.push(`  Passengers:  ${input.passengers}`);
    lines.push(`  TOTAL OWED:  ${formatMoney(result.cashTotal, result.cashCurrency)}`);
    if (result.distanceKm) {
      lines.push(`  Distance:    ~${result.distanceKm.toLocaleString()} km`);
    }
    if (result.extraordinaryReason) {
      lines.push("");
      lines.push(`  Note: ${result.extraordinaryReason}`);
    }
  }

  if (result.dutyOfCare) {
    lines.push("");
    lines.push("DUTY OF CARE (meals / hotel / transport)");
    lines.push(result.dutyOfCareDetails ?? "The airline must provide meals, refreshments, and hotel if required.");
    lines.push("Save all receipts — if the airline did not provide these, you can claim the costs back.");
  }

  lines.push("");
  lines.push("HOW TO CLAIM");
  if (result.airlinePortal) {
    lines.push(`  Portal:        ${result.airlinePortal}`);
  }
  if (result.responseTime) {
    lines.push(`  Response time: ${result.responseTime}`);
  }
  lines.push(`  Deadline:      ${result.claimDeadline}`);
  lines.push("");
  lines.push("  Have ready:");
  result.requiredDocs.forEach(doc => lines.push(`    • ${doc}`));

  if (result.airlineNotes) {
    lines.push("");
    lines.push(`  ⚠ ${result.airlineNotes}`);
  }

  if (result.enforcementBody) {
    lines.push("");
    lines.push("IF REJECTED OR NO RESPONSE");
    lines.push(`  Escalate to: ${result.enforcementBody}`);
    if (result.regulation === "EU261" || result.regulation === "UK261") {
      lines.push("  Airlines are legally required to engage with enforcement bodies.");
      lines.push("  As a last resort, small claims court is highly effective — use");
      lines.push("  the draft_claim_letter tool to prepare a letter before action.");
    }
  }

  lines.push("");
  lines.push(sep);
  return lines.join("\n");
}

export function buildAssessClaimTool() {
  return {
    definition: {
      name: "assess_claim",
      description: "Assess flight compensation entitlement under EU261, UK261, Canadian APPR, or US DOT rules. Returns exact compensation amounts, duty of care entitlements, claim portal, required documents, and escalation path.",
      inputSchema: {
        type: "object",
        properties: {
          flightNumber: { type: "string", description: "Flight number e.g. FR1234 (optional but helps with status lookup)" },
          flightDate: { type: "string", description: "Date of the flight in YYYY-MM-DD format" },
          origin: { type: "string", description: "Departure airport IATA code e.g. FCO" },
          destination: { type: "string", description: "Final destination airport IATA code e.g. STN" },
          connectingAirport: { type: "string", description: "Connecting airport IATA code if this was a missed connection e.g. MAD" },
          airline: { type: "string", description: "Airline IATA code (e.g. FR, BA, UA) or full name" },
          delayMinutes: { type: "number", description: "Total delay in minutes at the final destination" },
          scheduledDeparture: { type: "string", description: "Scheduled departure time HH:MM" },
          actualDeparture: { type: "string", description: "Actual departure time HH:MM" },
          scheduledArrival: { type: "string", description: "Scheduled arrival time at final destination HH:MM" },
          actualArrival: { type: "string", description: "Actual arrival time at final destination HH:MM" },
          situation: {
            type: "string",
            enum: ["delay", "cancellation", "denied_boarding", "missed_connection"],
            description: "Type of disruption",
          },
          reasonGiven: { type: "string", description: "Reason given by the airline e.g. 'technical fault', 'bad weather', 'air traffic control'" },
          passengers: { type: "number", description: "Number of passengers in the booking" },
          ticketPricePerPerson: { type: "number", description: "Ticket price per person — only needed for US DOT denied boarding calculations" },
          currency: { type: "string", description: "Currency of the ticket price" },
        },
        required: ["flightDate", "origin", "destination", "airline", "situation", "passengers"],
      },
    },
    handler: async (args: Record<string, unknown>) => {
      const input = args as unknown as ClaimInput;

      // Calculate delayMinutes from times if not provided directly
      if (!input.delayMinutes && input.scheduledArrival && input.actualArrival) {
        const parseTime = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
        const diff = parseTime(input.actualArrival) - parseTime(input.scheduledArrival);
        input.delayMinutes = diff < 0 ? diff + 1440 : diff; // handle midnight crossing
      }

      const result = assessClaim(input);
      return { content: [{ type: "text", text: formatAssessment(result, input) }] };
    },
  };
}
