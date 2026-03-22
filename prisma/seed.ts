import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // ─── Caminhões ───────────────────────────────────────────────────────────
  const caminhoes = await Promise.all([
    db.caminhao.upsert({
      where: { id: "caminhao-fiorino" },
      update: {},
      create: {
        id: "caminhao-fiorino",
        nome: "Fiorino",
        tipo: "FIORINO",
        capacidadeM3: 3,
        capacidadeKg: 500,
        comprimentoCm: 180,
        larguraCm: 130,
        alturaCm: 110,
      },
    }),
    db.caminhao.upsert({
      where: { id: "caminhao-hr" },
      update: {},
      create: {
        id: "caminhao-hr",
        nome: "HR / Sprinter",
        tipo: "HR",
        capacidadeM3: 7,
        capacidadeKg: 1200,
        comprimentoCm: 300,
        larguraCm: 170,
        alturaCm: 170,
      },
    }),
    db.caminhao.upsert({
      where: { id: "caminhao-34" },
      update: {},
      create: {
        id: "caminhao-34",
        nome: "3/4",
        tipo: "TRES_QUARTOS",
        capacidadeM3: 12,
        capacidadeKg: 2500,
        comprimentoCm: 420,
        larguraCm: 200,
        alturaCm: 190,
      },
    }),
    db.caminhao.upsert({
      where: { id: "caminhao-bau" },
      update: {},
      create: {
        id: "caminhao-bau",
        nome: "Baú",
        tipo: "BAU",
        capacidadeM3: 25,
        capacidadeKg: 5000,
        comprimentoCm: 680,
        larguraCm: 240,
        alturaCm: 230,
      },
    }),
  ]);

  console.log(`✅ ${caminhoes.length} caminhões criados`);

  // ─── Itens do catálogo ────────────────────────────────────────────────────
  const catalogoItens = [
    // Quarto
    { nome: "Cama solteiro", categoria: "quarto", larguraCm: 88, alturaCm: 45, profundidadeCm: 188, pesoKg: 35, volumeM3: 0.74 },
    { nome: "Cama casal", categoria: "quarto", larguraCm: 138, alturaCm: 45, profundidadeCm: 188, pesoKg: 50, volumeM3: 1.17 },
    { nome: "Cama queen", categoria: "quarto", larguraCm: 158, alturaCm: 45, profundidadeCm: 198, pesoKg: 60, volumeM3: 1.41 },
    { nome: "Guarda-roupa 2 portas", categoria: "quarto", larguraCm: 90, alturaCm: 200, profundidadeCm: 50, pesoKg: 65, volumeM3: 0.90 },
    { nome: "Guarda-roupa 4 portas", categoria: "quarto", larguraCm: 160, alturaCm: 200, profundidadeCm: 50, pesoKg: 100, volumeM3: 1.60 },
    { nome: "Cômoda", categoria: "quarto", larguraCm: 80, alturaCm: 80, profundidadeCm: 40, pesoKg: 40, volumeM3: 0.26 },
    { nome: "Criado-mudo", categoria: "quarto", larguraCm: 45, alturaCm: 55, profundidadeCm: 40, pesoKg: 15, volumeM3: 0.10 },
    { nome: "Escrivaninha", categoria: "quarto", larguraCm: 120, alturaCm: 75, profundidadeCm: 60, pesoKg: 30, volumeM3: 0.54 },
    { nome: "Cadeira de escritório", categoria: "quarto", larguraCm: 60, alturaCm: 110, profundidadeCm: 60, pesoKg: 15, volumeM3: 0.40 },
    // Cozinha
    { nome: "Geladeira 1 porta", categoria: "cozinha", larguraCm: 56, alturaCm: 150, profundidadeCm: 60, pesoKg: 45, volumeM3: 0.50 },
    { nome: "Geladeira 2 portas", categoria: "cozinha", larguraCm: 70, alturaCm: 180, profundidadeCm: 70, pesoKg: 80, volumeM3: 0.88 },
    { nome: "Fogão 4 bocas", categoria: "cozinha", larguraCm: 50, alturaCm: 85, profundidadeCm: 60, pesoKg: 25, volumeM3: 0.26 },
    { nome: "Microondas", categoria: "cozinha", larguraCm: 48, alturaCm: 28, profundidadeCm: 36, pesoKg: 12, volumeM3: 0.05 },
    { nome: "Máquina de lavar", categoria: "cozinha", larguraCm: 60, alturaCm: 85, profundidadeCm: 55, pesoKg: 65, volumeM3: 0.28 },
    { nome: "Secadora", categoria: "cozinha", larguraCm: 60, alturaCm: 85, profundidadeCm: 55, pesoKg: 40, volumeM3: 0.28 },
    { nome: "Armário cozinha", categoria: "cozinha", larguraCm: 120, alturaCm: 195, profundidadeCm: 50, pesoKg: 80, volumeM3: 1.17 },
    { nome: "Mesa de cozinha", categoria: "cozinha", larguraCm: 80, alturaCm: 75, profundidadeCm: 80, pesoKg: 20, volumeM3: 0.48 },
    { nome: "Cadeira de cozinha", categoria: "cozinha", larguraCm: 42, alturaCm: 90, profundidadeCm: 42, pesoKg: 5, volumeM3: 0.16 },
    // Sala
    { nome: "Sofá 2 lugares", categoria: "sala", larguraCm: 140, alturaCm: 85, profundidadeCm: 85, pesoKg: 45, volumeM3: 1.01 },
    { nome: "Sofá 3 lugares", categoria: "sala", larguraCm: 200, alturaCm: 85, profundidadeCm: 85, pesoKg: 65, volumeM3: 1.44 },
    { nome: "Sofá-cama", categoria: "sala", larguraCm: 190, alturaCm: 85, profundidadeCm: 90, pesoKg: 75, volumeM3: 1.45 },
    { nome: "TV 42\"", categoria: "sala", larguraCm: 100, alturaCm: 60, profundidadeCm: 10, pesoKg: 8, volumeM3: 0.06 },
    { nome: "TV 55\"", categoria: "sala", larguraCm: 130, alturaCm: 75, profundidadeCm: 10, pesoKg: 12, volumeM3: 0.10 },
    { nome: "Rack", categoria: "sala", larguraCm: 180, alturaCm: 50, profundidadeCm: 40, pesoKg: 25, volumeM3: 0.36 },
    { nome: "Estante", categoria: "sala", larguraCm: 100, alturaCm: 200, profundidadeCm: 30, pesoKg: 40, volumeM3: 0.60 },
    { nome: "Mesa de centro", categoria: "sala", larguraCm: 120, alturaCm: 45, profundidadeCm: 60, pesoKg: 15, volumeM3: 0.32 },
    { nome: "Poltrona", categoria: "sala", larguraCm: 80, alturaCm: 90, profundidadeCm: 80, pesoKg: 20, volumeM3: 0.58 },
    { nome: "Tapete grande", categoria: "sala", larguraCm: 200, alturaCm: 2, profundidadeCm: 150, pesoKg: 8, volumeM3: 0.06 },
    // Escritório
    { nome: "Mesa escritório", categoria: "escritorio", larguraCm: 150, alturaCm: 75, profundidadeCm: 70, pesoKg: 35, volumeM3: 0.79 },
    { nome: "Cadeira ergonômica", categoria: "escritorio", larguraCm: 65, alturaCm: 120, profundidadeCm: 65, pesoKg: 18, volumeM3: 0.51 },
    { nome: "Estante livros", categoria: "escritorio", larguraCm: 80, alturaCm: 200, profundidadeCm: 25, pesoKg: 30, volumeM3: 0.40 },
    { nome: "Arquivo", categoria: "escritorio", larguraCm: 47, alturaCm: 130, profundidadeCm: 62, pesoKg: 35, volumeM3: 0.38 },
    { nome: "Monitor", categoria: "escritorio", larguraCm: 60, alturaCm: 45, profundidadeCm: 20, pesoKg: 5, volumeM3: 0.05 },
    { nome: "Computador desktop", categoria: "escritorio", larguraCm: 20, alturaCm: 45, profundidadeCm: 40, pesoKg: 8, volumeM3: 0.04 },
    // Caixas
    { nome: "Caixa P", categoria: "caixas", larguraCm: 35, alturaCm: 25, profundidadeCm: 45, pesoKg: 10, volumeM3: 0.04 },
    { nome: "Caixa M", categoria: "caixas", larguraCm: 45, alturaCm: 35, profundidadeCm: 55, pesoKg: 15, volumeM3: 0.08 },
    { nome: "Caixa G", categoria: "caixas", larguraCm: 60, alturaCm: 45, profundidadeCm: 60, pesoKg: 20, volumeM3: 0.16 },
    { nome: "Mala P", categoria: "caixas", larguraCm: 55, alturaCm: 22, profundidadeCm: 37, pesoKg: 3, volumeM3: 0.04 },
    { nome: "Mala G", categoria: "caixas", larguraCm: 75, alturaCm: 30, profundidadeCm: 50, pesoKg: 5, volumeM3: 0.11 },
    { nome: "Sacola", categoria: "caixas", larguraCm: 40, alturaCm: 40, profundidadeCm: 20, pesoKg: 5, volumeM3: 0.03 },
  ];

  let itemCount = 0;
  for (const item of catalogoItens) {
    await db.item.upsert({
      where: { id: `item-${item.nome.toLowerCase().replace(/[^a-z0-9]/g, "-")}` },
      update: {},
      create: {
        id: `item-${item.nome.toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
        ...item,
      },
    });
    itemCount++;
  }

  console.log(`✅ ${itemCount} itens do catálogo criados`);

  // ─── Transportadoras ──────────────────────────────────────────────────────
  const transportadoras = await Promise.all([
    db.transportadora.upsert({
      where: { id: "transp-rapido-br" },
      update: {},
      create: {
        id: "transp-rapido-br",
        nome: "Rápido BR Mudanças",
        cidade: "São Paulo, SP",
        notaMedia: 4.7,
        totalAvaliacoes: 128,
        tiposCaminhao: ["FIORINO", "HR", "TRES_QUARTOS", "BAU"],
      },
    }),
    db.transportadora.upsert({
      where: { id: "transp-mudabem" },
      update: {},
      create: {
        id: "transp-mudabem",
        nome: "MudaBem Transportes",
        cidade: "São Paulo, SP",
        notaMedia: 4.3,
        totalAvaliacoes: 85,
        tiposCaminhao: ["HR", "TRES_QUARTOS"],
      },
    }),
    db.transportadora.upsert({
      where: { id: "transp-expresso-sul" },
      update: {},
      create: {
        id: "transp-expresso-sul",
        nome: "Expresso Sul Mudanças",
        cidade: "São Paulo, SP",
        notaMedia: 4.5,
        totalAvaliacoes: 212,
        tiposCaminhao: ["FIORINO", "HR", "TRES_QUARTOS", "BAU"],
      },
    }),
  ]);

  console.log(`✅ ${transportadoras.length} transportadoras criadas`);

  console.log("✅ Seed completo!");
}

main()
  .catch((e) => {
    console.error("❌ Seed falhou:", e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
