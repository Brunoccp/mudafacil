import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const caminhoes = await db.caminhao.findMany({
    orderBy: { capacidadeM3: "asc" },
  });

  return NextResponse.json(caminhoes);
}
