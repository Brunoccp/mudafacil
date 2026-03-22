"use client";

import Link from "next/link";
import { AlertTriangle } from "lucide-react";

interface TrialBannerProps {
  daysLeft: number;
  plan: string;
}

export function TrialBanner({ daysLeft, plan }: TrialBannerProps) {
  if (plan === "PRO") return null;

  return (
    <div className="flex items-center justify-center gap-3 bg-accent/10 border-b border-accent/20 px-4 py-2 text-sm text-accent">
      <AlertTriangle className="h-4 w-4 shrink-0" />
      <span>
        Seu trial gratuito expira em <strong>{daysLeft} dias</strong>.
      </span>
      <Link
        href="/settings/billing"
        className="font-semibold underline underline-offset-2 hover:opacity-80"
      >
        Fazer upgrade
      </Link>
    </div>
  );
}
