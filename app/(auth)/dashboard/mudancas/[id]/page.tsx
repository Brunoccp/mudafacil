"use client";

import { use, useState, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CargaCanvas } from "@/components/features/canvas/carga-canvas";
import { ItemCatalogPanel } from "@/components/features/canvas/item-catalog-panel";
import { CaminhaoSelector, type CaminhaoOption } from "@/components/features/caminhao/caminhao-selector";
import { CotacaoCard, type Cotacao } from "@/components/features/cotacoes/cotacao-card";
import { CotacaoFilters, type CotacaoFiltersState } from "@/components/features/cotacoes/cotacao-filters";
import { useCanvas } from "@/hooks/use-canvas";
import { useUpdateMudanca } from "@/hooks/use-mudancas";

const STATUS_LABELS: Record<string, string> = {
  RASCUNHO: "Rascunho",
  AGUARDANDO_COTACOES: "Aguardando cotações",
  COTACOES_RECEBIDAS: "Cotações recebidas",
  CONFIRMADA: "Confirmada",
  CONCLUIDA: "Concluída",
};

interface MudancaPageProps {
  params: Promise<{ id: string }>;
}

export default function MudancaPage({ params }: MudancaPageProps) {
  const { id } = use(params);
  const [selectedCaminhaoId, setSelectedCaminhaoId] = useState<string | null>(null);
  const [selectedCotacaoId, setSelectedCotacaoId] = useState<string | null>(null);
  const [cotacaoFilters, setCotacaoFilters] = useState<CotacaoFiltersState>({});
  const { mutate: updateMudanca } = useUpdateMudanca();

  const { data: mudanca, isLoading } = useQuery({
    queryKey: ["mudancas", id],
    queryFn: () => fetch(`/api/mudancas/${id}`).then((r) => r.json()),
  });

  const { data: caminhoes = [] } = useQuery<CaminhaoOption[]>({
    queryKey: ["caminhoes"],
    queryFn: () => fetch("/api/caminhoes").then((r) => r.json()),
  });

  const activeCaminhaoId = selectedCaminhaoId ?? mudanca?.caminhaoId ?? caminhoes[0]?.id ?? "";

  const activeCaminhao = caminhoes.find((c) => c.id === activeCaminhaoId) ?? {
    id: activeCaminhaoId,
    nome: "Caminhão",
    tipo: "HR",
    capacidadeM3: 7,
    capacidadeKg: 1200,
    comprimentoCm: 300,
    larguraCm: 170,
    alturaCm: 170,
  };

  const {
    itensPositionados,
    volumeTotalItens,
    pesoTotal,
    ocupacaoPercentual,
    adicionarItem,
    removerItem,
    moverItem,
    rotacionarItem,
    getLayout,
  } = useCanvas(id, activeCaminhaoId);

  const addedCounts = itensPositionados.reduce<Record<string, number>>((acc, item) => {
    acc[item.itemId] = (acc[item.itemId] ?? 0) + 1;
    return acc;
  }, {});

  const cotacoesParams = new URLSearchParams({ mudancaId: id });
  if (cotacaoFilters.precoMin) cotacoesParams.set("precoMin", cotacaoFilters.precoMin);
  if (cotacaoFilters.precoMax) cotacoesParams.set("precoMax", cotacaoFilters.precoMax);
  if (cotacaoFilters.notaMinima) cotacoesParams.set("notaMinima", cotacaoFilters.notaMinima);
  if (cotacaoFilters.seguroIncluso) cotacoesParams.set("seguroIncluso", "true");
  if (cotacaoFilters.tipoCaminhao) cotacoesParams.set("tipoCaminhao", cotacaoFilters.tipoCaminhao);
  if (cotacaoFilters.ordenarPor) cotacoesParams.set("ordenarPor", cotacaoFilters.ordenarPor);

  const { data: cotacoes = [] } = useQuery<Cotacao[]>({
    queryKey: ["cotacoes", id, cotacaoFilters],
    queryFn: () => fetch(`/api/cotacoes?${cotacoesParams}`).then((r) => r.json()),
  });

  const handleSelectCaminhao = useCallback(
    (caminhaoId: string) => {
      setSelectedCaminhaoId(caminhaoId);
      updateMudanca({ id, data: { caminhaoId } });
    },
    [id, updateMudanca]
  );

  const ocupacao = ocupacaoPercentual(activeCaminhao as any);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">
        Carregando mudança...
      </div>
    );
  }

  if (!mudanca || mudanca.error) {
    return (
      <div className="p-6 text-center text-muted-foreground">
        Mudança não encontrada.
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-4 px-6 py-4 border-b border-border bg-card">
        <Link href="/dashboard" className="text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1 min-w-0">
          <h1 className="font-bold text-foreground truncate">
            {mudanca.enderecoOrigem} → {mudanca.enderecoDestino}
          </h1>
        </div>
        <Badge>{STATUS_LABELS[mudanca.status] ?? mudanca.status}</Badge>
      </div>

      <Tabs defaultValue="canvas" className="flex-1 flex flex-col">
        <div className="px-6 pt-4 border-b border-border">
          <TabsList>
            <TabsTrigger value="canvas">Canvas de Carga</TabsTrigger>
            <TabsTrigger value="cotacoes">Cotações ({cotacoes.length})</TabsTrigger>
          </TabsList>
        </div>

        {/* Canvas tab */}
        <TabsContent value="canvas" className="flex-1 p-6 m-0">
          <div className="grid grid-cols-[200px_1fr_260px] gap-4 h-full">
            {/* Caminhao selector */}
            <div className="overflow-y-auto">
              <CaminhaoSelector
                caminhoes={caminhoes}
                selectedId={activeCaminhaoId}
                ocupacaoPercentual={ocupacao}
                onSelect={handleSelectCaminhao}
              />
            </div>

            {/* Canvas */}
            <div className="flex flex-col gap-4">
              <CargaCanvas
                layout={getLayout(activeCaminhao as any)}
                caminhao={activeCaminhao as any}
                onLayoutChange={() => {}}
                onRemoveItem={removerItem}
                onRotateItem={rotacionarItem}
                onMoveItem={moverItem}
                itensPositionados={itensPositionados}
                ocupacaoPercentual={ocupacao}
              />

              {/* Summary */}
              <div className="grid grid-cols-3 gap-3">
                <Card>
                  <CardHeader className="p-3">
                    <CardTitle className="text-xs text-muted-foreground">Volume total</CardTitle>
                    <p className="text-lg font-bold">{volumeTotalItens.toFixed(2)}m³</p>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader className="p-3">
                    <CardTitle className="text-xs text-muted-foreground">Peso total</CardTitle>
                    <p className="text-lg font-bold">{pesoTotal.toFixed(0)}kg</p>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader className="p-3">
                    <CardTitle className="text-xs text-muted-foreground">Itens</CardTitle>
                    <p className="text-lg font-bold">{itensPositionados.length}</p>
                  </CardHeader>
                </Card>
              </div>
            </div>

            {/* Item catalog */}
            <div className="overflow-y-auto">
              <ItemCatalogPanel onAddItem={adicionarItem} addedCounts={addedCounts} />
            </div>
          </div>
        </TabsContent>

        {/* Cotacoes tab */}
        <TabsContent value="cotacoes" className="flex-1 p-6 m-0">
          <div className="grid grid-cols-[280px_1fr] gap-6">
            <div>
              <CotacaoFilters
                filters={cotacaoFilters}
                onChange={setCotacaoFilters}
                isPro={false}
              />
            </div>
            <div className="space-y-3">
              {cotacoes.length === 0 ? (
                <div className="text-center text-muted-foreground py-12">
                  Nenhuma cotação disponível ainda.
                </div>
              ) : (
                cotacoes.map((cotacao) => (
                  <CotacaoCard
                    key={cotacao.id}
                    cotacao={cotacao}
                    isSelected={selectedCotacaoId === cotacao.id}
                    onSelect={setSelectedCotacaoId}
                  />
                ))
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
