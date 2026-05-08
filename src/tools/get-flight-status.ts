import axios from "axios";

interface AviationStackFlight {
  flight_date: string;
  flight_status: string;
  departure: {
    airport: string;
    iata: string;
    scheduled: string;
    actual: string | null;
    delay: number | null;
  };
  arrival: {
    airport: string;
    iata: string;
    scheduled: string;
    actual: string | null;
    delay: number | null;
  };
  airline: { name: string; iata: string };
  flight: { iata: string };
}

function formatTime(iso: string | null): string {
  if (!iso) return "N/A";
  return iso.slice(11, 16);
}

function formatStatus(input: {
  flightNumber: string;
  date: string;
  airline: string;
  origin: string;
  destination: string;
  scheduledDep: string;
  actualDep: string;
  scheduledArr: string;
  actualArr: string;
  depDelay: number | null;
  arrDelay: number | null;
  status: string;
}): string {
  const lines: string[] = [
    `Flight Status: ${input.flightNumber}`,
    `Date:          ${input.date}`,
    `Airline:       ${input.airline}`,
    `Route:         ${input.origin} → ${input.destination}`,
    "",
    `Departure:     Scheduled ${input.scheduledDep}  |  Actual ${input.actualDep}${input.depDelay ? `  (+${input.depDelay} min)` : ""}`,
    `Arrival:       Scheduled ${input.scheduledArr}  |  Actual ${input.actualArr}${input.arrDelay ? `  (+${input.arrDelay} min)` : ""}`,
    `Status:        ${input.status}`,
  ];
  if (input.arrDelay && input.arrDelay >= 180) {
    lines.push("");
    lines.push(`⚠ Arrival delay of ${input.arrDelay} minutes meets the EU261/UK261 3-hour threshold.`);
    lines.push("  Run assess_claim to calculate your compensation.");
  } else if (input.arrDelay && input.arrDelay > 0) {
    lines.push("");
    lines.push(`Arrival delay: ${input.arrDelay} minutes (under 3-hour EU261 threshold for most claims).`);
  }
  return lines.join("\n");
}

export function buildGetFlightStatusTool(apiKey: string | undefined) {
  return {
    definition: {
      name: "get_flight_status",
      description: "Look up the actual departure and arrival times for a flight to verify a delay for a compensation claim. Requires AVIATIONSTACK_API_KEY in environment.",
      inputSchema: {
        type: "object",
        properties: {
          flightNumber: { type: "string", description: "Flight number e.g. FR1234 or BA456" },
          date: { type: "string", description: "Flight date in YYYY-MM-DD format" },
        },
        required: ["flightNumber", "date"],
      },
    },
    handler: async (args: Record<string, unknown>) => {
      const { flightNumber, date } = args as { flightNumber: string; date: string };

      if (!apiKey) {
        return {
          content: [{
            type: "text",
            text: [
              "Flight status lookup requires an AviationStack API key.",
              "",
              "Get a free key (500 calls/month) at: https://aviationstack.com/signup/free",
              "Then set AVIATIONSTACK_API_KEY in your MCP environment config.",
              "",
              "Alternatively, you can verify the delay manually:",
              "  • Screenshot of the airport arrivals/departures board",
              "  • Email from the airline confirming the delay",
              "  • FlightAware.com or Flightradar24.com — search for your flight number and date",
              "",
              "These are all accepted as evidence in compensation claims.",
            ].join("\n"),
          }],
        };
      }

      const iata = flightNumber.replace(/\s+/g, "").toUpperCase();

      try {
        const response = await axios.get("http://api.aviationstack.com/v1/flights", {
          params: { access_key: apiKey, flight_iata: iata, flight_date: date },
          timeout: 10000,
        });

        const flights: AviationStackFlight[] = response.data?.data ?? [];
        if (flights.length === 0) {
          return {
            content: [{
              type: "text",
              text: `No flight data found for ${iata} on ${date}. The flight may be outside the API's available range, or the flight number may be incorrect. Try searching on Flightradar24.com or FlightAware.com for manual verification.`,
            }],
          };
        }

        const f = flights[0];
        const text = formatStatus({
          flightNumber: f.flight.iata,
          date: f.flight_date,
          airline: f.airline.name,
          origin: f.departure.iata,
          destination: f.arrival.iata,
          scheduledDep: formatTime(f.departure.scheduled),
          actualDep: formatTime(f.departure.actual),
          scheduledArr: formatTime(f.arrival.scheduled),
          actualArr: formatTime(f.arrival.actual),
          depDelay: f.departure.delay,
          arrDelay: f.arrival.delay,
          status: f.flight_status,
        });

        return { content: [{ type: "text", text }] };
      } catch (err) {
        const msg = axios.isAxiosError(err) ? err.message : String(err);
        return {
          content: [{
            type: "text",
            text: `Flight status lookup failed: ${msg}\n\nManual alternatives: Flightradar24.com, FlightAware.com, or your airline's app.`,
          }],
          isError: true,
        };
      }
    },
  };
}
