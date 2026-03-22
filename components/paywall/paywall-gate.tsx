"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface PaywallGateProps {
  children: React.ReactNode;
  feature: string;
  plan?: "FREE" | "TRIAL" | "PRO";
  isBlocked: boolean;
}

export function PaywallGate({ children, feature, plan: _plan, isBlocked }: PaywallGateProps) {
  const router = useRouter();

  if (!isBlocked) {
    return <>{children}</>;
  }

  return (
    <Card className="flex flex-col items-center justify-center p-8 text-center min-h-[200px]">
      <CardHeader className="items-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted">
          <Lock className="h-7 w-7 text-muted-foreground" />
        </div>
        <CardTitle className="text-lg">Recurso disponível no plano PRO</CardTitle>
        <CardDescription>
          {feature} está disponível apenas para assinantes PRO.
          Faça upgrade para desbloquear todos os recursos.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button
          variant="accent"
          onClick={() => router.push("/settings/billing")}
        >
          Fazer upgrade — R$ 29,90/mês
        </Button>
      </CardContent>
    </Card>
  );
}
