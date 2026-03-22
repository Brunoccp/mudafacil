import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const categoria = searchParams.get("categoria");

  const itens = await db.item.findMany({
    where: categoria ? { categoria } : undefined,
    orderBy: [{ categoria: "asc" }, { nome: "asc" }],
  });

  return NextResponse.json(itens);
}
