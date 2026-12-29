// Clearly labelled SAMPLE catalogue data for development preview ONLY.
// Real records are loaded from Supabase once .env.local credentials are added.

export interface SampleCourse {
  slug: string;
  title: string;
  summary: string;
  description: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  durationHours: number;
  priceMinor: number;
  currencyCode: "NGN";
  modules: string[];
  isSample: true;
}

export const SAMPLE_COURSES: SampleCourse[] = [
  {
    slug: "graphics-design",
    title: "Graphics Design",
    summary: "Layout, branding, typography & print-ready artwork.",
    description: "Practical training covering brand identity, colour systems, social graphics, vector logos, and CMYK pre-press preparation for real client jobs.",
    level: "Beginner",
    durationHours: 24,
    priceMinor: 2500000,
    currencyCode: "NGN",
    modules: ["Design Principles & Layout", "Typography & Brand Systems", "Logo & Packaging Basics", "Print-Ready CMYK Export", "Portfolio Capstone"],
    isSample: true,
  },
  {
    slug: "paper-bags-production",
    title: "Paper Bags Production",
    summary: "Design, die-cut, fold & finish branded paper bags.",
    description: "End-to-end commercial paper bag manufacturing from GSM stock selection and handle reinforcement to costing and bulk delivery.",
    level: "Beginner",
    durationHours: 12,
    priceMinor: 1500000,
    currencyCode: "NGN",
    modules: ["Paper Stocks & GSM Guide", "Dielines & Sizing", "Folding & Gluing", "Handles & Finishing", "Pricing for Profit"],
    isSample: true,
  },
  {
    slug: "keyholders-production",
    title: "Keyholders Production",
    summary: "Acrylic, metal, resin & custom branded keyholders.",
    description: "Learn sublimation, epoxy resin, acrylic inlays, and corporate souvenir packaging for high-volume orders.",
    level: "Beginner",
    durationHours: 10,
    priceMinor: 1200000,
    currencyCode: "NGN",
    modules: ["Material Selection", "Artwork Templates", "Assembly & Finishing", "Bulk Packaging"],
    isSample: true,
  },
  {
    slug: "frames-production",
    title: "Frames Production",
    summary: "Gallery-quality photo, canvas & award framing.",
    description: "Mitre cutting, glazing, mat-board mounting, backing, and quality inspection for photo studios and corporate clients.",
    level: "Intermediate",
    durationHours: 16,
    priceMinor: 1800000,
    currencyCode: "NGN",
    modules: ["Moulding & Tools", "Mitre Cutting Precision", "Glazing & Mounting", "Award Frame Finishing"],
    isSample: true,
  },
  {
    slug: "custom-boxes-production",
    title: "Custom Boxes Production",
    summary: "Gift, product & rigid branded packaging boxes.",
    description: "Engineer sturdy folding cartons and rigid gift boxes with lamination, foil accents, and custom inserts.",
    level: "Intermediate",
    durationHours: 18,
    priceMinor: 2200000,
    currencyCode: "NGN",
    modules: ["Structural Packaging Basics", "Board Thickness & Cutting", "Wrapping & Lamination", "QC & Client Delivery"],
    isSample: true,
  },
  {
    slug: "medals-production",
    title: "Medals Production",
    summary: "Custom sports, event & commemorative medals.",
    description: "Create engraved and cast event medals with branded neck ribbons and presentation boxes.",
    level: "Intermediate",
    durationHours: 14,
    priceMinor: 2000000,
    currencyCode: "NGN",
    modules: ["Medal Artwork Prep", "Engraving & Casting Workflows", "Ribbons & Clasps", "Bulk QA Checklist"],
    isSample: true,
  },
  {
    slug: "awards-production",
    title: "Awards Production",
    summary: "Crystal, plaque, acrylic & wooden awards.",
    description: "Produce corporate recognition plaques, acrylic trophies, and wooden shields ready for national events.",
    level: "Intermediate",
    durationHours: 14,
    priceMinor: 2000000,
    currencyCode: "NGN",
    modules: ["Award Types & Sourcing", "Engraving & UV Print", "Assembly & Polishing", "Protective Packaging"],
    isSample: true,
  },
  {
    slug: "screen-printing",
    title: "Screen Printing",
    summary: "Multi-colour prints on garments, bags & flat stock.",
    description: "Hands-on studio guide covering mesh counts, emulsion coating, exposure, curing, and sharp registration.",
    level: "Beginner",
    durationHours: 16,
    priceMinor: 1800000,
    currencyCode: "NGN",
    modules: ["Frames, Mesh & Inks", "Coating & Exposure", "Colour Registration", "Curing & Wash Testing"],
    isSample: true,
  },
  {
    slug: "jotters-production",
    title: "Jotters Production",
    summary: "Branded notebooks, event jotters & spiral pads.",
    description: "Imposition, cover lamination, inner-sheet cutting, wire-o/spiral binding, and commercial trimming.",
    level: "Beginner",
    durationHours: 12,
    priceMinor: 1500000,
    currencyCode: "NGN",
    modules: ["Cover & Inner Layout", "Imposition & Cutting", "Binding Techniques", "Event Order Costing"],
    isSample: true,
  },
  {
    slug: "typing-and-printing",
    title: "Typing and Printing",
    summary: "Document formatting, typesetting & print operations.",
    description: "Free foundational course for business centres covering speed typing, formal documents, lamination, and daily print ops.",
    level: "Beginner",
    durationHours: 10,
    priceMinor: 0,
    currencyCode: "NGN",
    modules: ["Speed & Accuracy", "Document Formatting", "Print Queue Management", "Customer Service Basics"],
    isSample: true,
  },
];

export const MARKET_CATEGORIES = [
  "Graphics and Designs",
  "Printed Materials",
  "Paper Bags",
  "Custom Packaging",
  "Frames and Artwork",
  "Keyholders",
  "Awards and Medals",
  "Clothing",
  "Stationery",
  "Handmade Products",
  "Business Branding",
  "Digital Products",
  "Templates",
  "Custom Products",
  "Printing Services",
];

export interface SampleProduct {
  id: string;
  title: string;
  category: string;
  seller: string;
  priceMinor: number;
  currencyCode: "NGN";
  isDigital: boolean;
  stockQty: number;
  variants: string[];
  isSample: true;
}

export const SAMPLE_PRODUCTS: SampleProduct[] = [
  { id: "prd-1", title: "Branded Kraft Paper Bags (Pack of 50)", category: "Paper Bags", seller: "Sample Print Studio", priceMinor: 1850000, currencyCode: "NGN", isDigital: false, stockQty: 40, variants: ["A4 Portrait", "A3 Landscape"], isSample: true },
  { id: "prd-2", title: "Executive Acrylic Award Plaque", category: "Awards and Medals", seller: "Sample Craft Works", priceMinor: 1400000, currencyCode: "NGN", isDigital: false, stockQty: 25, variants: ["Clear Gold Edge", "Deep Navy Base"], isSample: true },
  { id: "prd-3", title: "Event Jotters A5 Spiral (Set of 20)", category: "Stationery", seller: "Sample Print Studio", priceMinor: 1600000, currencyCode: "NGN", isDigital: false, stockQty: 60, variants: ["80 Pages Lined", "100 Pages Plain"], isSample: true },
  { id: "prd-4", title: "Custom Business Logo Brand Kit (Template)", category: "Templates", seller: "Sample Design Lab", priceMinor: 650000, currencyCode: "NGN", isDigital: true, stockQty: 999, variants: ["AI + SVG + PDF"], isSample: true },
  { id: "prd-5", title: "Hardcover Photo Frame (12x16 in)", category: "Frames and Artwork", seller: "Sample Frame House", priceMinor: 950000, currencyCode: "NGN", isDigital: false, stockQty: 18, variants: ["Matte Black", "Royal Gold"], isSample: true },
  { id: "prd-6", title: "Custom Epoxy Keyholders (Pack of 25)", category: "Keyholders", seller: "Sample Craft Works", priceMinor: 1100000, currencyCode: "NGN", isDigital: false, stockQty: 50, variants: ["Round", "Shield"], isSample: true },
];

export const PRINT_WORKFLOW_STATES = [
  "Pending",
  "Quotation Pending",
  "Quotation Sent",
  "Awaiting Approval",
  "Awaiting Payment",
  "Design in Progress",
  "Proof Submitted",
  "Revision Requested",
  "Production Started",
  "Quality Control",
  "Ready for Pickup",
  "Shipped",
  "Delivered",
  "Cancelled",
] as const;

export const PRO_SERVICES = [
  "Graphic Design",
  "Logo Design",
  "Branding",
  "Video Editing",
  "Photography",
  "Printing",
  "Packaging Design",
  "Illustration",
  "Web Design",
  "Digital Marketing",
  "Typing",
];

export interface SampleFreelancer {
  id: string;
  name: string;
  headline: string;
  service: string;
  basePriceMinor: number;
  deliveryDays: number;
  verifiedLabel: string;
  isSample: true;
}

export const SAMPLE_FREELANCERS: SampleFreelancer[] = [
  { id: "pro-1", name: "Sample Designer A", headline: "Brand Identity & Packaging Specialist", service: "Branding", basePriceMinor: 4500000, deliveryDays: 5, verifiedLabel: "Identity Verified (Sample)", isSample: true },
  { id: "pro-2", name: "Sample Designer B", headline: "Print Layout & Dieline Engineer", service: "Packaging Design", basePriceMinor: 3500000, deliveryDays: 4, verifiedLabel: "Portfolio Reviewed (Sample)", isSample: true },
  { id: "pro-3", name: "Sample Editor C", headline: "Product Promo Video & Motion Graphics", service: "Video Editing", basePriceMinor: 4000000, deliveryDays: 3, verifiedLabel: "Email Verified (Sample)", isSample: true },
  { id: "pro-4", name: "Sample Dev D", headline: "Business Website & Storefront Setup", service: "Web Design", basePriceMinor: 8500000, deliveryDays: 7, verifiedLabel: "Certificate Verified (Sample)", isSample: true },
];

export interface SampleCertificate {
  code: string;
  studentName: string;
  courseTitle: string;
  issuedDate: string;
  status: "valid";
  isSample: true;
}

export const SAMPLE_CERTIFICATES: SampleCertificate[] = [
  {
    code: "BCH-SAMPLE-2026-0001",
    studentName: "Sample Student (Dev Preview)",
    courseTitle: "Graphics Design",
    issuedDate: "2026-12-01",
    status: "valid",
    isSample: true,
  },
];
