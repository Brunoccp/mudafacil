import { z } from "zod";

export const mudancaSchema = z.object({
  enderecoOrigem: z.string().min(5, "Endereço de origem é obrigatório"),
  enderecoDestino: z.string().min(5, "Endereço de destino é obrigatório"),
  dataDesejada: z.string().optional(),
  caminhaoId: z.string().optional(),
});

export const itemSchema = z.object({
  nome: z.string().min(1, "Nome é obrigatório"),
  categoria: z.enum(["quarto", "cozinha", "sala", "escritorio", "caixas"]),
  larguraCm: z.number().positive(),
  alturaCm: z.number().positive(),
  profundidadeCm: z.number().positive(),
  pesoKg: z.number().positive(),
  volumeM3: z.number().positive(),
});

export const cotacaoFilterSchema = z.object({
  precoMin: z.number().optional(),
  precoMax: z.number().optional(),
  notaMinima: z.number().min(0).max(5).optional(),
  dataDisponivel: z.string().optional(),
  seguroIncluso: z.boolean().optional(),
  tipoCaminhao: z
    .enum(["FIORINO", "HR", "TRES_QUARTOS", "BAU"])
    .optional(),
  ordenarPor: z
    .enum(["preco_asc", "preco_desc", "nota_desc", "data_asc"])
    .optional(),
});

export type MudancaInput = z.infer<typeof mudancaSchema>;
export type ItemInput = z.infer<typeof itemSchema>;
export type CotacaoFilter = z.infer<typeof cotacaoFilterSchema>;
