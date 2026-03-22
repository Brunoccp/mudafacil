import Link from "next/link";
import { CheckCircle, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Truck className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">MudaFácil</span>
          </Link>
          <Button asChild>
            <Link href="/login">Começar grátis</Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Planos e preços</h1>
          <p className="text-xl text-muted-foreground">
            Comece grátis. Faça upgrade quando precisar.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* FREE */}
          <Card>
            <CardHeader>
              <Badge variant="secondary" className="w-fit mb-2">Grátis</Badge>
              <CardTitle>Grátis</CardTitle>
              <div className="text-4xl font-bold text-foreground">
                R$ 0
              </div>
              <CardDescription>Para começar</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 text-sm text-muted-foreground">
                {[
                  "1 mudança ativa",
                  "15 itens no canvas",
                  "3 cotações",
                  "Canvas básico",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full" asChild>
                <Link href="/login">Começar grátis</Link>
              </Button>
            </CardContent>
          </Card>

          {/* TRIAL */}
          <Card className="border-primary ring-2 ring-primary relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <Badge className="shadow-md">Mais popular</Badge>
            </div>
            <CardHeader>
              <Badge variant="warning" className="w-fit mb-2">Trial</Badge>
              <CardTitle>Trial</CardTitle>
              <div className="text-4xl font-bold text-foreground">
                14 dias
                <span className="text-base font-normal text-muted-foreground ml-1">grátis</span>
              </div>
              <CardDescription>Tudo ilimitado, sem cartão</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 text-sm text-muted-foreground">
                {[
                  "Mudanças ilimitadas",
                  "Itens ilimitados",
                  "Cotações ilimitadas",
                  "Filtros avançados",
                  "Exportação de listas",
                  "Suporte prioritário",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button className="w-full" asChild>
                <Link href="/login">Iniciar trial gratuito</Link>
              </Button>
            </CardContent>
          </Card>

          {/* PRO */}
          <Card>
            <CardHeader>
              <Badge className="w-fit mb-2">PRO</Badge>
              <CardTitle>PRO</CardTitle>
              <div className="text-4xl font-bold text-foreground">
                R$ 29,90
                <span className="text-base font-normal text-muted-foreground">/mês</span>
              </div>
              <CardDescription>Após o trial</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 text-sm text-muted-foreground">
                {[
                  "Tudo do Trial",
                  "Sem limitações",
                  "Histórico completo",
                  "Relatórios de mudança",
                  "API em breve",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button variant="accent" className="w-full" asChild>
                <Link href="/login">Assinar PRO</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
