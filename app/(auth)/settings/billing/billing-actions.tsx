"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

interface BillingActionsProps {
  plan: "FREE" | "TRIAL" | "PRO";
  daysLeft: number;
  hasStripeCustomer: boolean;
}

export function BillingActions({ plan, daysLeft: _daysLeft, hasStripeCustomer }: BillingActionsProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleCheckout() {
    setLoading(true);
    try {
      const res = await fetch("/api/stripe/checkout", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        router.push(data.url);
      }
    } finally {
      setLoading(false);
    }
  }

  async function handlePortal() {
    setLoading(true);
    try {
      const res = await fetch("/api/stripe/portal", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        router.push(data.url);
      }
    } finally {
      setLoading(false);
    }
  }

  if (plan === "PRO") {
    return (
      <Button onClick={handlePortal} disabled={loading} variant="outline">
        {loading ? "Carregando..." : "Gerenciar assinatura"}
      </Button>
    );
  }

  if (plan === "TRIAL") {
    return (
      <Button onClick={handleCheckout} disabled={loading} variant="accent">
        {loading ? "Carregando..." : "Upgrade para PRO — R$ 29,90/mês"}
      </Button>
    );
  }

  return (
    <div className="flex gap-3">
      {hasStripeCustomer ? (
        <Button onClick={handleCheckout} disabled={loading} variant="default">
          {loading ? "Carregando..." : "Assinar agora — R$ 29,90/mês"}
        </Button>
      ) : (
        <>
          <Button onClick={handleCheckout} disabled={loading} variant="accent">
            {loading ? "Carregando..." : "Iniciar Trial de 14 dias"}
          </Button>
          <Button onClick={handleCheckout} disabled={loading} variant="default">
            {loading ? "Carregando..." : "Assinar agora — R$ 29,90/mês"}
          </Button>
        </>
      )}
    </div>
  );
}
