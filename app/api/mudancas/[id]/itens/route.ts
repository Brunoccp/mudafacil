import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(_req: NextRequest, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const mudanca = await db.mudanca.findFirst({
    where: { id, userId: session.user.id },
  });

  if (!mudanca) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const itens = await db.itemNaMudanca.findMany({
    where: { mudancaId: id },
    include: { item: true },
  });

  return NextResponse.json(itens);
}

export async function POST(req: NextRequest, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const mudanca = await db.mudanca.findFirst({
    where: { id, userId: session.user.id },
  });

  if (!mudanca) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // Check FREE plan item limit
  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: { plan: true },
  });

  if (user?.plan === "FREE") {
    const totalItens = await db.itemNaMudanca.aggregate({
      where: { mudancaId: id },
      _sum: { quantidade: true },
    });
    const total = totalItens._sum.quantidade ?? 0;

    if (total >= 15) {
      return NextResponse.json(
        { error: "Limite FREE: máximo 15 itens. Faça upgrade para adicionar mais." },
        { status: 403 }
      );
    }
  }

  const body = await req.json();
  const { itemId, quantidade = 1 } = body;

  if (!itemId) {
    return NextResponse.json({ error: "itemId é obrigatório" }, { status: 400 });
  }

  const item = await db.itemNaMudanca.upsert({
    where: { mudancaId_itemId: { mudancaId: id, itemId } },
    update: { quantidade: { increment: quantidade } },
    create: { mudancaId: id, itemId, quantidade },
    include: { item: true },
  });

  return NextResponse.json(item, { status: 201 });
}
