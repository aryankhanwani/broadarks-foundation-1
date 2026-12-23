/**
 * Programme archive: delivered skilling programmes, 2020–2026, moved over
 * from the YandNow site. Photos live in /public/photos/archive and are
 * addressed through img() like the rest of the site's photography.
 */
export type ArchiveProgramme = {
  year: string;
  title: string;
  partner: string;
  vertical: string;
  place: string;
  trades: string[];
  /** Ids for img(), e.g. "archive/welding-bay". */
  photos: string[];
};

/** Headline figures, each worded for the verification behind it. */
export const ARCHIVE_OUTCOMES = [
  { value: 25000, suffix: "+", label: "People trained", note: "Hands-on execution across all 6 verticals" },
  { value: 210, suffix: "+", label: "Training centres", note: "Permanent facilities, mobile units and on-site setups" },
  { value: 86, suffix: "%", label: "Placement rate", note: "Verified 90 days after certification" },
  { value: 19, suffix: "", label: "States covered", note: "From Meghalaya to Karnataka" },
];

/** How the figures above are counted. */
export const ARCHIVE_METHOD = [
  {
    k: "Trainee counts.",
    v: "We only count individuals who fully completed their course and cleared an independent third-party assessment. Enrolments, walk-ins and one-off awareness attendees are excluded, keeping our headline numbers honest and grounded.",
  },
  {
    k: "90-day placement verification.",
    v: "Job placements are verified 90 days after certification by direct employer confirmation. If neither employer nor graduate can be verified, the case is recorded as not placed.",
  },
  {
    k: "12-month enterprise survival.",
    v: "Business sustainability for micro-entrepreneurs is evaluated at 12 months and requires proof of active trading in the preceding quarter.",
  },
  {
    k: "Reporting cutoff.",
    v: "All figures are cumulative up to March 2026. For ongoing projects, only fully completed cohorts are counted.",
  },
];

export const ARCHIVE: ArchiveProgramme[] = [
  {
    year: "2025–26",
    title: "Heavy commercial vehicle technician upskilling",
    partner: "TotalEnergies",
    vertical: "Corporate",
    place: "Multi-state, mobile units",
    trades: ["HCV maintenance", "Diagnostics"],
    photos: ["archive/hcv-engine-bay", "archive/hcv-hands-on", "archive/mobile-classroom"],
  },
  {
    year: "2025–26",
    title: "Two-wheeler and tractor service network programme",
    partner: "Gulf Oil",
    vertical: "Corporate",
    place: "Gujarat · Karnataka",
    trades: ["2-wheeler", "Tractor", "HCV"],
    photos: ["archive/two-wheeler-lab", "archive/engine-cohort", "archive/tractor-engine"],
  },
  {
    year: "2025–26",
    title: "Clean cooking transition and community skilling",
    partner: "TotalEnergies Foundation",
    vertical: "CSR",
    place: "Karnataka",
    trades: ["Clean cooking", "Community mobilisation"],
    photos: ["archive/volunteer-cohort", "archive/food-processing"],
  },
  {
    year: "2025–26",
    title: "Free vision screening and spectacles distribution",
    partner: "Essilor · OneSight",
    vertical: "CSR",
    place: "Meghalaya · Himachal Pradesh",
    trades: ["Vision screening", "Optometry support"],
    photos: ["archive/vision-screening", "archive/medical-camp-community"],
  },
  {
    year: "2024–25",
    title: "Allied healthcare and pathology technician training",
    partner: "BPCL",
    vertical: "CSR",
    place: "Madhya Pradesh",
    trades: ["Lab technician", "Phlebotomy"],
    photos: ["archive/healthcare-lab", "archive/pathology-training"],
  },
  {
    year: "2024–25",
    title: "Construction site safety and finishing trades",
    partner: "NAREDCO · Everest Industries",
    vertical: "Industry",
    place: "Maharashtra · Odisha",
    trades: ["Site safety", "Dry construction", "Electrical"],
    photos: ["archive/site-safety-cohort", "archive/electrical-safety", "archive/safety-briefing"],
  },
  {
    year: "2024–25",
    title: "Training at your doorstep: mobile HCV programme",
    partner: "TotalEnergies · Ashok Leyland",
    vertical: "Corporate",
    place: "Telangana · Andhra Pradesh",
    trades: ["HCV maintenance"],
    photos: ["archive/mobile-training-unit", "archive/van-engine-instruction", "archive/cohort-classroom"],
  },
  {
    year: "2023–24",
    title: "Defence personnel technical resettlement",
    partner: "TotalEnergies",
    vertical: "Defence",
    place: "Assam · Punjab",
    trades: ["Vehicle maintenance", "RPL certification"],
    photos: ["archive/defence-engine-class", "archive/defence-mobile-unit", "archive/defence-assembly"],
  },
  {
    year: "2023–24",
    title: "Hydrocarbon sector welding and fabrication",
    partner: "Hydrocarbon SSC",
    vertical: "Industry",
    place: "Assam",
    trades: ["Welding", "Fabrication"],
    photos: ["archive/welding-sparks", "archive/welding-shopfloor"],
  },
  {
    year: "2023–24",
    title: "Rural livelihood and enterprise development",
    partner: "NABARD",
    vertical: "Micro-Entrepreneurship",
    place: "Madhya Pradesh",
    trades: ["Tailoring", "Enterprise management"],
    photos: ["archive/tailoring-hands", "archive/tailoring-floor"],
  },
  {
    year: "2022–23",
    title: "Automotive service dealer network training",
    partner: "ASDC · Veedol · IOCL",
    vertical: "Corporate",
    place: "Indore · Pune",
    trades: ["4-wheeler", "2-wheeler", "Lubricants"],
    photos: ["archive/car-lift-training", "archive/scooter-service", "archive/undercarriage-check"],
  },
  {
    year: "2022–23",
    title: "Traditional medicine and food packaging enterprises",
    partner: "Skill Meghalaya",
    vertical: "Micro-Entrepreneurship",
    place: "Meghalaya",
    trades: ["Food processing", "Packaging", "Handicraft"],
    photos: ["archive/packaging-line", "archive/packaging-practical"],
  },
  {
    year: "2021–22",
    title: "CNC, welding and tractor mechanic trades",
    partner: "CRISP · GIZ",
    vertical: "Industry",
    place: "Bhopal",
    trades: ["CNC", "Welding", "Tractor", "2/4-wheeler"],
    photos: ["archive/cnc-operation", "archive/welding-bay", "archive/milling-practical"],
  },
  {
    year: "2020–21",
    title: "Plumbing, RAC and sheet metal foundation courses",
    partner: "CRISP · Reliance Foundation",
    vertical: "Schools",
    place: "Bhopal",
    trades: ["Plumbing", "RAC", "Sheet metal"],
    photos: ["archive/plumbing-workshop", "archive/plumbing-practical", "archive/sheet-metal-bench"],
  },
];
