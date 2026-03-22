import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BillingActions } from "./billing-actions";

export default async function BillingPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: {
      plan: true,
      trialEndsAt: true,
      stripeCurrentPeriodEnd: true,
      stripeCustomerId: true,
    },
  });

  if (!user) redirect("/login");

  const daysLeft = user.trialEndsAt
    ? Math.max(0, Math.ceil((user.trialEndsAt.getTime() - Date.now()) / (1000 * 60 * 60 * 24)))
    : 0;

  const renewalDate = user.stripeCurrentPeriodEnd
    ? new Intl.DateTimeFormat("pt-BR", { dateStyle: "long" }).format(user.stripeCurrentPeriodEnd)
    : null;

  return (
    <div className="mx-auto max-w-2xl space-y-8 py-8 px-4">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Faturamento</h1>
        <p className="text-muted-foreground mt-1">Gerencie seu plano e assinatura</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Plano atual</CardTitle>
            <Badge
              variant={
                user.plan === "PRO"
                  ? "default"
                  : user.plan === "TRIAL"
                  ? "warning"
                  : "secondary"
              }
            >
              {user.plan}
            </Badge>
          </div>
          <CardDescription>
            {user.plan === "FREE" && "Acesso limitado a 1 mudança, 15 itens e 3 cotações."}
            {user.plan === "TRIAL" && `Seu trial expira em ${daysLeft} dias. Tudo ilimitado durante o trial.`}
            {user.plan === "PRO" && renewalDate && `Sua assinatura renova em ${renewalDate}.`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <BillingActions
            plan={user.plan}
            daysLeft={daysLeft}
            hasStripeCustomer={!!user.stripeCustomerId}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Plano PRO — R$ 29,90/mês</CardTitle>
          <CardDescription>Tudo ilimitado para suas mudanças</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>✓ Mudanças ilimitadas</li>
            <li>✓ Itens ilimitados no canvas</li>
            <li>✓ Cotações ilimitadas</li>
            <li>✓ Filtros avançados de cotações</li>
            <li>✓ Exportação de lista de itens</li>
            <li>✓ Suporte prioritário</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
