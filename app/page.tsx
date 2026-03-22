import Link from "next/link";
import {
  Truck,
  Package,
  Star,
  Shield,
  Clock,
  BarChart3,
  CheckCircle,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const FEATURES = [
  {
    icon: Package,
    title: "Canvas visual de carga",
    description: "Monte visualmente o caminhão arrastando seus móveis. Saiba exatamente o que cabe antes de contratar.",
  },
  {
    icon: Truck,
    title: "Escolha o caminhão certo",
    description: "Fiorino, HR, 3/4 ou Baú — compare capacidades e preços antes de decidir.",
  },
  {
    icon: BarChart3,
    title: "Múltiplas cotações",
    description: "Receba cotações de transportadoras da sua região e compare tudo em um só lugar.",
  },
  {
    icon: Shield,
    title: "Seguro de carga",
    description: "Filtre transportadoras que incluem seguro de carga e proteja seus bens.",
  },
  {
    icon: Star,
    title: "Avaliações verificadas",
    description: "Transportadoras avaliadas por outros usuários. Escolha com confiança.",
  },
  {
    icon: Clock,
    title: "Organize com antecedência",
    description: "Defina datas, faça listas e gerencie toda a logística sem planilhas.",
  },
];

const CAMINHOES = [
  { emoji: "🚐", nome: "Fiorino", capacidade: "3m³", desc: "Pequenas mudanças", exemplos: "Estúdio, kitnet" },
  { emoji: "🚚", nome: "HR / Sprinter", capacidade: "7m³", desc: "Apartamentos pequenos", exemplos: "1-2 quartos" },
  { emoji: "🚛", nome: "3/4", capacidade: "12m³", desc: "Apartamentos médios", exemplos: "2-3 quartos" },
  { emoji: "🏗️", nome: "Baú", capacidade: "25m³", desc: "Casas completas", exemplos: "4+ quartos" },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Truck className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg text-foreground">MudaFácil</span>
          </div>
          <nav className="hidden sm:flex items-center gap-6 text-sm">
            <a href="#como-funciona" className="text-muted-foreground hover:text-foreground">Como funciona</a>
            <Link href="/pricing" className="text-muted-foreground hover:text-foreground">Preços</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Entrar</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/login">Começar grátis</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-20 text-center">
        <Badge variant="warning" className="mb-6 inline-flex">
          <Zap className="h-3 w-3 mr-1" />
          Novo
        </Badge>
        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-foreground leading-tight mb-6">
          Arraste seus móveis,{" "}
          <span className="text-primary">escolha o caminhão</span>{" "}
          e mude sem estresse
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          Organize visualmente sua mudança, compare transportadoras e receba cotações — tudo em uma plataforma simples e intuitiva.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild>
            <Link href="/login">Começar grátis — sem cartão</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#como-funciona">Ver como funciona</a>
          </Button>
        </div>

        {/* Mockup visual */}
        <div className="mt-16 rounded-2xl border-2 border-border bg-card p-6 shadow-2xl text-left max-w-3xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-3 w-3 rounded-full bg-destructive/60" />
            <div className="h-3 w-3 rounded-full bg-accent/60" />
            <div className="h-3 w-3 rounded-full bg-green-500/60" />
            <span className="ml-2 text-xs text-muted-foreground">MudaFácil — Canvas de Carga</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg bg-secondary p-3 text-sm">
              <p className="font-semibold mb-2 text-foreground text-xs">Caminhão</p>
              <div className="space-y-1.5">
                {CAMINHOES.map((c) => (
                  <div key={c.nome} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{c.emoji}</span>
                    <span>{c.nome} — {c.capacidade}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-2 rounded-lg bg-secondary/50 border-2 border-dashed border-border relative min-h-[120px] flex items-center justify-center">
              <div className="grid grid-cols-4 gap-1.5 p-3">
                {["🛏️", "🗄️", "🛋️", "📺", "🍳", "🚪", "📦", "🪑"].map((emoji, i) => (
                  <div key={i} className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-lg shadow-sm">
                    {emoji}
                  </div>
                ))}
              </div>
              <div className="absolute bottom-2 left-2 right-2">
                <div className="h-1.5 rounded-full bg-secondary">
                  <div className="h-full w-3/4 rounded-full bg-green-500" />
                </div>
                <p className="text-[10px] text-muted-foreground mt-1">75% ocupado</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="como-funciona" className="bg-secondary py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Como funciona</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Em três passos simples, você organiza toda a sua mudança
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature) => (
              <Card key={feature.title}>
                <CardHeader>
                  <feature.icon className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-base">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Truck selector visual */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Qual caminhão você precisa?</h2>
          <p className="text-muted-foreground">Compare os tamanhos e encontre o ideal para sua mudança</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CAMINHOES.map((caminhao, i) => {
            const fillPercent = [30, 55, 75, 95][i];
            return (
              <Card key={caminhao.nome} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-5 flex flex-col gap-3">
                  <div className="text-4xl">{caminhao.emoji}</div>
                  <div>
                    <p className="font-bold text-foreground">{caminhao.nome}</p>
                    <p className="text-primary font-semibold text-sm">{caminhao.capacidade}</p>
                    <p className="text-xs text-muted-foreground">{caminhao.desc}</p>
                    <p className="text-xs text-muted-foreground">{caminhao.exemplos}</p>
                  </div>
                  <div>
                    <div className="h-2 rounded-full bg-secondary overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${fillPercent}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{fillPercent}% de exemplo</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Pricing */}
      <section id="precos" className="bg-secondary py-20">
        <div className="mx-auto max-w-5xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Planos simples e transparentes</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {/* FREE */}
            <Card>
              <CardHeader>
                <CardTitle>Grátis</CardTitle>
                <div className="text-3xl font-bold text-foreground">R$ 0</div>
                <CardDescription>Para começar a organizar</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {["1 mudança ativa", "15 itens no canvas", "3 cotações"].map((f) => (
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
                <CardTitle>Trial</CardTitle>
                <div className="text-3xl font-bold text-foreground">14 dias</div>
                <CardDescription>Tudo ilimitado, sem cartão</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {[
                    "Mudanças ilimitadas",
                    "Itens ilimitados",
                    "Cotações ilimitadas",
                    "Filtros avançados",
                    "Suporte prioritário",
                  ].map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button className="w-full" asChild>
                  <Link href="/login">Começar trial</Link>
                </Button>
              </CardContent>
            </Card>

            {/* PRO */}
            <Card>
              <CardHeader>
                <CardTitle>PRO</CardTitle>
                <div className="text-3xl font-bold text-foreground">
                  R$ 29,90
                  <span className="text-base font-normal text-muted-foreground">/mês</span>
                </div>
                <CardDescription>Para quem muda com frequência</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {[
                    "Tudo do Trial",
                    "Exportação de listas",
                    "Histórico de mudanças",
                    "Comparador de cotações",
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
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-10">
        <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Truck className="h-5 w-5 text-primary" />
            <span className="font-bold text-foreground">MudaFácil</span>
            <Separator orientation="vertical" className="h-4 mx-1" />
            <span className="text-xs text-muted-foreground">Mude sem estresse</span>
          </div>
          <nav className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Sobre</Link>
            <Link href="/pricing" className="hover:text-foreground">Preços</Link>
            <Link href="/login" className="hover:text-foreground">Contato</Link>
          </nav>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} MudaFácil
          </p>
        </div>
      </footer>
    </div>
  );
}
