"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export interface Mudanca {
  id: string;
  userId: string;
  enderecoOrigem: string;
  enderecoDestino: string;
  dataDesejada: string | null;
  caminhaoId: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
  caminhao?: {
    id: string;
    nome: string;
    tipo: string;
    capacidadeM3: number;
    capacidadeKg: number;
  } | null;
  _count?: {
    itens: number;
    cotacoes: number;
  };
}

export interface CreateMudancaInput {
  enderecoOrigem: string;
  enderecoDestino: string;
  dataDesejada?: string;
  caminhaoId?: string;
}

async function fetchMudancas(): Promise<Mudanca[]> {
  const res = await fetch("/api/mudancas");
  if (!res.ok) throw new Error("Falha ao carregar mudanças");
  return res.json();
}

async function fetchMudanca(id: string): Promise<Mudanca> {
  const res = await fetch(`/api/mudancas/${id}`);
  if (!res.ok) throw new Error("Mudança não encontrada");
  return res.json();
}

async function createMudanca(data: CreateMudancaInput): Promise<Mudanca> {
  const res = await fetch("/api/mudancas", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error ?? "Falha ao criar mudança");
  }
  return res.json();
}

async function updateMudanca({ id, data }: { id: string; data: Partial<CreateMudancaInput> & { status?: string } }): Promise<Mudanca> {
  const res = await fetch(`/api/mudancas/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Falha ao atualizar mudança");
  return res.json();
}

async function deleteMudanca(id: string): Promise<void> {
  const res = await fetch(`/api/mudancas/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Falha ao deletar mudança");
}

export function useMudancas() {
  return useQuery({
    queryKey: ["mudancas"],
    queryFn: fetchMudancas,
  });
}

export function useMudanca(id: string) {
  return useQuery({
    queryKey: ["mudancas", id],
    queryFn: () => fetchMudanca(id),
    enabled: !!id,
  });
}

export function useCreateMudanca() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createMudanca,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mudancas"] });
    },
  });
}

export function useUpdateMudanca() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateMudanca,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["mudancas"] });
      queryClient.invalidateQueries({ queryKey: ["mudancas", data.id] });
    },
  });
}

export function useDeleteMudanca() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteMudanca,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mudancas"] });
    },
  });
}
