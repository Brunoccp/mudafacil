import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Package, Truck, FileText, Plus, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrialBanner } from "@/components/layout/trial-banner";

const STATUS_LABELS: Record<string, string> = {
  RASCUNHO: "Rascunho",
  AGUARDANDO_COTACOES: "Aguardando cotações",
  COTACOES_RECEBIDAS: "Cotações recebidas",
  CONFIRMADA: "Confirmada",
  CONCLUIDA: "Concluída",
};

const STATUS_VARIANTS: Record<string, "default" | "secondary" | "warning" | "success" | "outline"> = {
  RASCUNHO: "secondary",
  AGUARDANDO_COTACOES: "warning",
  COTACOES_RECEBIDAS: "default",
  CONFIRMADA: "success",
  CONCLUIDA: "outline",
};

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: { plan: true, trialEndsAt: true, name: true },
  });

  const mudancas = await db.mudanca.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 5,
    include: { _count: { select: { cotacoes: true } } },
  });

  const totalMudancas = await db.mudanca.count({
    where: { userId: session.user.id },
  });

  const mudancaAtiva = await db.mudanca.findFirst({
    where: { userId: session.user.id, status: { not: "CONCLUIDA" } },
  });

  const totalCotacoes = await db.cotacao.count({
    where: { mudanca: { userId: session.user.id } },
  });

  const daysLeft = user?.trialEndsAt
    ? Math.max(0, Math.ceil((user.trialEndsAt.getTime() - Date.now()) / (1000 * 60 * 60 * 24)))
    : 0;

  const firstName = (user?.name ?? session.user.email ?? "").split(" ")[0];

  return (
    <div className="flex flex-col gap-0">
      {user?.plan === "TRIAL" && (
        <TrialBanner daysLeft={daysLeft} plan={user.plan} />
      )}

      <div className="p-6 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Olá, {firstName}! 👋
            </h1>
            <p className="text-muted-foreground mt-0.5">
              Aqui está o resumo das suas mudanças.
            </p>
          </div>
          <Button asChild variant="default">
            <Link href="/dashboard/nova-mudanca">
              <Plus className="h-4 w-4" />
              Nova Mudança
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2">
                <Package className="h-4 w-4" />
                Total de mudanças
              </CardDescription>
              <CardTitle className="text-3xl">{totalMudancas}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2">
                <Truck className="h-4 w-4" />
                Mudança ativa
              </CardDescription>
              <CardTitle className="text-lg truncate">
                {mudancaAtiva
                  ? mudancaAtiva.enderecoDestino
                  : "Nenhuma"}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Cotações recebidas
              </CardDescription>
              <CardTitle className="text-3xl">{totalCotacoes}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Recent mudancas */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Mudanças recentes</h2>
            <Link href="/dashboard/mudancas" className="text-sm text-primary hover:underline flex items-center gap-1">
              Ver todas <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          {mudancas.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12 text-center gap-4">
                <Package className="h-12 w-12 text-muted-foreground/40" />
                <div>
                  <p className="font-medium text-foreground">Nenhuma mudança ainda</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Crie sua primeira mudança para começar a organizar.
                  </p>
                </div>
                <Button asChild>
                  <Link href="/dashboard/nova-mudanca">
                    <Plus className="h-4 w-4" />
                    Criar primeira mudança
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-2">
              {mudancas.map((mudanca) => (
                <Link key={mudanca.id} href={`/dashboard/mudancas/${mudanca.id}`}>
                  <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="flex items-center justify-between p-4">
                      <div className="min-w-0">
                        <p className="font-medium text-foreground truncate">
                          {mudanca.enderecoOrigem} → {mudanca.enderecoDestino}
                        </p>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {mudanca._count.cotacoes} cotações ·{" "}
                          {new Intl.DateTimeFormat("pt-BR").format(new Date(mudanca.createdAt))}
                        </p>
                      </div>
                      <Badge variant={STATUS_VARIANTS[mudanca.status] ?? "secondary"}>
                        {STATUS_LABELS[mudanca.status] ?? mudanca.status}
                      </Badge>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
