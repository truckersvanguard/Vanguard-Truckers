// Driver application: options + section list. Mirrors the structure of a standard
// DOT driver employment application (IntelliApp-style), minus SSN and legal releases,
// which the recruiter collects later through a secure channel.

export const STATES: [string, string][] = [
  ["AL","Alabama"],["AK","Alaska"],["AZ","Arizona"],["AR","Arkansas"],["CA","California"],["CO","Colorado"],
  ["CT","Connecticut"],["DE","Delaware"],["DC","District of Columbia"],["FL","Florida"],["GA","Georgia"],
  ["HI","Hawaii"],["ID","Idaho"],["IL","Illinois"],["IN","Indiana"],["IA","Iowa"],["KS","Kansas"],
  ["KY","Kentucky"],["LA","Louisiana"],["ME","Maine"],["MD","Maryland"],["MA","Massachusetts"],
  ["MI","Michigan"],["MN","Minnesota"],["MS","Mississippi"],["MO","Missouri"],["MT","Montana"],
  ["NE","Nebraska"],["NV","Nevada"],["NH","New Hampshire"],["NJ","New Jersey"],["NM","New Mexico"],
  ["NY","New York"],["NC","North Carolina"],["ND","North Dakota"],["OH","Ohio"],["OK","Oklahoma"],
  ["OR","Oregon"],["PA","Pennsylvania"],["RI","Rhode Island"],["SC","South Carolina"],["SD","South Dakota"],
  ["TN","Tennessee"],["TX","Texas"],["UT","Utah"],["VT","Vermont"],["VA","Virginia"],["WA","Washington"],
  ["WV","West Virginia"],["WI","Wisconsin"],["WY","Wyoming"],
];

export const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const thisYear = 2026;
export const YEARS = Array.from({ length: 50 }, (_, i) => String(thisYear - i));

export const SUFFIXES = ["Jr.", "Sr.", "II", "III", "IV", "V"];
export const POSITIONS = ["Company driver – Team", "Company driver – Solo", "Solo, match me with a co-driver", "Owner-operator"];
export const LOCATIONS = ["Alabama – Head office", "Anywhere (OTR)"];
export const HEARD_FROM = ["Driver referral", "Facebook", "Instagram", "TikTok", "Google", "Indeed / job board", "Craigslist", "Driver Pulse", "Other"];
export const EXPERIENCE = ["None", "Less than 1 year", "1-2 years", "2-3 years", "3-4 years", "4-5 years", "5-6 years", "6-7 years", "7-8 years", "8-9 years", "9-10 years", "10+ years"];
export const LICENSE_CLASSES = ["Class A", "Class B", "Class C", "Non-commercial", "Other"];
export const ENDORSEMENTS = ["None", "Tanker", "Doubles / Triples", "X Endorsement", "HazMat", "Other"];
export const HISTORY_TYPES = ["Employment / Contract", "Unemployment", "School", "Driving School", "Military"] as const;
export const MILES_WEEKLY = ["0-500", "500-1000", "1000-1500", "1500-2000", "2000-2500", "2500-3000", "3000-3500", "3500+"];
export const TRUCK_TYPES = ["Conventional Tractor", "Cabover Tractor", "Day Cab", "Straight Truck", "Class B Vehicle", "Dump Truck", "Tanker", "Bus", "Other"];
export const TRAILER_TYPES = ["Van", "Reefer", "Flatbed", "Step Deck", "Tank", "Container", "Doubles", "Car Hauler", "RGN", "Other"];
export const TRAILER_LENGTHS = ["31 feet or less", "32 to 44 feet", "45 to 52 feet", "53 feet or more", "Other"];
export const MILITARY_BRANCHES = ["Army", "Navy", "Air Force", "Marine Corps", "Coast Guard", "Space Force", "National Guard", "Reserves"];
export const TRAINING_HOURS = ["Under 40", "40+", "80+", "120+", "160+", "200+", "240+"];
export const VIOLATION_CHARGES = [
  "Speeding", "Careless / Reckless Driving", "Following Too Closely", "Improper Lane Change", "Failure to Obey Signal",
  "Seat Belt", "Too Fast for Conditions", "Logbook / HOS Violation", "Overweight / Oversize", "Driving Without a License",
  "DUI / OWI", "Other",
];
export const PENALTIES = ["Fine", "Suspension", "Revocation", "Community Service", "Other"];
export const FINE_AMOUNTS = ["$0 - $99", "$100 - $199", "$200 - $299", "$300 - $399", "$400 - $499", "$500+"];
export const ACCIDENT_TYPES = ["Non-Injury", "Injury", "Fatality"];

export const FMCSR_OFFENSES = [
  "Driving a CMV with a blood alcohol concentration of .04 or more",
  "Driving under the influence of alcohol, as defined by state law",
  "Refusing a required drug or alcohol test",
  "Driving a CMV under the influence of a controlled substance",
  "Transporting, possessing or unlawfully using a controlled substance while on duty",
  "Leaving the scene of an accident while operating a CMV",
  "Any other felony involving the use of a CMV",
];

export const SECTIONS = [
  "Requirements",
  "Personal Information",
  "General Information",
  "Licenses",
  "Employment History",
  "FMCSR",
  "Violations",
  "Accidents",
  "Criminal Record",
  "Review & Sign",
] as const;

export const REQUIREMENTS = [
  "Must be 23 years of age or older",
  "Valid Class A CDL",
  "At least 2 years of verifiable over-the-road experience",
  "Meet all DOT requirements and qualifications",
  "Able to pass a DOT physical and drug screen",
];

/** Turn a flat record into "Label: value" lines, skipping empty values. */
export function lines(rec: Record<string, unknown>, labels: Record<string, string>) {
  return Object.entries(labels)
    .map(([k, label]) => {
      const v = rec[k];
      const s = Array.isArray(v) ? v.join(", ") : v == null ? "" : String(v);
      return s.trim() ? `${label}: ${s}` : "";
    })
    .filter(Boolean)
    .join("\n");
}
