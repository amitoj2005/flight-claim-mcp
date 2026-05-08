export type Regulation = "EU261" | "UK261" | "APPR" | "US_DOT" | "NONE";
export type Situation = "delay" | "cancellation" | "denied_boarding" | "missed_connection";
export type CabinClass = "ECONOMY" | "PREMIUM_ECONOMY" | "BUSINESS" | "FIRST";

export interface ClaimInput {
  flightNumber?: string;
  flightDate: string;
  origin: string;
  destination: string;
  connectingAirport?: string;
  airline: string;
  scheduledDeparture?: string;
  actualDeparture?: string;
  scheduledArrival?: string;
  actualArrival?: string;
  delayMinutes?: number;
  situation: Situation;
  reasonGiven?: string;
  passengers: number;
  ticketPricePerPerson?: number;
  currency?: string;
}

export interface CompensationResult {
  regulation: Regulation;
  regulationReason: string;
  applicable: boolean;
  inapplicableReason?: string;
  cashPerPerson: number;
  cashCurrency: string;
  cashTotal: number;
  distanceKm?: number;
  delayMinutes: number;
  dutyOfCare: boolean;
  dutyOfCareDetails?: string;
  extraordinaryCircumstances: boolean;
  extraordinaryReason?: string;
  airline: string;
  airlinePortal?: string;
  requiredDocs: string[];
  responseTime?: string;
  airlineNotes?: string;
  enforcementBody?: string;
  enforcementUrl?: string;
  claimDeadline: string;
}

export interface FlightStatus {
  flightNumber: string;
  date: string;
  airline: string;
  origin: string;
  destination: string;
  scheduledDeparture: string;
  actualDeparture?: string;
  scheduledArrival: string;
  actualArrival?: string;
  delayMinutes?: number;
  status: string;
}
