"use client";

import { useCallback, useRef } from "react";
import {
  DndContext,
  DragEndEvent,
  useDraggable,
  useDroppable,
} from "@dnd-kit/core";
import { RotateCw, X } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { ItemPositionado, Caminhao, CargaLayout } from "@/hooks/use-canvas";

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

function DraggableItem({
  item,
  onRemove,
  onRotate,
}: {
  item: ItemPositionado;
  onRemove: (id: string) => void;
  onRotate: (id: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: item.id,
  });

  const style: React.CSSProperties = {
    position: "absolute",
    left: `${item.x}%`,
    top: `${item.y}%`,
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0) rotate(${item.rotacao}deg)`
      : `rotate(${item.rotacao}deg)`,
    zIndex: isDragging ? 50 : 10,
    opacity: isDragging ? 0.8 : 1,
    cursor: "grab",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group flex flex-col items-center gap-0.5 select-none"
      {...attributes}
    >
      <div
        {...listeners}
        className="relative flex h-14 w-14 items-center justify-center rounded-lg border-2 border-primary/40 bg-card shadow-md text-2xl hover:border-primary transition-colors"
      >
        {getEmoji(item.nome)}
        <button
          className="absolute -right-2 -top-2 hidden group-hover:flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-destructive-foreground text-xs"
          onClick={(e) => { e.stopPropagation(); onRemove(item.id); }}
        >
          <X className="h-3 w-3" />
        </button>
        <button
          className="absolute -left-2 -top-2 hidden group-hover:flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-secondary-foreground text-xs"
          onClick={(e) => { e.stopPropagation(); onRotate(item.id); }}
        >
          <RotateCw className="h-3 w-3" />
        </button>
      </div>
      <span className="text-[10px] text-muted-foreground max-w-[60px] text-center leading-tight truncate">
        {item.nome}
      </span>
    </div>
  );
}

function DropZone({ children }: { children: React.ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({ id: "canvas-drop" });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "relative w-full h-full overflow-hidden rounded-xl border-2 border-dashed transition-colors",
        isOver ? "border-primary bg-primary/5" : "border-border bg-secondary/30"
      )}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--border)) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {children}
    </div>
  );
}

interface CargaCanvasProps {
  layout: CargaLayout | null;
  caminhao: Caminhao;
  onLayoutChange: (layout: CargaLayout) => void;
  onRemoveItem: (id: string) => void;
  onRotateItem: (id: string) => void;
  onMoveItem: (id: string, x: number, y: number) => void;
  itensPositionados: ItemPositionado[];
  ocupacaoPercentual: number;
}

export function CargaCanvas({
  caminhao,
  onRemoveItem,
  onRotateItem,
  onMoveItem,
  itensPositionados,
  ocupacaoPercentual,
}: CargaCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, delta } = event;
      const item = itensPositionados.find((i) => i.id === active.id);
      if (!item || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const newX = Math.max(0, Math.min(90, item.x + (delta.x / rect.width) * 100));
      const newY = Math.max(0, Math.min(90, item.y + (delta.y / rect.height) * 100));

      onMoveItem(String(active.id), newX, newY);
    },
    [itensPositionados, onMoveItem]
  );

  const ocupacaoColor =
    ocupacaoPercentual > 95
      ? "bg-destructive"
      : ocupacaoPercentual > 80
      ? "bg-accent"
      : "bg-green-500";

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-foreground">
          Canvas — {caminhao.nome}
        </span>
        <span
          className={cn(
            "font-bold",
            ocupacaoPercentual > 95
              ? "text-destructive"
              : ocupacaoPercentual > 80
              ? "text-accent"
              : "text-green-600"
          )}
        >
          {ocupacaoPercentual.toFixed(0)}% ocupado
        </span>
      </div>

      {/* Occupancy bar */}
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className={cn("h-full transition-all rounded-full", ocupacaoColor)}
          style={{ width: `${Math.min(100, ocupacaoPercentual)}%` }}
        />
      </div>

      {ocupacaoPercentual > 95 && (
        <p className="text-xs text-destructive font-medium">
          Atenção: caminhão acima da capacidade! Considere um modelo maior.
        </p>
      )}

      <DndContext onDragEnd={handleDragEnd}>
        <div ref={containerRef} className="h-96">
          <DropZone>
            {itensPositionados.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-sm">
                Arraste itens do catálogo para cá
              </div>
            )}
            {itensPositionados.map((item) => (
              <DraggableItem
                key={item.id}
                item={item}
                onRemove={onRemoveItem}
                onRotate={onRotateItem}
              />
            ))}
          </DropZone>
        </div>
      </DndContext>
    </div>
  );
}
