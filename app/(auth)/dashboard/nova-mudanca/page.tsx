"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useCreateMudanca } from "@/hooks/use-mudancas";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NovaMudancaPage() {
  const router = useRouter();
  const { mutateAsync: createMudanca, isPending } = useCreateMudanca();

  const [form, setForm] = useState({
    enderecoOrigem: "",
    enderecoDestino: "",
    dataDesejada: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      const mudanca = await createMudanca({
        enderecoOrigem: form.enderecoOrigem,
        enderecoDestino: form.enderecoDestino,
        dataDesejada: form.dataDesejada || undefined,
      });

      toast.success("Mudança criada com sucesso!");
      router.push(`/dashboard/mudancas/${mudanca.id}`);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Erro ao criar mudança";
      toast.error(message);
    }
  }

  return (
    <div className="mx-auto max-w-xl py-8 px-4">
      <Link
        href="/dashboard"
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar ao dashboard
      </Link>

      <Card>
        <CardHeader>
          <CardTitle>Nova Mudança</CardTitle>
          <CardDescription>
            Preencha os detalhes da sua mudança para começar a organizar.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="origem">Endereço de origem</Label>
              <Input
                id="origem"
                placeholder="Rua das Flores, 123 — São Paulo, SP"
                value={form.enderecoOrigem}
                onChange={(e) => setForm({ ...form, enderecoOrigem: e.target.value })}
                required
                minLength={5}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="destino">Endereço de destino</Label>
              <Input
                id="destino"
                placeholder="Av. Paulista, 1000 — São Paulo, SP"
                value={form.enderecoDestino}
                onChange={(e) => setForm({ ...form, enderecoDestino: e.target.value })}
                required
                minLength={5}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="data">Data desejada (opcional)</Label>
              <Input
                id="data"
                type="date"
                value={form.dataDesejada}
                onChange={(e) => setForm({ ...form, dataDesejada: e.target.value })}
              />
            </div>

            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? "Criando..." : "Criar mudança"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
