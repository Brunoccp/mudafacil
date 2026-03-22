"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export interface Cotacao {
  id: string;
  precoCentavos: number;
  dataDisponivel: string;
  seguroIncluso: boolean;
  transportadora: {
    id: string;
    nome: string;
    cidade: string;
    notaMedia: number;
  };
  caminhao: {
    id: string;
    nome: string;
    tipo: string;
  };
}

interface CotacaoCardProps {
  cotacao: Cotacao;
  onSelect?: (id: string) => void;
  isSelected?: boolean;
}

function Stars({ nota }: { nota: number }) {
  return (
    <span className="text-accent text-sm">
      {"★".repeat(Math.round(nota))}
      {"☆".repeat(5 - Math.round(nota))}
      <span className="ml-1 text-xs text-muted-foreground">{nota.toFixed(1)}</span>
    </span>
  );
}

export function CotacaoCard({ cotacao, onSelect, isSelected }: CotacaoCardProps) {
  const preco = (cotacao.precoCentavos / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  const dataDisp = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short" }).format(
    new Date(cotacao.dataDisponivel)
  );

  const initials = cotacao.transportadora.nome
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <Card
      className={`transition-all hover:shadow-md ${
        isSelected ? "border-primary ring-1 ring-primary" : ""
      }`}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">
              {initials}
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm">
                {cotacao.transportadora.nome}
              </p>
              <p className="text-xs text-muted-foreground">{cotacao.transportadora.cidade}</p>
              <Stars nota={cotacao.transportadora.notaMedia} />
            </div>
          </div>

          <div className="text-right shrink-0">
            <p className="text-xl font-bold text-primary">{preco}</p>
            <p className="text-xs text-muted-foreground">Disponível {dataDisp}</p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 justify-between">
          <div className="flex gap-2 flex-wrap">
            <Badge variant="outline" className="text-xs">
              {cotacao.caminhao.nome}
            </Badge>
            {cotacao.seguroIncluso && (
              <Badge variant="success" className="text-xs">
                Seguro incluso
              </Badge>
            )}
          </div>
          <Button
            size="sm"
            variant={isSelected ? "default" : "outline"}
            onClick={() => onSelect?.(cotacao.id)}
          >
            {isSelected ? "Selecionado" : "Selecionar"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
