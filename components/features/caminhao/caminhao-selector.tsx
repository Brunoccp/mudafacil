"use client";

import { Truck } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CaminhaoOption {
  id: string;
  nome: string;
  tipo: string;
  capacidadeM3: number;
  capacidadeKg: number;
}

interface CaminhaoSelectorProps {
  caminhoes: CaminhaoOption[];
  selectedId: string | null;
  ocupacaoPercentual?: number;
  onSelect: (id: string) => void;
}

const TRUCK_ICONS: Record<string, string> = {
  FIORINO: "🚐",
  HR: "🚚",
  TRES_QUARTOS: "🚛",
  BAU: "🏗️",
};

export function CaminhaoSelector({
  caminhoes,
  selectedId,
  ocupacaoPercentual = 0,
  onSelect,
}: CaminhaoSelectorProps) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="font-semibold text-foreground text-sm">Escolha o Caminhão</h3>
      <div className="grid grid-cols-2 gap-2">
        {caminhoes.map((caminhao) => {
          const isSelected = selectedId === caminhao.id;
          const isOverCapacity = isSelected && ocupacaoPercentual > 100;

          return (
            <button
              key={caminhao.id}
              onClick={() => onSelect(caminhao.id)}
              className={cn(
                "flex flex-col gap-2 rounded-xl border-2 p-3 text-left transition-all hover:shadow-md",
                isSelected
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-border bg-card hover:border-primary/40"
              )}
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl">{TRUCK_ICONS[caminhao.tipo] ?? "🚛"}</span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{caminhao.nome}</p>
                  <p className="text-xs text-muted-foreground">{caminhao.capacidadeM3}m³</p>
                </div>
              </div>

              {isSelected && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Ocupação</span>
                    <span
                      className={cn(
                        "font-medium",
                        isOverCapacity ? "text-destructive" : ocupacaoPercentual > 80 ? "text-accent" : "text-green-600"
                      )}
                    >
                      {ocupacaoPercentual.toFixed(0)}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all",
                        isOverCapacity
                          ? "bg-destructive"
                          : ocupacaoPercentual > 80
                          ? "bg-accent"
                          : "bg-green-500"
                      )}
                      style={{ width: `${Math.min(100, ocupacaoPercentual)}%` }}
                    />
                  </div>
                  {isOverCapacity && (
                    <p className="text-xs text-destructive font-medium">Acima da capacidade!</p>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
