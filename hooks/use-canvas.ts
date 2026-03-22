"use client";

import { useState, useCallback, useMemo } from "react";

export interface ItemPositionado {
  id: string;
  itemId: string;
  nome: string;
  icone: string;
  x: number;
  y: number;
  rotacao: number;
  larguraCm: number;
  profundidadeCm: number;
  alturaCm: number;
  volumeM3: number;
  pesoKg: number;
}

export interface Caminhao {
  id: string;
  nome: string;
  tipo: string;
  capacidadeM3: number;
  capacidadeKg: number;
  comprimentoCm: number;
  larguraCm: number;
  alturaCm: number;
}

export interface CargaLayout {
  mudancaId: string;
  caminhaoId: string;
  ocupacaoPercentual: number;
  itensPositionados: ItemPositionado[];
}

export function useCanvas(mudancaId: string, caminhaoId: string) {
  const [itensPositionados, setItensPositionados] = useState<ItemPositionado[]>([]);

  const volumeTotalItens = useMemo(() => {
    return itensPositionados.reduce((acc, item) => acc + item.volumeM3, 0);
  }, [itensPositionados]);

  const pesoTotal = useMemo(() => {
    return itensPositionados.reduce((acc, item) => acc + item.pesoKg, 0);
  }, [itensPositionados]);

  const ocupacaoPercentual = useCallback(
    (caminhao: Caminhao) => {
      if (!caminhao.capacidadeM3) return 0;
      return Math.min(100, (volumeTotalItens / caminhao.capacidadeM3) * 100);
    },
    [volumeTotalItens]
  );

  const adicionarItem = useCallback((item: Omit<ItemPositionado, "id" | "x" | "y" | "rotacao">) => {
    const id = `${item.itemId}-${Date.now()}`;
    setItensPositionados((prev) => [
      ...prev,
      {
        ...item,
        id,
        x: Math.random() * 60,
        y: Math.random() * 60,
        rotacao: 0,
      },
    ]);
  }, []);

  const removerItem = useCallback((id: string) => {
    setItensPositionados((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const moverItem = useCallback((id: string, x: number, y: number) => {
    setItensPositionados((prev) =>
      prev.map((item) => (item.id === id ? { ...item, x, y } : item))
    );
  }, []);

  const rotacionarItem = useCallback((id: string) => {
    setItensPositionados((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, rotacao: (item.rotacao + 90) % 360 } : item
      )
    );
  }, []);

  const getLayout = useCallback(
    (caminhao: Caminhao): CargaLayout => ({
      mudancaId,
      caminhaoId,
      ocupacaoPercentual: ocupacaoPercentual(caminhao),
      itensPositionados,
    }),
    [mudancaId, caminhaoId, itensPositionados, ocupacaoPercentual]
  );

  return {
    itensPositionados,
    volumeTotalItens,
    pesoTotal,
    ocupacaoPercentual,
    adicionarItem,
    removerItem,
    moverItem,
    rotacionarItem,
    getLayout,
  };
}
