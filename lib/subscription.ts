import { Plan } from "@prisma/client";

type UserForSubscription = {
  plan: Plan;
  trialEndsAt: Date | null;
  stripeCurrentPeriodEnd: Date | null;
  stripeSubscriptionId: string | null;
};

export function isTrialActive(user: UserForSubscription): boolean {
  return (
    user.plan === "TRIAL" &&
    user.trialEndsAt !== null &&
    user.trialEndsAt > new Date()
  );
}

export function isSubscribed(user: UserForSubscription): boolean {
  return (
    user.plan === "PRO" &&
    user.stripeCurrentPeriodEnd !== null &&
    user.stripeCurrentPeriodEnd > new Date()
  );
}

export function hasAccess(user: UserForSubscription): boolean {
  return isTrialActive(user) || isSubscribed(user);
}

export function daysLeftInTrial(user: UserForSubscription): number {
  if (!user.trialEndsAt) return 0;
  const diff = user.trialEndsAt.getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

// ─── Limites por plano ───────────────────────────────────────────

export const PLAN_LIMITS = {
  FREE: {
    mudancasAtivas: 1,
    itensNoCanvas: 15,
    cotacoesPorMudanca: 3,
    filtrosAvancados: false,
  },
  TRIAL: {
    mudancasAtivas: Infinity,
    itensNoCanvas: Infinity,
    cotacoesPorMudanca: Infinity,
    filtrosAvancados: true,
  },
  PRO: {
    mudancasAtivas: Infinity,
    itensNoCanvas: Infinity,
    cotacoesPorMudanca: Infinity,
    filtrosAvancados: true,
  },
} as const;

export type PlanLimit = keyof (typeof PLAN_LIMITS)["FREE"];

export function checkUsageLimit(
  user: UserForSubscription,
  resource: PlanLimit,
  currentUsage: number
): { allowed: boolean; limit: number | boolean } {
  const plan = hasAccess(user) ? user.plan : "FREE";
  const limits = PLAN_LIMITS[plan];
  const limit = limits[resource];

  if (typeof limit === "boolean") {
    return { allowed: limit, limit };
  }

  return {
    allowed: currentUsage < (limit as number),
    limit: limit as number,
  };
}
