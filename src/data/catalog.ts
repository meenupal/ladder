import heroBanner1 from "@/assets/hero/hero-banner-1.jpg";
import heroBanner2 from "@/assets/hero/hero-banner-2.jpg";
import heroBanner3 from "@/assets/hero/hero-banner-3.jpg";
import bannerAluminium from "@/assets/banner-aluminium.jpg";
import bannerKitchen from "@/assets/banner-kitchen.jpg";
import bannerHybrid from "@/assets/banner-hybrid.jpg";
import bannerRailing from "@/assets/banner-railing.jpg";
import bannerIronboard from "@/assets/banner-ironboard.jpg";
import bannerSteel from "@/assets/banner-steel.jpg";
import bannerClothstand from "@/assets/banner-clothstand.jpg";
import plutoImg from "@/assets/mizo-pluto-aluminium.jpg";
import magnumImg from "@/assets/mizo-magnum-aluminium.jpg";
import miniPlutoImg from "@/assets/mizo-mini-pluto.jpg";
import miniMagnumImg from "@/assets/mizo-mini-magnum.jpg";
import pvcImg from "@/assets/mizo-pvc-hybrid.jpg";
import powderImg from "@/assets/mizo-powder-hybrid.jpg";
import railingImg from "@/assets/mizo-railing-ladder.jpg";
import alu3StepA from "@/assets/ladders/alu-3step-a.jpg";
import alu3StepB from "@/assets/ladders/alu-3step-b.jpg";
import alu4Step from "@/assets/ladders/alu-4step.jpg";
import alu5Step from "@/assets/ladders/alu-5step.jpg";
import alu6Step from "@/assets/ladders/alu-6step.jpg";
import alu7Step from "@/assets/ladders/alu-7step.jpg";
import alu8Step from "@/assets/ladders/alu-8step.jpg";
import aluDetail1 from "@/assets/ladders/alu-detail-1.jpg";
import aluDetail2 from "@/assets/ladders/alu-detail-2.jpg";
import aluDetail3 from "@/assets/ladders/alu-detail-3.jpg";
import rail4StepA from "@/assets/ladders/rail-4step-a.jpg";
import rail4StepB from "@/assets/ladders/rail-4step-b.jpg";
import rail5StepA from "@/assets/ladders/rail-5step-a.jpg";
import rail5StepB from "@/assets/ladders/rail-5step-b.jpg";
import rail6StepA from "@/assets/ladders/rail-6step-a.jpg";
import rail6StepB from "@/assets/ladders/rail-6step-b.jpg";
import rail7StepA from "@/assets/ladders/rail-7step-a.jpg";
import rail7StepB from "@/assets/ladders/rail-7step-b.jpg";
import rail8StepA from "@/assets/ladders/rail-8step-a.jpg";
import rail8StepB from "@/assets/ladders/rail-8step-b.jpg";
import railAngle1 from "@/assets/ladders/rail-angle-1.jpg";
import railAngle2 from "@/assets/ladders/rail-angle-2.jpg";
import ironBoardImg from "@/assets/mizo-iron-board.jpg";
import steelLadderImg from "@/assets/mizo-steel-ladder.jpg";
import clothStandTowerImg from "@/assets/mizo-cloth-stand-tower.jpg";
import clothStandMiniImg from "@/assets/mizo-cloth-stand-mini.jpg";

export type Category = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  banner: string;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  mrp: number;
  image: string;
  gallery: string[];
  badges: string[];
  shortDescription: string;
  features: string[];
  specs: { label: string; value: string }[];
  applications: string[];
  comingSoon?: boolean;
};

export const categories: Category[] = [
  {
    slug: "aluminium-ladders",
    name: "Aluminium Ladders",
    tagline: "India's strongest aluminium ladders",
    description:
      "Heavy duty extruded aluminium fabrication with additional gasket bracing, double-riveted joints and wide anti-skid treads. Tested upto 400kg weight loaded in static condition. Available as Pluto (natural silver) and Magnum (matte black).",
    image: alu6Step,
    banner: bannerAluminium,
  },
  {
    slug: "kitchen-ladders",
    name: "Kitchen Ladders",
    tagline: "Stability styled for your kitchen",
    description:
      "Compact 3-step aluminium ladders ideal for kitchen and garden work, sized for ladies and kids to access kitchen shelves and book shelves safely. Wide foot steps help in balancing.",
    image: miniMagnumImg,
    banner: bannerKitchen,
  },
  {
    slug: "hybrid-ladders",
    name: "Hybrid Ladders",
    tagline: "The confident climb",
    description:
      "Heavy duty steel frame ladders with rust-proof coating, available in PVC Coated and Powder Coated finishes. Double strength riveted fabrication, tested upto 400kg weight loaded in static condition.",
    image: pvcImg,
    banner: bannerHybrid,
  },
  {
    slug: "railing-ladders",
    name: "Railing Ladder",
    tagline: "Handrails, for safety",
    description:
      "Heavy duty extruded aluminium ladders fitted with integrated safety railings on every step, wide anti-skid steps and anti-slip foot covers for extended work at height.",
    image: rail6StepA,
    banner: bannerRailing,
  },
  {
    slug: "iron-board",
    name: "Iron Board",
    tagline: "Smooth out life's wrinkles",
    description:
      "Height-adjustable iron boards with a heat-reflective cover, anti-slip foot caps, a leg lock mechanism and an integrated iron rest to hold a hot iron.",
    image: ironBoardImg,
    banner: bannerIronboard,
  },
  {
    slug: "steel-ladders",
    name: "Steel Ladder",
    tagline: "Upcoming product",
    description:
      "A steel step ladder currently in development, shown in our latest catalogue as an upcoming addition to the Mizu Ladder range.",
    image: steelLadderImg,
    banner: bannerSteel,
  },
  {
    slug: "cloth-stands",
    name: "Cloth Stand",
    tagline: "Upcoming product",
    description:
      "Foldable cloth drying stands, currently in development and shown in our latest catalogue as an upcoming addition to the Mizu Ladder range.",
    image: clothStandTowerImg,
    banner: bannerClothstand,
  },
];

const ALUMINIUM_FEATURES = [
  "Suitable for all purpose household works",
  "Tested upto 400 kg weight loaded in static condition",
  "Double strength riveted fabrication",
  "Heavy duty extruded aluminium fabrication with additional gasket bracing",
  "Wide aluminium anti-skid treads",
  "Fitted with anti-slip wide foot covers",
];

const KITCHEN_FEATURES = [
  "Aluminium ladder with multiple benefits",
  "Ideal for kitchen & garden work",
  "Suitable for ladies & kids to access kitchen / book shelves",
  "Wide foot steps help in balancing",
];

const HYBRID_FEATURES = [
  "Heavy duty steel frame with rust-proof coating",
  "Suitable for all purpose household works",
  "Tested upto 400 kg weight loaded in static condition",
  "Double strength riveted fabrication",
  "Wide aluminium anti-skid treads",
  "Fitted with anti-slip wide foot covers",
];

const RAILING_FEATURES = [
  "Suitable for all purpose household works",
  "Tested upto 400 kg weight loaded in static condition",
  "Double strength riveted fabrication",
  "Heavy duty extruded aluminium fabrication with integrated safety railings",
  "Wide anti-skid steps",
  "Fitted with anti-slip wide foot covers",
];

const IRONBOARD_FEATURES = [
  "Adjustable height to your perfect ironing level",
  "Heat-reflective cover for efficient ironing",
  "Fitted with anti-slip foot caps",
  "Leg lock mechanism",
  "Integrated iron rest to hold a hot iron",
];

const APPLICATIONS = ["Home maintenance", "Retail shelving", "Warehousing", "Facility upkeep"];
const KITCHEN_APPLICATIONS = [
  "Kitchen storage",
  "Wardrobe lofts",
  "Curtain fitting",
  "Light bulb changes",
];
const IRONBOARD_APPLICATIONS = ["Home laundry", "Hotels", "Tailoring units", "Laundromats"];

const mk = (
  slug: string,
  name: string,
  category: string,
  price: number,
  image: string,
  opts: Partial<Product> = {},
): Product => ({
  slug,
  name,
  category,
  price,
  mrp: price,
  image,
  gallery: opts.gallery ?? [image],
  badges: opts.badges ?? ["EN 131 design standard", "Load tested to 400 kg"],
  shortDescription: opts.shortDescription ?? "",
  features: opts.features ?? [],
  specs: opts.specs ?? [],
  applications: opts.applications ?? [],
  comingSoon: opts.comingSoon,
});

function ladderSpecs(
  catNo: string,
  step: number,
  ladderHeight: string,
  platformHeight: string,
  finish: string,
) {
  return [
    { label: "Cat. No.", value: catNo },
    { label: "Ladder", value: `${step} Step` },
    { label: "Ladder height", value: ladderHeight },
    { label: "Platform height", value: platformHeight },
    { label: "Material / finish", value: finish },
    { label: "Load tested", value: "Upto 400 kg (static condition)" },
    { label: "Fabrication", value: "Double strength riveted" },
  ];
}

export const products: Product[] = [
  // Aluminium Ladders — Pluto
  mk("mizo-pluto-3-step", "Mizu Ladder Pluto 3 Step Ladder", "aluminium-ladders", 3330, alu3StepA, {
    badges: ["Compact", "EN 131 design standard", "Load tested to 400 kg"],
    gallery: [alu3StepA, alu3StepB, aluDetail1],
    shortDescription:
      "India's strongest aluminium step ladder — heavy-duty extruded rails with gasket bracing and double-riveted joints, load tested to 400 kg.",
    features: ALUMINIUM_FEATURES,
    specs: ladderSpecs(
      "LD PL-03",
      3,
      "3' 11\" Feet",
      "2' Feet",
      "Anodised aluminium (natural silver finish)",
    ),
    applications: APPLICATIONS,
  }),
  mk("mizo-pluto-4-step", "Mizu Ladder Pluto 4 Step Ladder", "aluminium-ladders", 4440, alu4Step, {
    gallery: [alu4Step, aluDetail2, aluDetail3],
    shortDescription:
      "India's strongest aluminium step ladder — heavy-duty extruded rails with gasket bracing and double-riveted joints, load tested to 400 kg.",
    features: ALUMINIUM_FEATURES,
    specs: ladderSpecs(
      "LD PL-04",
      4,
      "4' 8\" Feet",
      "2' 8\" Feet",
      "Anodised aluminium (natural silver finish)",
    ),
    applications: APPLICATIONS,
  }),
  mk("mizo-pluto-5-step", "Mizu Ladder Pluto 5 Step Ladder", "aluminium-ladders", 5550, alu5Step, {
    gallery: [alu5Step, aluDetail1, aluDetail3],
    badges: ["Popular choice", "EN 131 design standard", "Load tested to 400 kg"],
    shortDescription:
      "India's strongest aluminium step ladder — heavy-duty extruded rails with gasket bracing and double-riveted joints, load tested to 400 kg.",
    features: ALUMINIUM_FEATURES,
    specs: ladderSpecs(
      "LD PL-05",
      5,
      "5' 5\" Feet",
      "3' 5\" Feet",
      "Anodised aluminium (natural silver finish)",
    ),
    applications: APPLICATIONS,
  }),
  mk("mizo-pluto-6-step", "Mizu Ladder Pluto 6 Step Ladder", "aluminium-ladders", 6660, alu6Step, {
    gallery: [alu6Step, aluDetail2, aluDetail1],
    shortDescription:
      "India's strongest aluminium step ladder — heavy-duty extruded rails with gasket bracing and double-riveted joints, load tested to 400 kg.",
    features: ALUMINIUM_FEATURES,
    specs: ladderSpecs(
      "LD PL-06",
      6,
      "6' 1\" Feet",
      "4' 2\" Feet",
      "Anodised aluminium (natural silver finish)",
    ),
    applications: APPLICATIONS,
  }),
  mk("mizo-pluto-7-step", "Mizu Ladder Pluto 7 Step Ladder", "aluminium-ladders", 7770, alu7Step, {
    gallery: [alu7Step, aluDetail3, aluDetail2],
    shortDescription:
      "India's strongest aluminium step ladder — heavy-duty extruded rails with gasket bracing and double-riveted joints, load tested to 400 kg.",
    features: ALUMINIUM_FEATURES,
    specs: ladderSpecs(
      "LD PL-07",
      7,
      "6' 10\" Feet",
      "4' 10\" Feet",
      "Anodised aluminium (natural silver finish)",
    ),
    applications: APPLICATIONS,
  }),
  mk("mizo-pluto-8-step", "Mizu Ladder Pluto 8 Step Ladder", "aluminium-ladders", 8880, alu8Step, {
    gallery: [alu8Step, aluDetail1, aluDetail2],
    shortDescription:
      "India's strongest aluminium step ladder — heavy-duty extruded rails with gasket bracing and double-riveted joints, load tested to 400 kg.",
    features: ALUMINIUM_FEATURES,
    specs: ladderSpecs(
      "LD PL-08",
      8,
      "7' 6\" Feet",
      "5' 7\" Feet",
      "Anodised aluminium (natural silver finish)",
    ),
    applications: APPLICATIONS,
  }),
  mk("mizo-pluto-9-step", "Mizu Ladder Pluto 9 Step Ladder", "aluminium-ladders", 9990, plutoImg, {
    shortDescription:
      "India's strongest aluminium step ladder — heavy-duty extruded rails with gasket bracing and double-riveted joints, load tested to 400 kg.",
    features: ALUMINIUM_FEATURES,
    specs: ladderSpecs(
      "LD PL-09",
      9,
      "8' 5\" Feet",
      "6' 4\" Feet",
      "Anodised aluminium (natural silver finish)",
    ),
    applications: APPLICATIONS,
  }),
  mk("mizo-pluto-10-step", "Mizu Ladder Pluto 10 Step Ladder", "aluminium-ladders", 11100, plutoImg, {
    shortDescription:
      "India's strongest aluminium step ladder — heavy-duty extruded rails with gasket bracing and double-riveted joints, load tested to 400 kg.",
    features: ALUMINIUM_FEATURES,
    specs: ladderSpecs(
      "LD PL-10",
      10,
      "9' 1\" Feet",
      "7' 1\" Feet",
      "Anodised aluminium (natural silver finish)",
    ),
    applications: APPLICATIONS,
  }),

  // Aluminium Ladders — Magnum
  mk("mizo-magnum-4-step", "Mizu Ladder Magnum 4 Step Ladder", "aluminium-ladders", 5000, magnumImg, {
    shortDescription:
      "The matte-black finish version of our flagship aluminium ladder — same heavy-duty build, bolder look.",
    features: ALUMINIUM_FEATURES,
    specs: ladderSpecs(
      "LD MG-04",
      4,
      "4' 8\" Feet",
      "2' 8\" Feet",
      "Anodised aluminium (matte black finish)",
    ),
    applications: APPLICATIONS,
  }),
  mk("mizo-magnum-5-step", "Mizu Ladder Magnum 5 Step Ladder", "aluminium-ladders", 6250, magnumImg, {
    shortDescription:
      "The matte-black finish version of our flagship aluminium ladder — same heavy-duty build, bolder look.",
    features: ALUMINIUM_FEATURES,
    specs: ladderSpecs(
      "LD MG-05",
      5,
      "5' 5\" Feet",
      "3' 5\" Feet",
      "Anodised aluminium (matte black finish)",
    ),
    applications: APPLICATIONS,
  }),
  mk("mizo-magnum-6-step", "Mizu Ladder Magnum 6 Step Ladder", "aluminium-ladders", 7500, magnumImg, {
    badges: ["Popular choice", "EN 131 design standard", "Load tested to 400 kg"],
    shortDescription:
      "The matte-black finish version of our flagship aluminium ladder — same heavy-duty build, bolder look.",
    features: ALUMINIUM_FEATURES,
    specs: ladderSpecs(
      "LD MG-06",
      6,
      "6' 1\" Feet",
      "4' 2\" Feet",
      "Anodised aluminium (matte black finish)",
    ),
    applications: APPLICATIONS,
  }),
  mk("mizo-magnum-7-step", "Mizu Ladder Magnum 7 Step Ladder", "aluminium-ladders", 8750, magnumImg, {
    shortDescription:
      "The matte-black finish version of our flagship aluminium ladder — same heavy-duty build, bolder look.",
    features: ALUMINIUM_FEATURES,
    specs: ladderSpecs(
      "LD MG-07",
      7,
      "6' 10\" Feet",
      "4' 10\" Feet",
      "Anodised aluminium (matte black finish)",
    ),
    applications: APPLICATIONS,
  }),
  mk("mizo-magnum-8-step", "Mizu Ladder Magnum 8 Step Ladder", "aluminium-ladders", 10000, magnumImg, {
    shortDescription:
      "The matte-black finish version of our flagship aluminium ladder — same heavy-duty build, bolder look.",
    features: ALUMINIUM_FEATURES,
    specs: ladderSpecs(
      "LD MG-08",
      8,
      "7' 6\" Feet",
      "5' 7\" Feet",
      "Anodised aluminium (matte black finish)",
    ),
    applications: APPLICATIONS,
  }),
  mk("mizo-magnum-9-step", "Mizu Ladder Magnum 9 Step Ladder", "aluminium-ladders", 11250, magnumImg, {
    shortDescription:
      "The matte-black finish version of our flagship aluminium ladder — same heavy-duty build, bolder look.",
    features: ALUMINIUM_FEATURES,
    specs: ladderSpecs(
      "LD MG-09",
      9,
      "8' 5\" Feet",
      "6' 4\" Feet",
      "Anodised aluminium (matte black finish)",
    ),
    applications: APPLICATIONS,
  }),
  mk("mizo-magnum-10-step", "Mizu Ladder Magnum 10 Step Ladder", "aluminium-ladders", 12500, magnumImg, {
    shortDescription:
      "The matte-black finish version of our flagship aluminium ladder — same heavy-duty build, bolder look.",
    features: ALUMINIUM_FEATURES,
    specs: ladderSpecs(
      "LD MG-10",
      10,
      "9' 1\" Feet",
      "7' 1\" Feet",
      "Anodised aluminium (matte black finish)",
    ),
    applications: APPLICATIONS,
  }),

  // Kitchen Ladders
  mk(
    "mizo-mini-pluto-3-step",
    "Mizu Ladder Mini Pluto 3 Step Kitchen Ladder",
    "kitchen-ladders",
    3750,
    miniPlutoImg,
    {
      badges: ["Popular choice", "EN 131 design standard"],
      shortDescription:
        "A compact 3-step aluminium kitchen ladder styled for stability, sized to live beside your kitchen counter.",
      features: KITCHEN_FEATURES,
      specs: [
        { label: "Cat. No.", value: "LD MPL-03" },
        { label: "Ladder", value: "3 Step" },
        { label: "Ladder height", value: "3' 11\" Feet" },
        { label: "Platform height", value: "2' Feet" },
        { label: "Material / finish", value: "Anodised aluminium (natural silver finish)" },
        { label: "Fabrication", value: "Double strength riveted" },
      ],
      applications: KITCHEN_APPLICATIONS,
    },
  ),
  mk(
    "mizo-mini-magnum-3-step",
    "Mizu Ladder Mini Magnum 3 Step Kitchen Ladder",
    "kitchen-ladders",
    4050,
    miniMagnumImg,
    {
      shortDescription:
        "The black-finish version of our kitchen ladder — same compact 3-step footprint with a bolder look.",
      features: KITCHEN_FEATURES,
      specs: [
        { label: "Cat. No.", value: "LD MMG-03" },
        { label: "Ladder", value: "3 Step" },
        { label: "Ladder height", value: "3' 11\" Feet" },
        { label: "Platform height", value: "2' Feet" },
        { label: "Material / finish", value: "Anodised aluminium (matte black finish)" },
        { label: "Fabrication", value: "Double strength riveted" },
      ],
      applications: KITCHEN_APPLICATIONS,
    },
  ),

  // Hybrid Ladders — PVC Coated
  mk("mizo-pvc-4-step", "Mizu Ladder PVC Coated 4 Step Hybrid Ladder", "hybrid-ladders", 3840, pvcImg, {
    shortDescription:
      "A heavy-duty steel-frame ladder with a rust-proof PVC coating for lasting durability.",
    features: HYBRID_FEATURES,
    specs: ladderSpecs("LD PVC-04", 4, "4' 8\" Feet", "2' 8\" Feet", "Steel frame, PVC coated"),
    applications: APPLICATIONS,
  }),
  mk("mizo-pvc-5-step", "Mizu Ladder PVC Coated 5 Step Hybrid Ladder", "hybrid-ladders", 4800, pvcImg, {
    shortDescription:
      "A heavy-duty steel-frame ladder with a rust-proof PVC coating for lasting durability.",
    features: HYBRID_FEATURES,
    specs: ladderSpecs("LD PVC-05", 5, "5' 5\" Feet", "3' 5\" Feet", "Steel frame, PVC coated"),
    applications: APPLICATIONS,
  }),
  mk("mizo-pvc-6-step", "Mizu Ladder PVC Coated 6 Step Hybrid Ladder", "hybrid-ladders", 5760, pvcImg, {
    badges: ["Popular choice", "EN 131 design standard", "Load tested to 400 kg"],
    shortDescription:
      "A heavy-duty steel-frame ladder with a rust-proof PVC coating for lasting durability.",
    features: HYBRID_FEATURES,
    specs: ladderSpecs("LD PVC-06", 6, "6' 1\" Feet", "4' 2\" Feet", "Steel frame, PVC coated"),
    applications: APPLICATIONS,
  }),
  mk("mizo-pvc-7-step", "Mizu Ladder PVC Coated 7 Step Hybrid Ladder", "hybrid-ladders", 6720, pvcImg, {
    shortDescription:
      "A heavy-duty steel-frame ladder with a rust-proof PVC coating for lasting durability.",
    features: HYBRID_FEATURES,
    specs: ladderSpecs("LD PVC-07", 7, "6' 10\" Feet", "4' 10\" Feet", "Steel frame, PVC coated"),
    applications: APPLICATIONS,
  }),
  mk("mizo-pvc-8-step", "Mizu Ladder PVC Coated 8 Step Hybrid Ladder", "hybrid-ladders", 7680, pvcImg, {
    shortDescription:
      "A heavy-duty steel-frame ladder with a rust-proof PVC coating for lasting durability.",
    features: HYBRID_FEATURES,
    specs: ladderSpecs("LD PVC-08", 8, "7' 6\" Feet", "5' 7\" Feet", "Steel frame, PVC coated"),
    applications: APPLICATIONS,
  }),
  mk("mizo-pvc-9-step", "Mizu Ladder PVC Coated 9 Step Hybrid Ladder", "hybrid-ladders", 8640, pvcImg, {
    shortDescription:
      "A heavy-duty steel-frame ladder with a rust-proof PVC coating for lasting durability.",
    features: HYBRID_FEATURES,
    specs: ladderSpecs("LD PVC-09", 9, "8' 5\" Feet", "6' 4\" Feet", "Steel frame, PVC coated"),
    applications: APPLICATIONS,
  }),
  mk("mizo-pvc-10-step", "Mizu Ladder PVC Coated 10 Step Hybrid Ladder", "hybrid-ladders", 9600, pvcImg, {
    shortDescription:
      "A heavy-duty steel-frame ladder with a rust-proof PVC coating for lasting durability.",
    features: HYBRID_FEATURES,
    specs: ladderSpecs("LD PVC-10", 10, "9' 1\" Feet", "7' 1\" Feet", "Steel frame, PVC coated"),
    applications: APPLICATIONS,
  }),

  // Hybrid Ladders — Powder Coated
  mk(
    "mizo-powder-4-step",
    "Mizu Ladder Powder Coated 4 Step Hybrid Ladder",
    "hybrid-ladders",
    4120,
    powderImg,
    {
      shortDescription:
        "A heavy-duty steel-frame ladder finished with a rust-proof powder coat for a smooth, durable surface.",
      features: HYBRID_FEATURES,
      specs: ladderSpecs("LD PC-04", 4, "4' 8\" Feet", "2' 8\" Feet", "Steel frame, powder coated"),
      applications: APPLICATIONS,
    },
  ),
  mk(
    "mizo-powder-5-step",
    "Mizu Ladder Powder Coated 5 Step Hybrid Ladder",
    "hybrid-ladders",
    5150,
    powderImg,
    {
      shortDescription:
        "A heavy-duty steel-frame ladder finished with a rust-proof powder coat for a smooth, durable surface.",
      features: HYBRID_FEATURES,
      specs: ladderSpecs("LD PC-05", 5, "5' 5\" Feet", "3' 5\" Feet", "Steel frame, powder coated"),
      applications: APPLICATIONS,
    },
  ),
  mk(
    "mizo-powder-6-step",
    "Mizu Ladder Powder Coated 6 Step Hybrid Ladder",
    "hybrid-ladders",
    6180,
    powderImg,
    {
      shortDescription:
        "A heavy-duty steel-frame ladder finished with a rust-proof powder coat for a smooth, durable surface.",
      features: HYBRID_FEATURES,
      specs: ladderSpecs("LD PC-06", 6, "6' 1\" Feet", "4' 2\" Feet", "Steel frame, powder coated"),
      applications: APPLICATIONS,
    },
  ),
  mk(
    "mizo-powder-7-step",
    "Mizu Ladder Powder Coated 7 Step Hybrid Ladder",
    "hybrid-ladders",
    7210,
    powderImg,
    {
      shortDescription:
        "A heavy-duty steel-frame ladder finished with a rust-proof powder coat for a smooth, durable surface.",
      features: HYBRID_FEATURES,
      specs: ladderSpecs(
        "LD PC-07",
        7,
        "6' 10\" Feet",
        "4' 10\" Feet",
        "Steel frame, powder coated",
      ),
      applications: APPLICATIONS,
    },
  ),
  mk(
    "mizo-powder-8-step",
    "Mizu Ladder Powder Coated 8 Step Hybrid Ladder",
    "hybrid-ladders",
    8240,
    powderImg,
    {
      shortDescription:
        "A heavy-duty steel-frame ladder finished with a rust-proof powder coat for a smooth, durable surface.",
      features: HYBRID_FEATURES,
      specs: ladderSpecs("LD PC-08", 8, "7' 6\" Feet", "5' 7\" Feet", "Steel frame, powder coated"),
      applications: APPLICATIONS,
    },
  ),
  mk(
    "mizo-powder-9-step",
    "Mizu Ladder Powder Coated 9 Step Hybrid Ladder",
    "hybrid-ladders",
    9270,
    powderImg,
    {
      shortDescription:
        "A heavy-duty steel-frame ladder finished with a rust-proof powder coat for a smooth, durable surface.",
      features: HYBRID_FEATURES,
      specs: ladderSpecs("LD PC-09", 9, "8' 5\" Feet", "6' 4\" Feet", "Steel frame, powder coated"),
      applications: APPLICATIONS,
    },
  ),
  mk(
    "mizo-powder-10-step",
    "Mizu Ladder Powder Coated 10 Step Hybrid Ladder",
    "hybrid-ladders",
    10300,
    powderImg,
    {
      shortDescription:
        "A heavy-duty steel-frame ladder finished with a rust-proof powder coat for a smooth, durable surface.",
      features: HYBRID_FEATURES,
      specs: ladderSpecs(
        "LD PC-10",
        10,
        "9' 1\" Feet",
        "7' 1\" Feet",
        "Steel frame, powder coated",
      ),
      applications: APPLICATIONS,
    },
  ),

  // Railing Ladder
  mk("mizo-railing-4-step", "Mizu Ladder Railing 4 Step Ladder", "railing-ladders", 5000, rail4StepA, {
    gallery: [rail4StepA, rail4StepB, railAngle1],
    shortDescription:
      "An extruded aluminium ladder with integrated safety railings on both sides for secure climbing at height.",
    features: RAILING_FEATURES,
    specs: ladderSpecs(
      "LD WR-04",
      4,
      "4' 8\" Feet",
      "2' 8\" Feet",
      "Heavy duty extruded aluminium with integrated safety railings",
    ),
    applications: [
      "Warehouse picking",
      "Facility maintenance",
      "Library & archive",
      "Extended overhead work",
    ],
  }),
  mk("mizo-railing-5-step", "Mizu Ladder Railing 5 Step Ladder", "railing-ladders", 6250, rail5StepA, {
    gallery: [rail5StepA, rail5StepB, railAngle2],
    shortDescription:
      "An extruded aluminium ladder with integrated safety railings on both sides for secure climbing at height.",
    features: RAILING_FEATURES,
    specs: ladderSpecs(
      "LD WR-05",
      5,
      "5' 5\" Feet",
      "3' 5\" Feet",
      "Heavy duty extruded aluminium with integrated safety railings",
    ),
    applications: [
      "Warehouse picking",
      "Facility maintenance",
      "Library & archive",
      "Extended overhead work",
    ],
  }),
  mk("mizo-railing-6-step", "Mizu Ladder Railing 6 Step Ladder", "railing-ladders", 7500, rail6StepA, {
    gallery: [rail6StepA, rail6StepB, railAngle1],
    badges: ["Popular choice", "EN 131 design standard", "Load tested to 400 kg"],
    shortDescription:
      "An extruded aluminium ladder with integrated safety railings on both sides for secure climbing at height.",
    features: RAILING_FEATURES,
    specs: ladderSpecs(
      "LD WR-06",
      6,
      "6' 1\" Feet",
      "4' 2\" Feet",
      "Heavy duty extruded aluminium with integrated safety railings",
    ),
    applications: [
      "Warehouse picking",
      "Facility maintenance",
      "Library & archive",
      "Extended overhead work",
    ],
  }),
  mk("mizo-railing-7-step", "Mizu Ladder Railing 7 Step Ladder", "railing-ladders", 8750, rail7StepA, {
    gallery: [rail7StepA, rail7StepB, railAngle2],
    shortDescription:
      "An extruded aluminium ladder with integrated safety railings on both sides for secure climbing at height.",
    features: RAILING_FEATURES,
    specs: ladderSpecs(
      "LD WR-07",
      7,
      "6' 10\" Feet",
      "4' 10\" Feet",
      "Heavy duty extruded aluminium with integrated safety railings",
    ),
    applications: [
      "Warehouse picking",
      "Facility maintenance",
      "Library & archive",
      "Extended overhead work",
    ],
  }),
  mk("mizo-railing-8-step", "Mizu Ladder Railing 8 Step Ladder", "railing-ladders", 10000, rail8StepA, {
    gallery: [rail8StepA, rail8StepB, railAngle1],
    shortDescription:
      "An extruded aluminium ladder with integrated safety railings on both sides for secure climbing at height.",
    features: RAILING_FEATURES,
    specs: ladderSpecs(
      "LD WR-08",
      8,
      "7' 6\" Feet",
      "5' 7\" Feet",
      "Heavy duty extruded aluminium with integrated safety railings",
    ),
    applications: [
      "Warehouse picking",
      "Facility maintenance",
      "Library & archive",
      "Extended overhead work",
    ],
  }),
  mk("mizo-railing-9-step", "Mizu Ladder Railing 9 Step Ladder", "railing-ladders", 11250, railingImg, {
    shortDescription:
      "An extruded aluminium ladder with integrated safety railings on both sides for secure climbing at height.",
    features: RAILING_FEATURES,
    specs: ladderSpecs(
      "LD WR-09",
      9,
      "8' 5\" Feet",
      "6' 4\" Feet",
      "Heavy duty extruded aluminium with integrated safety railings",
    ),
    applications: [
      "Warehouse picking",
      "Facility maintenance",
      "Library & archive",
      "Extended overhead work",
    ],
  }),
  mk("mizo-railing-10-step", "Mizu Ladder Railing 10 Step Ladder", "railing-ladders", 12500, railingImg, {
    shortDescription:
      "An extruded aluminium ladder with integrated safety railings on both sides for secure climbing at height.",
    features: RAILING_FEATURES,
    specs: ladderSpecs(
      "LD WR-10",
      10,
      "9' 1\" Feet",
      "7' 1\" Feet",
      "Heavy duty extruded aluminium with integrated safety railings",
    ),
    applications: [
      "Warehouse picking",
      "Facility maintenance",
      "Library & archive",
      "Extended overhead work",
    ],
  }),

  // Iron Boards
  mk("mizo-iron-board-15-inch", "Mizu Ladder Iron Board 15 Inch", "iron-board", 2999, ironBoardImg, {
    badges: ["Popular choice"],
    shortDescription:
      "A height-adjustable iron board with a heat-reflective cover and a locking scissor base.",
    features: IRONBOARD_FEATURES,
    specs: [
      { label: "Cat. No.", value: "IB-101" },
      { label: "Size", value: "15 Inch (381 mm)" },
      { label: "Cover", value: "Heat-reflective" },
      { label: "Frame", value: "Steel scissor base with leg lock" },
    ],
    applications: IRONBOARD_APPLICATIONS,
  }),
  mk("mizo-iron-board-18-inch", "Mizu Ladder Iron Board 18 Inch", "iron-board", 3999, ironBoardImg, {
    shortDescription: "The wider 18 inch board for larger garments and faster ironing runs.",
    features: IRONBOARD_FEATURES,
    specs: [
      { label: "Cat. No.", value: "IB-201" },
      { label: "Size", value: "18 Inch (458 mm)" },
      { label: "Cover", value: "Heat-reflective" },
      { label: "Frame", value: "Steel scissor base with leg lock" },
    ],
    applications: IRONBOARD_APPLICATIONS,
  }),

  // Upcoming products
  mk(
    "mizo-steel-ladder-preview",
    "Mizu Ladder Steel Ladder (Coming Soon)",
    "steel-ladders",
    0,
    steelLadderImg,
    {
      comingSoon: true,
      badges: ["Coming soon"],
      shortDescription:
        "A steel step ladder in development, shown in our latest catalogue as an upcoming product.",
      features: [
        "Steel frame construction",
        "Featured in the current Mizu Ladder catalogue as an upcoming product",
      ],
      applications: ["Home use", "Light workshop use"],
    },
  ),
  mk(
    "mizo-cloth-stand-preview",
    "Mizu Ladder Cloth Stand (Coming Soon)",
    "cloth-stands",
    0,
    clothStandMiniImg,
    {
      comingSoon: true,
      badges: ["Coming soon"],
      shortDescription:
        "A compact foldable cloth drying stand in development, shown in our latest catalogue as an upcoming product.",
      features: ["Foldable frame", "Featured in the current Mizu Ladder catalogue as an upcoming product"],
      applications: ["Apartments", "Balconies"],
    },
  ),
  mk(
    "mizo-cloth-stand-tower-preview",
    "Mizu Ladder Cloth Stand Tower (Coming Soon)",
    "cloth-stands",
    0,
    clothStandTowerImg,
    {
      comingSoon: true,
      badges: ["Coming soon"],
      shortDescription:
        "A multi-tier cloth drying tower with castor wheels, in development and shown in our latest catalogue as an upcoming product.",
      features: [
        "Multi-tier frame",
        "Castor wheels",
        "Featured in the current Mizu Ladder catalogue as an upcoming product",
      ],
      applications: ["Apartments", "Service laundry"],
    },
  ),
];

export const heroSlides = [
  {
    image: heroBanner1,
    alt: "Built higher, built safer — the Mizu Ladder step ladder in a modern living room",
    bg: "#161513",
  },
  {
    image: heroBanner2,
    alt: "Reach higher, work safer — a Mizu Ladder in use for outdoor window cleaning at height",
    bg: "#bfe3f7",
  },
  {
    image: heroBanner3,
    alt: "A woman safely using a Mizu Ladder step ladder at home to hang a picture frame",
    bg: "#f2e9e0",
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsByCategory = (slug: string) => products.filter((p) => p.category === slug);
export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
