import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { mudancaSchema } from "@/lib/validations";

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
    include: {
      caminhao: true,
      itens: { include: { item: true } },
      cotacoes: { include: { transportadora: true, caminhao: true } },
      cargaLayouts: { include: { itensPositionados: { include: { item: true } } } },
    },
  });

  if (!mudanca) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(mudanca);
}

export async function PUT(req: NextRequest, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const existing = await db.mudanca.findFirst({
    where: { id, userId: session.user.id },
  });

  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const body = await req.json();
  const parsed = mudancaSchema.partial().safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const updated = await db.mudanca.update({
    where: { id },
    data: {
      ...(parsed.data.enderecoOrigem && { enderecoOrigem: parsed.data.enderecoOrigem }),
      ...(parsed.data.enderecoDestino && { enderecoDestino: parsed.data.enderecoDestino }),
      ...(parsed.data.dataDesejada && { dataDesejada: new Date(parsed.data.dataDesejada) }),
      ...(parsed.data.caminhaoId !== undefined && { caminhaoId: parsed.data.caminhaoId }),
      ...(body.status && { status: body.status }),
    },
  });

  return NextResponse.json(updated);
}

export async function DELETE(_req: NextRequest, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const existing = await db.mudanca.findFirst({
    where: { id, userId: session.user.id },
  });

  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await db.mudanca.delete({ where: { id } });

  return NextResponse.json({ success: true });
}
