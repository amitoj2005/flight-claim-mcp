export interface AirportInfo {
  name: string;
  city: string;
  country: string;
  lat: number;
  lon: number;
}

export const AIRPORTS: Record<string, AirportInfo> = {
  // North America — US
  JFK: { name: "John F. Kennedy International", city: "New York", country: "US", lat: 40.6413, lon: -73.7781 },
  LAX: { name: "Los Angeles International", city: "Los Angeles", country: "US", lat: 33.9425, lon: -118.4081 },
  ORD: { name: "O'Hare International", city: "Chicago", country: "US", lat: 41.9742, lon: -87.9073 },
  ATL: { name: "Hartsfield-Jackson Atlanta", city: "Atlanta", country: "US", lat: 33.6407, lon: -84.4277 },
  DFW: { name: "Dallas/Fort Worth International", city: "Dallas", country: "US", lat: 32.8998, lon: -97.0403 },
  SFO: { name: "San Francisco International", city: "San Francisco", country: "US", lat: 37.6213, lon: -122.3790 },
  MIA: { name: "Miami International", city: "Miami", country: "US", lat: 25.7959, lon: -80.2870 },
  BOS: { name: "Boston Logan International", city: "Boston", country: "US", lat: 42.3656, lon: -71.0096 },
  SEA: { name: "Seattle-Tacoma International", city: "Seattle", country: "US", lat: 47.4502, lon: -122.3088 },
  EWR: { name: "Newark Liberty International", city: "Newark", country: "US", lat: 40.6895, lon: -74.1745 },
  LGA: { name: "LaGuardia Airport", city: "New York", country: "US", lat: 40.7772, lon: -73.8726 },
  DEN: { name: "Denver International", city: "Denver", country: "US", lat: 39.8561, lon: -104.6737 },
  IAD: { name: "Washington Dulles International", city: "Washington DC", country: "US", lat: 38.9531, lon: -77.4565 },
  DCA: { name: "Ronald Reagan Washington National", city: "Washington DC", country: "US", lat: 38.8521, lon: -77.0379 },
  IAH: { name: "George Bush Intercontinental", city: "Houston", country: "US", lat: 29.9902, lon: -95.3368 },
  MSP: { name: "Minneapolis-Saint Paul International", city: "Minneapolis", country: "US", lat: 44.8848, lon: -93.2223 },
  DTW: { name: "Detroit Metropolitan Wayne County", city: "Detroit", country: "US", lat: 42.2162, lon: -83.3554 },
  PHL: { name: "Philadelphia International", city: "Philadelphia", country: "US", lat: 39.8744, lon: -75.2424 },
  CLT: { name: "Charlotte Douglas International", city: "Charlotte", country: "US", lat: 35.2140, lon: -80.9431 },
  LAS: { name: "Harry Reid International", city: "Las Vegas", country: "US", lat: 36.0840, lon: -115.1537 },
  PHX: { name: "Phoenix Sky Harbor International", city: "Phoenix", country: "US", lat: 33.4373, lon: -112.0078 },
  MCO: { name: "Orlando International", city: "Orlando", country: "US", lat: 28.4312, lon: -81.3081 },
  // North America — Canada
  YYZ: { name: "Toronto Pearson International", city: "Toronto", country: "CA", lat: 43.6777, lon: -79.6248 },
  YVR: { name: "Vancouver International", city: "Vancouver", country: "CA", lat: 49.1947, lon: -123.1792 },
  YUL: { name: "Montreal-Trudeau International", city: "Montreal", country: "CA", lat: 45.4706, lon: -73.7408 },
  YYC: { name: "Calgary International", city: "Calgary", country: "CA", lat: 51.1215, lon: -114.0076 },
  YEG: { name: "Edmonton International", city: "Edmonton", country: "CA", lat: 53.3097, lon: -113.5797 },
  YOW: { name: "Ottawa Macdonald-Cartier International", city: "Ottawa", country: "CA", lat: 45.3225, lon: -75.6692 },
  // Mexico / Caribbean
  MEX: { name: "Mexico City International", city: "Mexico City", country: "MX", lat: 19.4363, lon: -99.0721 },
  CUN: { name: "Cancún International", city: "Cancún", country: "MX", lat: 21.0365, lon: -86.8771 },
  // Europe — UK
  LHR: { name: "London Heathrow", city: "London", country: "GB", lat: 51.4700, lon: -0.4543 },
  LGW: { name: "London Gatwick", city: "London", country: "GB", lat: 51.1537, lon: -0.1821 },
  STN: { name: "London Stansted", city: "London", country: "GB", lat: 51.8860, lon: 0.2389 },
  LTN: { name: "London Luton", city: "London", country: "GB", lat: 51.8747, lon: -0.3683 },
  LCY: { name: "London City Airport", city: "London", country: "GB", lat: 51.5048, lon: 0.0553 },
  MAN: { name: "Manchester Airport", city: "Manchester", country: "GB", lat: 53.3537, lon: -2.2750 },
  EDI: { name: "Edinburgh Airport", city: "Edinburgh", country: "GB", lat: 55.9500, lon: -3.3725 },
  BHX: { name: "Birmingham Airport", city: "Birmingham", country: "GB", lat: 52.4539, lon: -1.7480 },
  GLA: { name: "Glasgow International", city: "Glasgow", country: "GB", lat: 55.8719, lon: -4.4331 },
  BRS: { name: "Bristol Airport", city: "Bristol", country: "GB", lat: 51.3827, lon: -2.7191 },
  // Europe — Western
  CDG: { name: "Paris Charles de Gaulle", city: "Paris", country: "FR", lat: 49.0097, lon: 2.5479 },
  ORY: { name: "Paris Orly", city: "Paris", country: "FR", lat: 48.7233, lon: 2.3794 },
  AMS: { name: "Amsterdam Schiphol", city: "Amsterdam", country: "NL", lat: 52.3086, lon: 4.7639 },
  FRA: { name: "Frankfurt Airport", city: "Frankfurt", country: "DE", lat: 50.0379, lon: 8.5622 },
  MUC: { name: "Munich Airport", city: "Munich", country: "DE", lat: 48.3538, lon: 11.7861 },
  BER: { name: "Berlin Brandenburg", city: "Berlin", country: "DE", lat: 52.3667, lon: 13.5033 },
  HAM: { name: "Hamburg Airport", city: "Hamburg", country: "DE", lat: 53.6304, lon: 9.9882 },
  DUS: { name: "Düsseldorf Airport", city: "Düsseldorf", country: "DE", lat: 51.2895, lon: 6.7668 },
  MAD: { name: "Madrid Barajas", city: "Madrid", country: "ES", lat: 40.4936, lon: -3.5668 },
  BCN: { name: "Barcelona El Prat", city: "Barcelona", country: "ES", lat: 41.2971, lon: 2.0785 },
  AGP: { name: "Málaga-Costa del Sol Airport", city: "Málaga", country: "ES", lat: 36.6749, lon: -4.4991 },
  PMI: { name: "Palma de Mallorca Airport", city: "Palma", country: "ES", lat: 39.5517, lon: 2.7388 },
  FCO: { name: "Rome Fiumicino", city: "Rome", country: "IT", lat: 41.8003, lon: 12.2389 },
  MXP: { name: "Milan Malpensa", city: "Milan", country: "IT", lat: 45.6306, lon: 8.7281 },
  LIN: { name: "Milan Linate", city: "Milan", country: "IT", lat: 45.4455, lon: 9.2767 },
  NAP: { name: "Naples International", city: "Naples", country: "IT", lat: 40.8860, lon: 14.2908 },
  VCE: { name: "Venice Marco Polo", city: "Venice", country: "IT", lat: 45.5053, lon: 12.3519 },
  LIS: { name: "Lisbon Humberto Delgado", city: "Lisbon", country: "PT", lat: 38.7813, lon: -9.1359 },
  OPO: { name: "Porto Airport", city: "Porto", country: "PT", lat: 41.2481, lon: -8.6814 },
  ZRH: { name: "Zurich Airport", city: "Zurich", country: "CH", lat: 47.4647, lon: 8.5492 },
  GVA: { name: "Geneva Airport", city: "Geneva", country: "CH", lat: 46.2381, lon: 6.1089 },
  BRU: { name: "Brussels Airport", city: "Brussels", country: "BE", lat: 50.9014, lon: 4.4844 },
  CRL: { name: "Brussels South Charleroi Airport", city: "Charleroi", country: "BE", lat: 50.4592, lon: 4.4538 },
  VIE: { name: "Vienna International", city: "Vienna", country: "AT", lat: 48.1103, lon: 16.5697 },
  DUB: { name: "Dublin Airport", city: "Dublin", country: "IE", lat: 53.4213, lon: -6.2701 },
  // Europe — Nordics
  CPH: { name: "Copenhagen Airport", city: "Copenhagen", country: "DK", lat: 55.6180, lon: 12.6508 },
  ARN: { name: "Stockholm Arlanda", city: "Stockholm", country: "SE", lat: 59.6519, lon: 17.9186 },
  OSL: { name: "Oslo Gardermoen", city: "Oslo", country: "NO", lat: 60.1939, lon: 11.1004 },
  HEL: { name: "Helsinki Vantaa", city: "Helsinki", country: "FI", lat: 60.3172, lon: 24.9633 },
  BGO: { name: "Bergen Airport", city: "Bergen", country: "NO", lat: 60.2934, lon: 5.2181 },
  // Europe — Eastern
  WAW: { name: "Warsaw Chopin", city: "Warsaw", country: "PL", lat: 52.1657, lon: 20.9671 },
  KRK: { name: "Kraków John Paul II International", city: "Kraków", country: "PL", lat: 50.0777, lon: 19.7848 },
  PRG: { name: "Prague Václav Havel", city: "Prague", country: "CZ", lat: 50.1008, lon: 14.2600 },
  BUD: { name: "Budapest Ferenc Liszt", city: "Budapest", country: "HU", lat: 47.4298, lon: 19.2611 },
  OTP: { name: "Bucharest Henri Coandă", city: "Bucharest", country: "RO", lat: 44.5711, lon: 26.0850 },
  SOF: { name: "Sofia Airport", city: "Sofia", country: "BG", lat: 42.6967, lon: 23.4114 },
  ATH: { name: "Athens International", city: "Athens", country: "GR", lat: 37.9364, lon: 23.9445 },
  // Middle East
  DXB: { name: "Dubai International", city: "Dubai", country: "AE", lat: 25.2532, lon: 55.3657 },
  AUH: { name: "Abu Dhabi International", city: "Abu Dhabi", country: "AE", lat: 24.4330, lon: 54.6511 },
  DOH: { name: "Hamad International", city: "Doha", country: "QA", lat: 25.2731, lon: 51.6081 },
  IST: { name: "Istanbul Airport", city: "Istanbul", country: "TR", lat: 41.2608, lon: 28.7418 },
  SAW: { name: "Istanbul Sabiha Gökçen", city: "Istanbul", country: "TR", lat: 40.8986, lon: 29.3092 },
  TLV: { name: "Ben Gurion International", city: "Tel Aviv", country: "IL", lat: 32.0114, lon: 34.8867 },
  AMM: { name: "Queen Alia International", city: "Amman", country: "JO", lat: 31.7226, lon: 35.9932 },
  // Asia
  NRT: { name: "Tokyo Narita", city: "Tokyo", country: "JP", lat: 35.7720, lon: 140.3929 },
  HND: { name: "Tokyo Haneda", city: "Tokyo", country: "JP", lat: 35.5494, lon: 139.7798 },
  KIX: { name: "Osaka Kansai International", city: "Osaka", country: "JP", lat: 34.4320, lon: 135.2304 },
  PEK: { name: "Beijing Capital", city: "Beijing", country: "CN", lat: 40.0801, lon: 116.5846 },
  PKX: { name: "Beijing Daxing", city: "Beijing", country: "CN", lat: 39.5098, lon: 116.4105 },
  PVG: { name: "Shanghai Pudong", city: "Shanghai", country: "CN", lat: 31.1434, lon: 121.8083 },
  HKG: { name: "Hong Kong International", city: "Hong Kong", country: "HK", lat: 22.3080, lon: 113.9185 },
  ICN: { name: "Seoul Incheon", city: "Seoul", country: "KR", lat: 37.4602, lon: 126.4407 },
  SIN: { name: "Singapore Changi", city: "Singapore", country: "SG", lat: 1.3644, lon: 103.9915 },
  BKK: { name: "Bangkok Suvarnabhumi", city: "Bangkok", country: "TH", lat: 13.6900, lon: 100.7501 },
  KUL: { name: "Kuala Lumpur International", city: "Kuala Lumpur", country: "MY", lat: 2.7456, lon: 101.7099 },
  DEL: { name: "Indira Gandhi International", city: "Delhi", country: "IN", lat: 28.5665, lon: 77.1031 },
  BOM: { name: "Chhatrapati Shivaji Maharaj", city: "Mumbai", country: "IN", lat: 19.0896, lon: 72.8656 },
  MNL: { name: "Ninoy Aquino International", city: "Manila", country: "PH", lat: 14.5086, lon: 121.0194 },
  CGK: { name: "Soekarno-Hatta International", city: "Jakarta", country: "ID", lat: -6.1256, lon: 106.6559 },
  // Africa
  CAI: { name: "Cairo International", city: "Cairo", country: "EG", lat: 30.1219, lon: 31.4056 },
  JNB: { name: "O.R. Tambo International", city: "Johannesburg", country: "ZA", lat: -26.1367, lon: 28.2411 },
  CPT: { name: "Cape Town International", city: "Cape Town", country: "ZA", lat: -33.9648, lon: 18.6017 },
  NBO: { name: "Jomo Kenyatta International", city: "Nairobi", country: "KE", lat: -1.3192, lon: 36.9275 },
  ADD: { name: "Addis Ababa Bole", city: "Addis Ababa", country: "ET", lat: 8.9779, lon: 38.7993 },
  CMN: { name: "Mohammed V International", city: "Casablanca", country: "MA", lat: 33.3675, lon: -7.5899 },
  LOS: { name: "Murtala Muhammed International", city: "Lagos", country: "NG", lat: 6.5774, lon: 3.3212 },
  // Oceania
  SYD: { name: "Sydney Kingsford Smith", city: "Sydney", country: "AU", lat: -33.9399, lon: 151.1753 },
  MEL: { name: "Melbourne Airport", city: "Melbourne", country: "AU", lat: -37.6690, lon: 144.8410 },
  BNE: { name: "Brisbane Airport", city: "Brisbane", country: "AU", lat: -27.3842, lon: 153.1175 },
  PER: { name: "Perth Airport", city: "Perth", country: "AU", lat: -31.9403, lon: 115.9674 },
  AKL: { name: "Auckland Airport", city: "Auckland", country: "NZ", lat: -37.0082, lon: 174.7850 },
  // South America
  GRU: { name: "São Paulo Guarulhos", city: "São Paulo", country: "BR", lat: -23.4356, lon: -46.4731 },
  GIG: { name: "Rio de Janeiro Galeão", city: "Rio de Janeiro", country: "BR", lat: -22.8089, lon: -43.2436 },
  EZE: { name: "Buenos Aires Ezeiza", city: "Buenos Aires", country: "AR", lat: -34.8222, lon: -58.5358 },
  SCL: { name: "Santiago Arturo Merino Benítez", city: "Santiago", country: "CL", lat: -33.3930, lon: -70.7858 },
  BOG: { name: "Bogotá El Dorado", city: "Bogotá", country: "CO", lat: 4.7016, lon: -74.1469 },
  LIM: { name: "Lima Jorge Chávez", city: "Lima", country: "PE", lat: -12.0219, lon: -77.1143 },
};

export function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function distanceBetween(iata1: string, iata2: string): number | null {
  const a = AIRPORTS[iata1.toUpperCase()];
  const b = AIRPORTS[iata2.toUpperCase()];
  if (!a || !b) return null;
  return Math.round(haversineKm(a.lat, a.lon, b.lat, b.lon));
}
