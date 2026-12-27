export type LifeStage = "student" | "first_job" | "early_career";
export type CityTier = "tier1" | "tier2" | "tier3";
export type DependentKey = "parents" | "siblings" | "spouse";

export interface SimulatorInputs {
  name: string;
  lifeStage: LifeStage;
  age: number;
  cityTier: CityTier;
  dependents: DependentKey[];
  monthlyFamilyNeed: number; // Rs per month
  educationLoan: number; // Rs total
  otherEmi: number; // Rs total outstanding
  plannedGoals: number; // Rs (marriage, home deposit, sibling college)
  existingCover: number; // Rs existing life cover (employer or personal)
  existingSavings: number; // Rs liquid emergency savings
  incomeStopped: boolean; // Step 4 toggle: "If my income stopped for 5 years"
}

export interface CoverTier {
  id: "seed" | "steady" | "anchor";
  name: string;
  subtitle: string;
  monthlyPremium: number; // Illustrative Rs/month
  coverAmount: number; // Illustrative Rs sum assured
  plainSummary: string;
  growthLine: string;
  highlights: string[];
  accentBg: string;
  accentTag: string;
  recommended?: boolean;
}

export interface LifeEventItem {
  id: string;
  title: string;
  ageHint: string;
  description: string;
  coverIncrease: number; // Rs added
  premiumIncrease: number; // Rs/month added
  status: "ready" | "upcoming" | "completed";
}

export interface ScoreTask {
  id: string;
  title: string;
  detail: string;
  points: number;
  completed: boolean;
}

export interface RunwayPoint {
  month: number;
  label: string;
  withKavach: number; // lakh remaining or funded
  withoutCover: number; // lakh remaining
  essentialNeed: number; // lakh cumulative need
}

export const DEFAULT_SIMULATOR_INPUTS: SimulatorInputs = {
  name: "Aarav",
  lifeStage: "first_job",
  age: 24,
  cityTier: "tier1",
  dependents: ["parents"],
  monthlyFamilyNeed: 28000,
  educationLoan: 600000,
  otherEmi: 250000,
  plannedGoals: 800000,
  existingCover: 500000,
  existingSavings: 180000,
  incomeStopped: true,
};

export const COVER_TIERS: CoverTier[] = [
  {
    id: "seed",
    name: "Starter",
    subtitle: "For students & internships",
    monthlyPremium: 99,
    coverAmount: 1000000, // 10 lakh
    plainSummary: "Covers an education loan and gives your family about two years of breathing room.",
    growthLine: "Rises to 25 lakh when you log your first full-time salary.",
    highlights: [
      "10 lakh illustrative life cover",
      "No medical paperwork to start",
      "One-tap step-up at first job",
    ],
    accentBg: "bg-[#F4EFE6]",
    accentTag: "bg-[#DCE7DE] text-[#23302B]",
  },
  {
    id: "steady",
    name: "Steady",
    subtitle: "Most picked by first-time earners",
    monthlyPremium: 149,
    coverAmount: 2500000, // 25 lakh
    plainSummary: "Covers household bills for parents, clears typical starter loans, and keeps plans steady.",
    growthLine: "Grows automatically at marriage, home loan, or salary milestones.",
    highlights: [
      "25 lakh illustrative life cover",
      "Shared calm view for parents",
      "Pause or adjust any month",
    ],
    accentBg: "bg-[#E8EFF4]",
    accentTag: "bg-[#F1E3B8] text-[#23302B]",
    recommended: true,
  },
  {
    id: "anchor",
    name: "Anchor",
    subtitle: "For early-career breadwinners",
    monthlyPremium: 249,
    coverAmount: 5000000, // 50 lakh
    plainSummary: "Full five-year family runway plus education debt and upcoming family milestones.",
    growthLine: "Steps up to 1 crore as your household grows, without starting over.",
    highlights: [
      "50 lakh illustrative life cover",
      "Full EMI and dependent buffer",
      "Priority claims guidance for family",
    ],
    accentBg: "bg-[#F6E9E4]",
    accentTag: "bg-[#EBCFC6] text-[#23302B]",
  },
];

export const INITIAL_LIFE_EVENTS: LifeEventItem[] = [
  {
    id: "first_salary",
    title: "First full-time salary",
    ageHint: "Now · Age 24",
    description: "You moved from campus allowances to a monthly paycheck in Bengaluru. Step up your cover so parents are shielded for five full years.",
    coverIncrease: 1500000,
    premiumIncrease: 60,
    status: "ready",
  },
  {
    id: "education_loan",
    title: "New loan or vehicle EMI",
    ageHint: "Next · 12–18 months",
    description: "When a co-signed loan begins, Kavach matches the outstanding balance automatically on your approval.",
    coverIncrease: 1000000,
    premiumIncrease: 45,
    status: "upcoming",
  },
  {
    id: "marriage",
    title: "Marriage & shared home",
    ageHint: "Planned · Age 28",
    description: "Combine monthly commitments with a spouse and add joint protection without hunting for a new policy.",
    coverIncrease: 2500000,
    premiumIncrease: 110,
    status: "upcoming",
  },
  {
    id: "new_child",
    title: "Welcoming a child",
    ageHint: "Future · Age 30+",
    description: "Raise the safety net to cover school years, household expenses, and long-term care.",
    coverIncrease: 5000000,
    premiumIncrease: 210,
    status: "upcoming",
  },
];

export const INITIAL_SCORE_TASKS: ScoreTask[] = [
  {
    id: "nominee",
    title: "Add a nominee",
    detail: "Choose who receives support smoothly. You can split shares between parents.",
    points: 8,
    completed: false,
  },
  {
    id: "kyc",
    title: "Complete light KYC",
    detail: "Confirm identity in two minutes so your family never faces delays later.",
    points: 7,
    completed: false,
  },
  {
    id: "invite_parents",
    title: "Invite parents to shared view",
    detail: "Share a calm Hindi or English summary with no clutter or scary numbers.",
    points: 6,
    completed: false,
  },
];

export function computeProtection(
  inputs: SimulatorInputs,
  activeCoverAdded = 0,
  taskBonusPoints = 0
) {
  const dependentCount = Math.max(inputs.dependents.length, 0);
  const dependentFactor = dependentCount === 0 ? 0.45 : dependentCount === 1 ? 1 : dependentCount === 2 ? 1.25 : 1.45;
  const yearsHorizon = inputs.incomeStopped ? 5 : 3;
  const incomeNeed = inputs.monthlyFamilyNeed * 12 * yearsHorizon * dependentFactor;
  const debtAndGoals = inputs.educationLoan + inputs.otherEmi + inputs.plannedGoals * 0.65;
  const recommendedCover = Math.round((incomeNeed + debtAndGoals) / 100000) * 100000;

  const totalCurrentProtection = inputs.existingCover + inputs.existingSavings + activeCoverAdded;
  const rawGap = Math.max(0, recommendedCover - totalCurrentProtection);
  const roundedGap = Math.round(rawGap / 50000) * 50000;

  const coverageRatio = recommendedCover > 0 ? totalCurrentProtection / recommendedCover : 1;
  // Base heuristic score: calm, believable 18..96 range matching "34 -> 61" style progression
  const baseScore = Math.min(82, Math.max(18, Math.round(coverageRatio * 74 + (inputs.existingSavings >= 150000 ? 6 : 2))));
  const protectionScore = Math.min(96, baseScore + taskBonusPoints);

  // Determine recommended starter tier based on gap
  let recommendedTierId: CoverTier["id"] = "steady";
  if (inputs.lifeStage === "student" && roundedGap <= 1800000) {
    recommendedTierId = "seed";
  } else if (roundedGap >= 3800000 || inputs.dependents.length >= 2) {
    recommendedTierId = "anchor";
  }

  // Monthly runway over 60 months (5 years) in Rs lakh
  const monthlyBurn = Math.max(15000, inputs.monthlyFamilyNeed);
  const startWithout = Math.max(0, inputs.existingSavings + inputs.existingCover * 0.2);
  const startWith = startWithout + Math.max(activeCoverAdded, COVER_TIERS.find((t) => t.id === recommendedTierId)?.coverAmount ?? 2500000);

  const monthsWithBuffer = Math.round(startWith / monthlyBurn);
  const monthsWithoutBuffer = Math.round(startWithout / monthlyBurn);

  const runway: RunwayPoint[] = [];
  const checkpoints = [0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60];
  for (const m of checkpoints) {
    const spent = monthlyBurn * m;
    const remWithout = Math.max(0, startWithout - spent);
    const remWith = Math.max(0, startWith - spent);
    runway.push({
      month: m,
      label: m === 0 ? "Now" : `${m}m`,
      withoutCover: Number((remWithout / 100000).toFixed(1)),
      withKavach: Number((remWith / 100000).toFixed(1)),
      essentialNeed: Number((spent / 100000).toFixed(1)),
    });
  }

  return {
    recommendedCover,
    totalCurrentProtection,
    gap: roundedGap,
    protectionScore,
    recommendedTierId,
    monthsWithoutBuffer,
    monthsWithBuffer: Math.min(120, monthsWithBuffer),
    monthlyBurn,
    runway,
  };
}
