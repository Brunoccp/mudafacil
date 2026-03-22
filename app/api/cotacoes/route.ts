import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import type { Prisma, TipoCaminhao } from "@prisma/client";

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = req.nextUrl;
  const mudancaId = searchParams.get("mudancaId");

  if (!mudancaId) {
    return NextResponse.json({ error: "mudancaId é obrigatório" }, { status: 400 });
  }

  // Verify ownership
  const mudanca = await db.mudanca.findFirst({
    where: { id: mudancaId, userId: session.user.id },
  });

  if (!mudanca) {
    return NextResponse.json({ error: "Mudança não encontrada" }, { status: 404 });
  }

  const precoMin = searchParams.get("precoMin");
  const precoMax = searchParams.get("precoMax");
  const notaMinima = searchParams.get("notaMinima");
  const seguroIncluso = searchParams.get("seguroIncluso");
  const tipoCaminhao = searchParams.get("tipoCaminhao") as TipoCaminhao | null;
  const ordenarPor = searchParams.get("ordenarPor");

  const where: Prisma.CotacaoWhereInput = { mudancaId };

  if (precoMin) where.precoCentavos = { gte: parseInt(precoMin) * 100 };
  if (precoMax) {
    where.precoCentavos = {
      ...(typeof where.precoCentavos === "object" ? where.precoCentavos : {}),
      lte: parseInt(precoMax) * 100,
    };
  }
  if (seguroIncluso === "true") where.seguroIncluso = true;
  if (tipoCaminhao) where.caminhao = { tipo: tipoCaminhao };
  if (notaMinima) {
    where.transportadora = { notaMedia: { gte: parseFloat(notaMinima) } };
  }

  let orderBy: Prisma.CotacaoOrderByWithRelationInput = { precoCentavos: "asc" };
  if (ordenarPor === "preco_desc") orderBy = { precoCentavos: "desc" };
  else if (ordenarPor === "data_asc") orderBy = { dataDisponivel: "asc" };
  else if (ordenarPor === "nota_desc") orderBy = { transportadora: { notaMedia: "desc" } };

  const cotacoes = await db.cotacao.findMany({
    where,
    orderBy,
    include: {
      transportadora: true,
      caminhao: true,
    },
  });

  return NextResponse.json(cotacoes);
}
