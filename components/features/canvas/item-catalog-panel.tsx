"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface CatalogoItem {
  id: string;
  nome: string;
  categoria: string;
  larguraCm: number;
  alturaCm: number;
  profundidadeCm: number;
  pesoKg: number;
  volumeM3: number;
}

const CATEGORIAS = [
  { value: "quarto", label: "Quarto", emoji: "🛏️" },
  { value: "cozinha", label: "Cozinha", emoji: "🍳" },
  { value: "sala", label: "Sala", emoji: "🛋️" },
  { value: "escritorio", label: "Escritório", emoji: "💻" },
  { value: "caixas", label: "Caixas", emoji: "📦" },
];

const ITEM_EMOJIS: Record<string, string> = {
  "Cama solteiro": "🛏️", "Cama casal": "🛏️", "Cama queen": "🛏️",
  "Guarda-roupa": "🚪", "Cômoda": "🗄️", "Criado-mudo": "🗄️",
  "Escrivaninha": "🪑", "Geladeira": "❄️", "Fogão": "🔥",
  "Microondas": "📦", "Máquina de lavar": "🌀", "Sofá": "🛋️",
  "TV": "📺", "Rack": "📦", "Estante": "📚", "Mesa": "🪑",
  "Poltrona": "🪑", "Tapete": "🟫", "Cadeira": "🪑",
  "Caixa P": "📦", "Caixa M": "📦", "Caixa G": "📦",
  "Mala P": "🧳", "Mala G": "🧳", "Sacola": "👜",
  "Arquivo": "🗂️", "Monitor": "🖥️", "Computador": "💻",
};

function getEmoji(nome: string): string {
  const key = Object.keys(ITEM_EMOJIS).find((k) => nome.includes(k));
  return key ? ITEM_EMOJIS[key] : "📦";
}

interface ItemCatalogPanelProps {
  onAddItem: (item: {
    itemId: string;
    nome: string;
    icone: string;
    larguraCm: number;
    profundidadeCm: number;
    alturaCm: number;
    volumeM3: number;
    pesoKg: number;
  }) => void;
  addedCounts: Record<string, number>;
}

export function ItemCatalogPanel({ onAddItem, addedCounts }: ItemCatalogPanelProps) {
  const [search, setSearch] = useState("");
  const [selectedCategoria, setSelectedCategoria] = useState<string | null>(null);

  const { data: itens = [], isLoading } = useQuery<CatalogoItem[]>({
    queryKey: ["items-catalogo"],
    queryFn: () => fetch("/api/items-catalogo").then((r) => r.json()),
  });

  const filtered = itens.filter((item) => {
    const matchSearch = item.nome.toLowerCase().includes(search.toLowerCase());
    const matchCategoria = !selectedCategoria || item.categoria === selectedCategoria;
    return matchSearch && matchCategoria;
  });

  return (
    <div className="flex flex-col gap-3 h-full">
      <h3 className="font-semibold text-foreground text-sm">Catálogo de Itens</h3>

      <div className="relative">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar item..."
          className="pl-8"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => setSelectedCategoria(null)}
          className={cn(
            "rounded-full px-3 py-1 text-xs font-medium transition-colors",
            !selectedCategoria
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          )}
        >
          Todos
        </button>
        {CATEGORIAS.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setSelectedCategoria(cat.value === selectedCategoria ? null : cat.value)}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium transition-colors",
              selectedCategoria === cat.value
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            )}
          >
            {cat.emoji} {cat.label}
          </button>
        ))}
      </div>

      {/* Item list */}
      <div className="flex-1 overflow-y-auto space-y-1 pr-1">
        {isLoading ? (
          <p className="text-sm text-muted-foreground text-center py-8">Carregando...</p>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">Nenhum item encontrado</p>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-lg border border-border p-2.5 hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-lg">{getEmoji(item.nome)}</span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{item.nome}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.volumeM3.toFixed(2)}m³ · {item.pesoKg}kg
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {addedCounts[item.id] > 0 && (
                  <Badge variant="secondary" className="text-xs">
                    {addedCounts[item.id]}
                  </Badge>
                )}
                <button
                  onClick={() =>
                    onAddItem({
                      itemId: item.id,
                      nome: item.nome,
                      icone: getEmoji(item.nome),
                      larguraCm: item.larguraCm,
                      profundidadeCm: item.profundidadeCm,
                      alturaCm: item.alturaCm,
                      volumeM3: item.volumeM3,
                      pesoKg: item.pesoKg,
                    })
                  }
                  className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
