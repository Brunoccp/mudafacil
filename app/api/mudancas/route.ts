import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { mudancaSchema } from "@/lib/validations";

export async function GET() {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const mudancas = await db.mudanca.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    include: {
      caminhao: true,
      _count: { select: { itens: true, cotacoes: true } },
    },
  });

  return NextResponse.json(mudancas);
}

export async function POST(req: NextRequest) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: { plan: true },
  });

  // FREE plan limit: max 1 active mudanca
  if (user?.plan === "FREE") {
    const activeCount = await db.mudanca.count({
      where: {
        userId: session.user.id,
        status: { not: "CONCLUIDA" },
      },
    });

    if (activeCount >= 1) {
      return NextResponse.json(
        { error: "Limite FREE: máximo 1 mudança ativa. Faça upgrade para criar mais." },
        { status: 403 }
      );
    }
  }

  const body = await req.json();
  const parsed = mudancaSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const mudanca = await db.mudanca.create({
    data: {
      userId: session.user.id,
      enderecoOrigem: parsed.data.enderecoOrigem,
      enderecoDestino: parsed.data.enderecoDestino,
      dataDesejada: parsed.data.dataDesejada ? new Date(parsed.data.dataDesejada) : null,
      caminhaoId: parsed.data.caminhaoId ?? null,
    },
  });

  return NextResponse.json(mudanca, { status: 201 });
}
