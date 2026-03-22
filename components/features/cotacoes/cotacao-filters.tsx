"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PaywallGate } from "@/components/paywall/paywall-gate";

export interface CotacaoFiltersState {
  precoMin?: string;
  precoMax?: string;
  notaMinima?: string;
  seguroIncluso?: boolean;
  tipoCaminhao?: string;
  ordenarPor?: string;
}

interface CotacaoFiltersProps {
  filters: CotacaoFiltersState;
  onChange: (filters: CotacaoFiltersState) => void;
  isPro: boolean;
}

export function CotacaoFilters({ filters, onChange, isPro }: CotacaoFiltersProps) {
  const [localFilters, setLocalFilters] = useState<CotacaoFiltersState>(filters);

  function update(key: keyof CotacaoFiltersState, value: string | boolean | undefined) {
    const updated = { ...localFilters, [key]: value };
    setLocalFilters(updated);
    onChange(updated);
  }

  const filterContent = (
    <div className="rounded-xl border border-border bg-card p-4 space-y-4">
      <h3 className="font-semibold text-sm text-foreground">Filtros</h3>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label className="text-xs">Preço mínimo (R$)</Label>
          <Input
            type="number"
            placeholder="0"
            value={localFilters.precoMin ?? ""}
            onChange={(e) => update("precoMin", e.target.value || undefined)}
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">Preço máximo (R$)</Label>
          <Input
            type="number"
            placeholder="∞"
            value={localFilters.precoMax ?? ""}
            onChange={(e) => update("precoMax", e.target.value || undefined)}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs">Nota mínima</Label>
        <Select
          value={localFilters.notaMinima ?? ""}
          onValueChange={(v) => update("notaMinima", v || undefined)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Qualquer nota" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0">Qualquer nota</SelectItem>
            <SelectItem value="3">3+ estrelas</SelectItem>
            <SelectItem value="4">4+ estrelas</SelectItem>
            <SelectItem value="4.5">4.5+ estrelas</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs">Tipo de caminhão</Label>
        <Select
          value={localFilters.tipoCaminhao ?? ""}
          onValueChange={(v) => update("tipoCaminhao", v || undefined)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Qualquer tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="FIORINO">Fiorino (3m³)</SelectItem>
            <SelectItem value="HR">HR / Sprinter (7m³)</SelectItem>
            <SelectItem value="TRES_QUARTOS">3/4 (12m³)</SelectItem>
            <SelectItem value="BAU">Baú (25m³)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="seguro"
          checked={localFilters.seguroIncluso ?? false}
          onChange={(e) => update("seguroIncluso", e.target.checked)}
          className="h-4 w-4 rounded border-input"
        />
        <Label htmlFor="seguro" className="text-xs cursor-pointer">
          Apenas com seguro incluso
        </Label>
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs">Ordenar por</Label>
        <Select
          value={localFilters.ordenarPor ?? "preco_asc"}
          onValueChange={(v) => update("ordenarPor", v)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="preco_asc">Menor preço</SelectItem>
            <SelectItem value="preco_desc">Maior preço</SelectItem>
            <SelectItem value="nota_desc">Melhor avaliação</SelectItem>
            <SelectItem value="data_asc">Data mais próxima</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button
        variant="outline"
        size="sm"
        className="w-full"
        onClick={() => {
          setLocalFilters({});
          onChange({});
        }}
      >
        Limpar filtros
      </Button>
    </div>
  );

  return (
    <PaywallGate
      feature="Filtros avançados de cotações"
      isBlocked={!isPro}
    >
      {filterContent}
    </PaywallGate>
  );
}
