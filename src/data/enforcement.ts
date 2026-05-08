export interface EnforcementBody {
  name: string;
  country: string;
  complaintUrl: string;
  notes?: string;
}

export const ENFORCEMENT_BODIES: Record<string, EnforcementBody> = {
  GB: { name: "Civil Aviation Authority (CAA)", country: "United Kingdom", complaintUrl: "https://www.caa.co.uk/passengers-and-public/resolving-travel-problems/", notes: "For UK261 claims or EU261 from UK airports. Airlines must respond to CAA referrals." },
  IE: { name: "Commission for Aviation Regulation (CAR)", country: "Ireland", complaintUrl: "https://www.aviationreg.ie/consumer-protection/eu261-2004-air-passenger-rights/", notes: "Oversees Ryanair and Aer Lingus — one of the most used bodies given both are Irish carriers." },
  DE: { name: "Luftfahrt-Bundesamt (LBA)", country: "Germany", complaintUrl: "https://www.lba.de/EN/Passengers/Passengers_node.html" },
  FR: { name: "Direction Générale de l'Aviation Civile (DGAC)", country: "France", complaintUrl: "https://www.service-public.fr/particuliers/vosdroits/R10908" },
  NL: { name: "Inspectie Leefomgeving en Transport (ILT)", country: "Netherlands", complaintUrl: "https://www.ilent.nl/onderwerpen/luchtvaart/passagiersrechten" },
  ES: { name: "Agencia Estatal de Seguridad Aérea (AESA)", country: "Spain", complaintUrl: "https://www.seguridadaerea.gob.es/es/ambitos/comercial/derechos_de_los_pasajeros/reclamacion" },
  IT: { name: "Ente Nazionale per l'Aviazione Civile (ENAC)", country: "Italy", complaintUrl: "https://www.enac.gov.it/en/aviation-technical-regulation/technical-aspects/air-transport/passenger-rights" },
  HU: { name: "National Transport Authority (NKH)", country: "Hungary", complaintUrl: "https://njt.hu/en", notes: "Oversees Wizz Air, which is Hungarian-registered." },
  BE: { name: "Direction Générale Transport Aérien (DGTA)", country: "Belgium", complaintUrl: "https://mobilit.belgium.be/fr/transport_aerien/droits_des_passagers" },
  AT: { name: "Agentur für Passagier- und Fahrgastrechte (APF)", country: "Austria", complaintUrl: "https://www.apf.gv.at/en/air-passenger-rights.html" },
  PT: { name: "Autoridade Nacional de Aviação Civil (ANAC)", country: "Portugal", complaintUrl: "https://www.anac.pt/en/area/passengers-rights/complaints/" },
  GR: { name: "Hellenic Civil Aviation Authority (HCAA)", country: "Greece", complaintUrl: "https://www.hcaa.gr/en/passengers-rights/" },
  SE: { name: "Swedish Transport Agency / ARN", country: "Sweden", complaintUrl: "https://www.arn.se/en/" },
  NO: { name: "Civil Aviation Authority Norway", country: "Norway", complaintUrl: "https://luftfartstilsynet.no/en/consumers/passenger-rights/" },
  FI: { name: "Finnish Transport and Communications Agency (Traficom)", country: "Finland", complaintUrl: "https://www.traficom.fi/en/transport/aviation/passenger-rights-air-travel" },
  DK: { name: "Danish Transport, Construction and Housing Authority", country: "Denmark", complaintUrl: "https://www.trafikstyrelsen.dk/en/aviation/passenger-rights" },
  PL: { name: "Civil Aviation Authority of Poland (ULC)", country: "Poland", complaintUrl: "https://www.ulc.gov.pl/en/" },
  CZ: { name: "Civil Aviation Authority of Czech Republic (CAA CZ)", country: "Czech Republic", complaintUrl: "https://www.caa.cz/passengers/" },
  CA: { name: "Canadian Transportation Agency (CTA)", country: "Canada", complaintUrl: "https://www.otc-cta.gc.ca/eng/air-travel-complaints", notes: "File online or by mail. Airlines have 30 days to respond to CTA referrals under APPR." },
  US: { name: "U.S. Department of Transportation (DOT)", country: "United States", complaintUrl: "https://www.transportation.gov/airconsumer/file-consumer-complaint", notes: "DOT complaints create a public record and pressure airlines. Not a guarantee of compensation, but effective for denied boarding cases." },
};

export function getEnforcementBody(countryCode: string): EnforcementBody | undefined {
  return ENFORCEMENT_BODIES[countryCode.toUpperCase()];
}
